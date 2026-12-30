/* =========================================================
   NEXORA PYTHON ACADEMY - LEVEL ENGINE (levels 2-10)
   Lessons -> quiz -> XP and unlock the next level.
========================================================= */

(function () {

    const LEVEL = Number(document.body.dataset.level);
    const DATA = (window.NEXORA_PYTHON_LEVELS || {})[LEVEL];

    const PROGRESS_KEY = "nexoraPythonRoadmapV2CompletedLevel";
    const XP_KEY = "nexoraPythonXP";
    const PASS_MARK = 2;

    const app = document.getElementById("levelApp");

    if (!DATA || !app) return;

    const completed = () => Math.max(0, Number(localStorage.getItem(PROGRESS_KEY)) || 0);

    /* Levels cannot be skipped */
    if (LEVEL > completed() + 1) {
        window.location.replace("python-home.html");
        return;
    }

    const state = { step: 0, answers: [], done: completed() >= LEVEL };
    const total = DATA.lessons.length;

    const esc = (text) => String(text)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    function header() {
        const pct = state.step >= total ? 100 : Math.round((state.step / total) * 100);

        return `
            <header class="lv-head">
                <a class="lv-back" href="python-home.html"><i class="fa-solid fa-arrow-left"></i> Roadmap</a>
                <div class="lv-title">
                    <span class="lv-icon">${DATA.icon}</span>
                    <div>
                        <small>LEVEL ${String(LEVEL).padStart(2, "0")} • +${DATA.xp} XP</small>
                        <h1>${esc(DATA.name)}</h1>
                    </div>
                </div>
                <div class="lv-bar" aria-label="Progress"><span style="width:${pct}%"></span></div>
            </header>`;
    }

    function renderLesson() {
        const lesson = DATA.lessons[state.step];

        app.innerHTML = header() + `
            <section class="lv-card">
                <span class="lv-step">Lesson ${state.step + 1} of ${total}</span>
                <h2>${esc(lesson.title)}</h2>
                <p>${esc(lesson.body)}</p>
                <pre class="lv-code"><code>${esc(lesson.code)}</code></pre>
                <div class="lv-actions">
                    <button class="lv-btn ghost" id="prev" ${state.step === 0 ? "disabled" : ""}>Back</button>
                    <button class="lv-btn" id="next">${state.step === total - 1 ? "Start quiz" : "Next lesson"} <i class="fa-solid fa-arrow-right"></i></button>
                </div>
            </section>`;

        document.getElementById("prev").onclick = () => { state.step--; render(); };
        document.getElementById("next").onclick = () => { state.step++; render(); };
    }

    function renderQuiz() {
        app.innerHTML = header() + `
            <section class="lv-card">
                <span class="lv-step">Level quiz • pass with ${PASS_MARK} of ${DATA.quiz.length}</span>
                <form id="quizForm">
                    ${DATA.quiz.map((item, i) => `
                        <fieldset class="lv-q">
                            <legend>${i + 1}. ${esc(item.q)}</legend>
                            ${item.options.map((option, o) => `
                                <label><input type="radio" name="q${i}" value="${o}" required> <span>${esc(option)}</span></label>
                            `).join("")}
                        </fieldset>`).join("")}
                    <div class="lv-actions">
                        <button type="button" class="lv-btn ghost" id="review">Review lessons</button>
                        <button type="submit" class="lv-btn">Submit answers</button>
                    </div>
                </form>
            </section>`;

        document.getElementById("review").onclick = () => { state.step = 0; render(); };

        document.getElementById("quizForm").onsubmit = (event) => {
            event.preventDefault();
            const form = new FormData(event.target);
            state.answers = DATA.quiz.map((_, i) => Number(form.get("q" + i)));
            state.step = total + 1;
            render();
        };
    }

    function award() {
        if (completed() >= LEVEL) return false;

        localStorage.setItem(PROGRESS_KEY, String(LEVEL));
        localStorage.setItem(XP_KEY, String((Number(localStorage.getItem(XP_KEY)) || 0) + DATA.xp));
        localStorage.setItem("nexoraPythonLastVisit", new Date().toDateString());

        return true;
    }

    function renderResult() {
        const score = state.answers.filter((a, i) => a === DATA.quiz[i].answer).length;
        const passed = score >= PASS_MARK;
        const gained = passed ? award() : false;
        const nextLevel = LEVEL + 1;

        app.innerHTML = header() + `
            <section class="lv-card lv-result ${passed ? "pass" : "retry"}">
                <div class="lv-big">${passed ? "🎉" : "💪"}</div>
                <h2>${passed ? "Level complete!" : "Almost there"}</h2>
                <p>You scored <strong>${score} / ${DATA.quiz.length}</strong>.
                   ${passed
                       ? (gained ? `You earned <strong>+${DATA.xp} XP</strong> and unlocked ${nextLevel <= 10 ? "Level " + String(nextLevel).padStart(2, "0") : "the Python Master badge"}.`
                                 : "You already completed this level earlier, so no extra XP this time.")
                       : `You need ${PASS_MARK} correct answers to pass. Review the lessons and try again.`}</p>
                <ul class="lv-review">
                    ${DATA.quiz.map((item, i) => {
                        const right = state.answers[i] === item.answer;
                        return `<li class="${right ? "ok" : "bad"}">
                            <i class="fa-solid ${right ? "fa-circle-check" : "fa-circle-xmark"}"></i>
                            <span>${esc(item.q)}${right ? "" : `<br><small>Correct answer: ${esc(item.options[item.answer])}</small>`}</span>
                        </li>`;
                    }).join("")}
                </ul>
                <div class="lv-actions">
                    ${passed
                        ? `<a class="lv-btn ghost" href="python-home.html">Roadmap</a>
                           ${nextLevel <= 10 ? `<a class="lv-btn" href="${nextPage()}">Next level <i class="fa-solid fa-arrow-right"></i></a>` : `<a class="lv-btn" href="dashboard.html">View dashboard</a>`}`
                        : `<button class="lv-btn ghost" id="again">Retake quiz</button>
                           <button class="lv-btn" id="lessons">Review lessons</button>`}
                </div>
            </section>`;

        if (!passed) {
            document.getElementById("again").onclick = () => { state.step = total; render(); };
            document.getElementById("lessons").onclick = () => { state.step = 0; render(); };
        }
    }

    function nextPage() {
        const pages = {
            3: "python-data-structures.html", 4: "python-functions.html", 5: "python-oop.html",
            6: "python-files.html", 7: "python-modules.html", 8: "python-advanced.html",
            9: "python-problems.html", 10: "python-projects.html"
        };
        return pages[LEVEL + 1] || "python-home.html";
    }

    function render() {
        if (state.step < total) renderLesson();
        else if (state.step === total) renderQuiz();
        else renderResult();

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    render();

})();
