/* =========================================================
   NEXORA PYTHON ACADEMY - LEVELS 2 TO 10
   Each level: 3 short lessons + a 3 question quiz.
   Level 1 lives in python.html.
========================================================= */

window.NEXORA_PYTHON_LEVELS = {

    2: {
        name: "Control Flow", xp: 200, icon: "🔀",
        lessons: [
            {
                title: "Making decisions with if / elif / else",
                body: "Programs choose between paths using conditions. Python checks each condition from top to bottom and runs the first block that is True. Indentation (4 spaces) shows which lines belong to a block.",
                code: "score = 82\n\nif score >= 90:\n    grade = \"A\"\nelif score >= 75:\n    grade = \"B\"\nelse:\n    grade = \"C\"\n\nprint(grade)   # B"
            },
            {
                title: "Repeating work with for and while",
                body: "A for loop walks through a sequence. A while loop keeps going as long as its condition is True. Use range(n) to count from 0 to n-1, and always make sure a while loop can end.",
                code: "for i in range(3):\n    print(\"Round\", i)\n\nlives = 3\nwhile lives > 0:\n    print(\"Lives left:\", lives)\n    lives -= 1"
            },
            {
                title: "Controlling loops: break and continue",
                body: "break stops a loop immediately. continue skips the rest of the current round and jumps to the next one. Together with conditions they let you search, filter and stop early.",
                code: "for n in range(1, 10):\n    if n % 2 == 0:\n        continue      # skip even numbers\n    if n > 7:\n        break         # stop the loop\n    print(n)          # 1 3 5 7"
            }
        ],
        quiz: [
            { q: "Which keyword handles the 'otherwise' case of an if statement?", options: ["then", "else", "default", "otherwise"], answer: 1 },
            { q: "What does range(3) produce?", options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3, 2, 1"], answer: 1 },
            { q: "What does continue do inside a loop?", options: ["Ends the loop", "Skips to the next round", "Restarts the program", "Does nothing"], answer: 1 }
        ]
    },

    3: {
        name: "Data Structures", xp: 250, icon: "🧱",
        lessons: [
            {
                title: "Lists: ordered and changeable",
                body: "A list stores many values in order. You can add, remove and change items, and read them by index starting at 0. Negative indexes count from the end.",
                code: "skills = [\"python\", \"math\"]\nskills.append(\"ml\")\nskills[0] = \"Python\"\n\nprint(skills[-1])   # ml\nprint(len(skills))  # 3"
            },
            {
                title: "Tuples and sets",
                body: "A tuple is like a list that cannot be changed, which makes it perfect for fixed data such as coordinates. A set keeps only unique values and is very fast for membership checks.",
                code: "point = (4, 7)\nx, y = point\n\ntags = {\"ai\", \"ml\", \"ai\"}\nprint(tags)          # {'ai', 'ml'}\nprint(\"ml\" in tags)  # True"
            },
            {
                title: "Dictionaries: key and value",
                body: "A dictionary maps keys to values, so you look things up by name instead of position. Use .get() when a key might be missing, and loop over .items() to read both parts.",
                code: "student = {\"name\": \"Asha\", \"xp\": 120}\nstudent[\"xp\"] += 30\n\nfor key, value in student.items():\n    print(key, value)\n\nprint(student.get(\"level\", 1))  # 1"
            }
        ],
        quiz: [
            { q: "Which structure keeps only unique values?", options: ["list", "tuple", "set", "string"], answer: 2 },
            { q: "How do you read the last item of a list called items?", options: ["items[last]", "items[-1]", "items[0]", "items.end()"], answer: 1 },
            { q: "Which structure is accessed by key?", options: ["list", "tuple", "set", "dictionary"], answer: 3 }
        ]
    },

    4: {
        name: "Functions", xp: 250, icon: "⚙️",
        lessons: [
            {
                title: "Defining and calling functions",
                body: "A function packages code under a name so you can reuse it. Define it with def, give it parameters, and send a result back with return. A function without return gives back None.",
                code: "def add(a, b):\n    return a + b\n\nprint(add(2, 3))   # 5"
            },
            {
                title: "Default and keyword arguments",
                body: "Parameters can have default values, and callers can pass arguments by name. This makes functions flexible and calls easier to read.",
                code: "def greet(name, greeting=\"Hello\"):\n    return f\"{greeting}, {name}!\"\n\nprint(greet(\"Ravi\"))\nprint(greet(name=\"Ravi\", greeting=\"Welcome\"))"
            },
            {
                title: "Scope and lambda",
                body: "Variables created inside a function exist only there (local scope). A lambda is a tiny one-line function, handy as a sort key or inside map and filter.",
                code: "square = lambda n: n * n\nprint(square(6))   # 36\n\nwords = [\"ai\", \"python\", \"ml\"]\nprint(sorted(words, key=lambda w: len(w)))"
            }
        ],
        quiz: [
            { q: "Which keyword sends a value back from a function?", options: ["give", "send", "return", "yield only"], answer: 2 },
            { q: "What does a function without return give back?", options: ["0", "None", "An error", "An empty string"], answer: 1 },
            { q: "What is a lambda?", options: ["A loop", "A small anonymous function", "A module", "A class"], answer: 1 }
        ]
    },

    5: {
        name: "Object Oriented Python", xp: 300, icon: "🧩",
        lessons: [
            {
                title: "Classes and objects",
                body: "A class is a blueprint and an object is one thing built from it. __init__ runs when an object is created and sets up its data. self refers to the object itself.",
                code: "class Student:\n    def __init__(self, name):\n        self.name = name\n        self.xp = 0\n\n    def earn(self, points):\n        self.xp += points\n\ns = Student(\"Asha\")\ns.earn(50)\nprint(s.xp)   # 50"
            },
            {
                title: "Inheritance",
                body: "A child class reuses everything from a parent class and can add or override behaviour. Use super() to call the parent's version.",
                code: "class Learner:\n    def role(self):\n        return \"learner\"\n\nclass Mentor(Learner):\n    def role(self):\n        return \"mentor, also a \" + super().role()\n\nprint(Mentor().role())"
            },
            {
                title: "Encapsulation and special methods",
                body: "By convention a name starting with an underscore is internal. Special methods such as __str__ and __len__ let your objects work with print, len and more.",
                code: "class Course:\n    def __init__(self, title, lessons):\n        self.title = title\n        self._lessons = lessons\n\n    def __len__(self):\n        return len(self._lessons)\n\n    def __str__(self):\n        return f\"Course: {self.title}\"\n\nc = Course(\"AI\", [\"a\", \"b\"])\nprint(c, len(c))"
            }
        ],
        quiz: [
            { q: "What does __init__ do?", options: ["Deletes an object", "Sets up a new object", "Prints the object", "Imports a module"], answer: 1 },
            { q: "What does super() give access to?", options: ["The parent class", "The operating system", "Global variables", "The next loop"], answer: 0 },
            { q: "Which method controls what print(obj) shows?", options: ["__init__", "__len__", "__str__", "__call__"], answer: 2 }
        ]
    },

    6: {
        name: "Files & Exceptions", xp: 250, icon: "📂",
        lessons: [
            {
                title: "Reading and writing files",
                body: "Open files with a with block so they close automatically. Mode 'r' reads, 'w' writes (and replaces), and 'a' appends to the end.",
                code: "with open(\"notes.txt\", \"w\") as f:\n    f.write(\"Learn Python\\n\")\n\nwith open(\"notes.txt\") as f:\n    print(f.read())"
            },
            {
                title: "Handling errors with try / except",
                body: "Errors raised while running are called exceptions. Wrap risky code in try and catch specific errors in except so your program can recover instead of crashing.",
                code: "try:\n    age = int(\"abc\")\nexcept ValueError:\n    print(\"Please type a number\")\nelse:\n    print(\"Age:\", age)\nfinally:\n    print(\"Done\")"
            },
            {
                title: "Working with JSON",
                body: "JSON is the standard way to exchange data. The json module turns dictionaries into text and back again.",
                code: "import json\n\ndata = {\"name\": \"Asha\", \"xp\": 120}\ntext = json.dumps(data)\nprint(json.loads(text)[\"xp\"])   # 120"
            }
        ],
        quiz: [
            { q: "Why use a with block to open files?", options: ["It is faster", "It closes the file automatically", "It encrypts the file", "It is required for reading"], answer: 1 },
            { q: "Which mode adds text to the end of a file?", options: ["r", "w", "a", "x"], answer: 2 },
            { q: "Which error does int('abc') raise?", options: ["KeyError", "TypeError", "ValueError", "IndexError"], answer: 2 }
        ]
    },

    7: {
        name: "Modules & Libraries", xp: 250, icon: "📦",
        lessons: [
            {
                title: "Importing modules",
                body: "A module is a Python file full of ready-made tools. The standard library ships with many, such as math, random and datetime. Import only what you need.",
                code: "import math\nfrom random import choice\n\nprint(math.sqrt(49))        # 7.0\nprint(choice([\"a\", \"b\", \"c\"]))"
            },
            {
                title: "Installing packages with pip",
                body: "Third-party libraries come from PyPI and install with pip. Use a virtual environment so each project keeps its own versions.",
                code: "# run these in a terminal\npython -m venv .venv\npip install numpy pandas\npip freeze > requirements.txt"
            },
            {
                title: "The AI toolkit: NumPy and pandas",
                body: "NumPy gives fast arrays and maths, pandas gives tables called DataFrames. Almost every machine learning project starts with these two.",
                code: "import numpy as np\nimport pandas as pd\n\narr = np.array([1, 2, 3, 4])\nprint(arr.mean())            # 2.5\n\ndf = pd.DataFrame({\"xp\": [10, 20, 30]})\nprint(df[\"xp\"].sum())        # 60"
            }
        ],
        quiz: [
            { q: "Which tool installs third-party packages?", options: ["import", "pip", "def", "with"], answer: 1 },
            { q: "Which library provides fast numerical arrays?", options: ["NumPy", "json", "random", "os"], answer: 0 },
            { q: "Why use a virtual environment?", options: ["To run faster", "To keep project packages separate", "To hide code", "To write less code"], answer: 1 }
        ]
    },

    8: {
        name: "Advanced Python", xp: 350, icon: "🚀",
        lessons: [
            {
                title: "Comprehensions",
                body: "A comprehension builds a list, set or dictionary in one readable line. Add an if at the end to filter.",
                code: "squares = [n * n for n in range(6)]\nevens = [n for n in range(10) if n % 2 == 0]\nlengths = {w: len(w) for w in [\"ai\", \"python\"]}\nprint(squares, evens, lengths)"
            },
            {
                title: "Generators and iterators",
                body: "A generator produces values one at a time with yield instead of building a whole list, so it saves memory on large data.",
                code: "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor x in countdown(3):\n    print(x)   # 3 2 1"
            },
            {
                title: "Decorators",
                body: "A decorator wraps a function to add behaviour without changing its code. It is written with the @ symbol above the function.",
                code: "def shout(func):\n    def wrapper(*args):\n        return func(*args).upper()\n    return wrapper\n\n@shout\ndef hello(name):\n    return \"hello \" + name\n\nprint(hello(\"nexora\"))   # HELLO NEXORA"
            }
        ],
        quiz: [
            { q: "What does yield do?", options: ["Ends the program", "Produces a value and pauses a generator", "Imports a module", "Creates a class"], answer: 1 },
            { q: "What does [n*n for n in range(3)] produce?", options: ["[0, 1, 4]", "[1, 4, 9]", "[0, 1, 2]", "[1, 2, 3]"], answer: 0 },
            { q: "Which symbol applies a decorator?", options: ["#", "$", "@", "&"], answer: 2 }
        ]
    },

    9: {
        name: "Problem Solving", xp: 400, icon: "🧠",
        lessons: [
            {
                title: "Break the problem down",
                body: "Before coding, restate the problem, list inputs and outputs, and solve a tiny example by hand. Then write the steps in plain words. Good code starts as a good plan.",
                code: "# Problem: find the largest number\n# Input: list of numbers   Output: one number\n# Plan: remember the biggest so far, check each item\n\ndef largest(nums):\n    best = nums[0]\n    for n in nums:\n        if n > best:\n            best = n\n    return best\n\nprint(largest([4, 9, 2]))   # 9"
            },
            {
                title: "Common patterns",
                body: "Many problems reuse a few patterns: counting with a dictionary, two pointers, and keeping a running total. Recognising the pattern is half the solution.",
                code: "from collections import Counter\n\ndef most_common(text):\n    return Counter(text).most_common(1)[0]\n\nprint(most_common(\"banana\"))   # ('a', 3)"
            },
            {
                title: "Complexity and testing",
                body: "Big-O describes how work grows with input size: a single loop is O(n), a loop inside a loop is O(n squared). Always test with normal, empty and extreme inputs.",
                code: "def has_duplicate(items):\n    seen = set()           # O(1) lookups\n    for x in items:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False\n\nassert has_duplicate([1, 2, 1]) is True\nassert has_duplicate([]) is False"
            }
        ],
        quiz: [
            { q: "What should you do before writing code?", options: ["Copy a solution", "Plan the steps and try a small example", "Add comments only", "Install libraries"], answer: 1 },
            { q: "A loop inside a loop is usually:", options: ["O(1)", "O(n)", "O(n squared)", "O(log n)"], answer: 2 },
            { q: "Which inputs should you always test?", options: ["Only normal ones", "Normal, empty and extreme", "Only huge ones", "None, if it runs"], answer: 1 }
        ]
    },

    10: {
        name: "Python Projects", xp: 500, icon: "🏆",
        lessons: [
            {
                title: "Plan a real project",
                body: "Choose a small, finishable idea such as a quiz game, expense tracker or study planner. Write down what it must do, split it into functions, and build one feature at a time.",
                code: "# study_tracker.py - structure\n# load_data()   -> read saved sessions\n# add_session() -> record subject + minutes\n# summary()     -> total time per subject\n# main()        -> menu loop"
            },
            {
                title: "Build the core and save data",
                body: "Keep data in a dictionary or list, and save it to a JSON file so it survives between runs. Wrap file reads in try/except for first-time use.",
                code: "import json\n\ndef load(path=\"data.json\"):\n    try:\n        with open(path) as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return {}\n\ndef save(data, path=\"data.json\"):\n    with open(path, \"w\") as f:\n        json.dump(data, f, indent=2)"
            },
            {
                title: "Polish and share",
                body: "Add clear messages, validate input, write a README, and put the project on GitHub. A finished, documented project is the strongest proof of your skills.",
                code: "if __name__ == \"__main__\":\n    main()\n\n# README checklist:\n# - what it does\n# - how to run it\n# - one screenshot or example output"
            }
        ],
        quiz: [
            { q: "What is a good first project?", options: ["A huge app with every feature", "A small idea you can finish", "Only copying tutorials", "Waiting until you know everything"], answer: 1 },
            { q: "How can a program remember data between runs?", options: ["Save it to a file such as JSON", "Use more variables", "Restart it", "Use print"], answer: 0 },
            { q: "What proves your skills best?", options: ["A finished, documented project", "Many unfinished ones", "Memorising syntax", "Long comments"], answer: 0 }
        ]
    }
};
