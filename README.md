# NEXORA

Student learning platform. Plain HTML, CSS and JavaScript with Firebase login.

## Run it
Open the folder with a local web server (the pages use JavaScript modules, which do not work from file://):

    python3 -m http.server 8000

Then visit http://localhost:8000/index.html

In the Firebase console, add `localhost` (and your real domain when you deploy) under Authentication > Settings > Authorized domains.

## Pages
- index.html: home, learning paths, team
- login.html / signup.html: Firebase email and Google login
- dashboard.html: the student's XP, level, streak and progress
- courses.html: every learning path
- aiml, python-home, python, deeplearning, computer-vision, cyber, networking: learning modules
- python-control-flow, python-data-structures, python-functions, python-oop, python-files, python-modules, python-advanced, python-problems, python-projects: Python levels 2 to 10 (3 lessons + a quiz each; passing awards XP and unlocks the next level)

## Shared files
- nexora-core.js: Firebase, per-account progress, streak, progress totals
- nexora-guard.js: login protection and the quick-nav dock on protected pages
- dashboard-live.js: fills the dashboard with real data: progress, projects, activity, track badges
- game-zone.html: playable Game Zone MVP. Survive the ghost for 60 seconds, then pass that course's task (Python, Cyber, Web Dev, AI/ML) to unlock the next level. Coins unlock study notes. Progress saved in localStorage key nexoraGameZone
- game-roadmap.html: Game Zone page, a 10-level Python game development roadmap (Pygame) with saved progress and XP
- python-levels-data.js / python-level.js / python-level.css: lesson content, engine and styling shared by Python levels 2 to 10
- computer-vision-lessons.js: Computer Vision notes, lessons, quiz, practice, challenge

## Adding a module
Add it to MODULES and moduleProgress() in nexora-core.js, then add nexora-guard.js to its page.

## Team photos
Add `images/founder.jpg` (and any other team photos). Until then the site shows the initials placeholder.

## Finish checklist
1. Add images/founder.jpg and team photos.
2. Replace placeholder questions in game-zone.html (LV) and notes (NOTES) with real course content.
3. Build the Web Dev course (levels can reuse python-level.js pattern).
4. Remove window.__nx at the bottom of game-zone.html before launch.
5. Test signup, login and every page on mobile, then deploy (Firebase Hosting, Netlify or GitHub Pages).
