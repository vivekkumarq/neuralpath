import { Module } from '../../core/models/content.models';

export const foundationsModule: Module = {
  slug: 'foundations',
  title: 'Engineering Foundations',
  short: 'Foundations',
  stage: 1,
  level: 'beginner',
  tagline: 'The programming skills and tools every AI job is built on.',
  description:
    'Before any model, you need to be able to write Python that other people can run, keep an ' +
    'environment reproducible, move data in and out of APIs, and use version control without ' +
    'fear. Skipping this stage is the single most common reason people stall three weeks into ' +
    'machine learning.',
  topics: [
    {
      slug: 'programming-from-zero',
      title: 'Your first Python, from nothing',
      module: 'foundations',
      level: 'beginner',
      minutes: 12,
      summary:
        'Running your first line of code, then variables, types, conditions, loops and functions, assuming you have never programmed before.',
      why: 'The rest of this course is written in Python. If you have never written code, everything after this stage will look like noise. With these six ideas, it will read like sentences. This is the only topic here that assumes you know nothing at all.',
      outcomes: [
        'Run Python without installing anything',
        'Use variables, the basic types, conditions and loops',
        'Write a function, and read an error message calmly',
      ],
      tags: ['python', 'beginner', 'programming'],
      blocks: [
        {
          kind: 'note',
          tone: 'tip',
          title: 'Start in the browser',
          body: 'Open [Google Colab](https://colab.research.google.com/), choose a new notebook, type into a cell and press Shift+Enter. There is nothing to install, and it gives you a free GPU for later. Set up your own computer once you are writing more than a few lines. That is the next topic.',
        },
        { kind: 'heading', text: 'Variables and types' },
        {
          kind: 'text',
          body: 'A **variable** is a name for a value. A **type** is the kind of value it is. Python works out the type for you.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Type each line, run it, and read what it prints',
          code: `name = "Vivek"          # str, text, in quotes
age = 27                 # int: a whole number
height = 1.75            # float. A number with a decimal point
learning = True          # bool: True or False

print(name, age, height, learning)
# Vivek 27 1.75 True

print(type(age))         # <class 'int'>
print(age + 3)           # 30: arithmetic
print(name + " Kumar")   # Vivek Kumar: "+" joins text
print(f"{name} is {age}")  # Vivek is 27. An f-string fills in the values`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Quotes decide everything',
          body: '`27` is a number you can do maths with. `"27"` is text. `"27" + 3` gives an error, and it is one of the two or three mistakes every beginner makes in their first week. The error message tells you exactly this.',
        },
        { kind: 'heading', text: 'Collections: lists and dictionaries' },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Holding more than one thing',
          code: `# A list: an ordered sequence. Counting starts at 0.
scores = [78, 91, 64, 88]
print(scores[0])         # 78: the first item
print(len(scores))       # 4: how many
scores.append(95)        # add to the end

# A dictionary: labelled values, looked up by name.
student = {"name": "Asha", "score": 91, "passed": True}
print(student["score"])  # 91
student["grade"] = "A"   # add a new label`,
        },
        { kind: 'heading', text: 'Making decisions and repeating work' },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Conditions and loops. Notice that indentation is what groups the lines together',
          code: `score = 72

if score >= 80:
    print("distinction")
elif score >= 50:
    print("pass")
else:
    print("retake")
# pass

# A loop repeats once per item.
for score in [78, 91, 64]:
    if score >= 80:
        print(score, "is high")
    else:
        print(score, "is not")

# 78 is not
# 91 is high
# 64 is not`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Indentation is not decoration',
          body: 'In most languages, curly braces group lines together. In Python, indentation does. Four spaces in means \'this line belongs to the `if` above it\'. Get it wrong and you get an `IndentationError`, which is Python telling you exactly what is wrong.',
        },
        { kind: 'heading', text: 'Functions' },
        {
          kind: 'text',
          body: 'A **function** is a named piece of work you can use again and again. You give it inputs and it gives back a result. Everything you will use from a library (`train_test_split`, `model.predict`) is a function someone else wrote.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Writing one, then using it',
          code: `def grade(score):
    """Turn a number into a label."""
    if score >= 80:
        return "distinction"
    if score >= 50:
        return "pass"
    return "retake"


print(grade(91))     # distinction
print(grade(51))     # pass

for score in [78, 91, 64]:
    print(score, "->", grade(score))`,
        },
        { kind: 'heading', text: 'Reading an error message' },
        {
          kind: 'code',
          lang: 'text',
          caption: 'Errors are instructions, not insults. Read the last line first',
          code: `Traceback (most recent call last):
  File "grades.py", line 12, in <module>
    print(grade("ninety"))
  File "grades.py", line 4, in grade
    if score >= 80:
TypeError: '>=' not supported between instances of 'str' and 'int'`,
        },
        {
          kind: 'list',
          items: [
            '**The last line** says what went wrong: you compared text with a number.',
            '**The file and line** say where: line 4, inside `grade`.',
            '**The lines above** show how you got there: line 12 called it with `"ninety"` instead of `90`.',
            'Almost every error in your first month is a type mix-up, a misspelt name, or wrong indentation. Paste the last line into a search engine and you will find the answer.',
          ],
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'How much you need before moving on',
          body: 'If you can write a function that loops over a list, makes a decision and returns a result, you are ready for the next topic. You do not need classes, decorators or async yet. You will pick those up when something makes you.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'zero-1',
            prompt: 'What does `scores[0]` give you, for `scores = [78, 91, 64]`?',
            options: ['91', '78', 'An error', 'The whole list'],
            answer: 1,
            explanation:
              'Python counts from 0, so index 0 is the first item, 78. This catches almost everyone once, and after that it becomes second nature.',
          },
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'zero-2',
            prompt: 'Your code fails with `TypeError: can only concatenate str (not "int") to str`. What is the likely cause?',
            options: [
              'A missing semicolon',
              'You tried to join text and a number with \'+\'',
              'The file is too long',
              'Python is not installed',
            ],
            answer: 1,
            explanation:
              'Python will not quietly mix text and numbers. Convert first, as in `"age: " + str(27)`, or use an f-string: `f"age: {27}"`.',
          },
        },
      ],
      resources: [
        { label: 'Python official tutorial', url: 'https://docs.python.org/3/tutorial/', kind: 'docs' },
        { label: 'Google Colab', url: 'https://colab.research.google.com/', kind: 'tool' },
        { label: 'Automate the Boring Stuff with Python (free)', url: 'https://automatetheboringstuff.com/', kind: 'book' },
      ],
      related: ['python-for-ml', 'what-is-ai'],
    },
    {
      slug: 'python-for-ml',
      title: 'Python for machine learning',
      module: 'foundations',
      level: 'beginner',
      minutes: 9,
      summary:
        'The part of Python that ML work actually uses: data structures, comprehensions, functions, classes and type hints.',
      why: 'Almost every ML library, training script and model server you will touch is written in Python. You do not need the whole language, just a narrow slice of it, used fluently.',
      outcomes: [
        'Choose between a list, dict, set and tuple without having to think',
        'Write comprehensions and generator expressions that stay easy to read',
        'Read a library function\'s signature and know what it expects',
      ],
      prerequisites: ['programming-from-zero'],
      tags: ['python', 'programming', 'basics'],
      blocks: [
        {
          kind: 'text',
          body: 'Machine learning code is mostly **moving data around**: load records, reshape them, pass them to a library and check what comes back. Four built-in structures cover almost all of it.',
        },
        {
          kind: 'table',
          head: ['Structure', 'Use it for', 'Cost of a lookup'],
          rows: [
            ['`list`', 'Records in order, batches, and sequences of tokens', 'Slow to search by value (O(n)), instant by position (O(1))'],
            ['`dict`', 'Mapping names to values, settings, counting, and JSON data', 'O(1) average'],
            ['`set`', 'Membership tests, deduplicating ids, vocabularies', 'O(1) average'],
            ['`tuple`', 'Records with a fixed shape, dictionary keys and array shapes', 'O(1) by index'],
          ],
        },
        { kind: 'heading', text: 'Comprehensions are the ML idiom' },
        {
          kind: 'text',
          body: 'Nearly every preprocessing step is \'change each item, keep some of them\'. A comprehension says that in one line, and it runs faster than a loop that appends.',
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Preprocessing a batch of raw records',
          code: `raw = [
    {"text": "  Great value for money ", "stars": 5},
    {"text": "broke after a week", "stars": 1},
    {"text": "", "stars": 3},
]

# Clean, filter and label in one pass.
examples = [
    {"text": row["text"].strip().lower(), "label": int(row["stars"] >= 4)}
    for row in raw
    if row["text"].strip()
]

print(examples)
# [{'text': 'great value for money', 'label': 1},
#  {'text': 'broke after a week', 'label': 0}]`,
        },
        {
          kind: 'heading',
          text: 'Type hints are documentation your tools can check',
        },
        {
          kind: 'text',
          body: 'You do not have to add type hints, but they let your editor tell you that `model.predict` wants a 2-D array before you wait ten minutes for a crash.',
        },
        {
          kind: 'code',
          lang: 'python',
          code: `from dataclasses import dataclass


@dataclass
class Example:
    text: str
    label: int


def batch(items: list[Example], size: int) -> list[list[Example]]:
    """Split a dataset into fixed-size batches; the last batch may be short."""
    return [items[i : i + size] for i in range(0, len(items), size)]


data = [Example(f"review {i}", i % 2) for i in range(5)]
print([len(b) for b in batch(data, 2)])  # [2, 2, 1]`,
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'What to skip for now',
          body: 'Metaclasses, descriptors, async and multiple inheritance are not part of everyday ML work. Learn generators, context managers (`with`) and decorators instead. Those three come up all the time in training loops and library code.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'py-1',
            prompt: 'You need to check 50,000 times whether a document id has already been seen. Which structure?',
            options: ['A list, with `in`', 'A set', 'A sorted list with bisect', 'A tuple'],
            answer: 1,
            explanation:
              'Checking whether something is in a list means going through it item by item, so 50,000 checks against a growing list is a huge amount of work. A set uses a hash of the id and answers almost instantly.',
          },
        },
      ],
      resources: [
        { label: 'Python official tutorial', url: 'https://docs.python.org/3/tutorial/', kind: 'docs' },
        { label: 'Python standard library reference', url: 'https://docs.python.org/3/library/', kind: 'docs' },
      ],
      related: ['numpy-arrays', 'environments-and-packaging'],
    },
    {
      slug: 'environments-and-packaging',
      title: 'Environments, packaging and reproducibility',
      module: 'foundations',
      level: 'beginner',
      minutes: 7,
      summary:
        'Virtual environments, fixed package versions, and the habits that let you repeat a result next month.',
      why: 'ML results only mean something if someone can run them again. Almost every \'it worked on my machine\' problem in ML comes down to a different library version, a different random seed, or a package installed system-wide by accident.',
      prerequisites: ['python-for-ml'],
      outcomes: [
        'Create a separate environment for every project, as a habit',
        'Pin package versions so running it again installs exactly the same ones',
        'Fix the random seeds so a training run can be repeated',
      ],
      tags: ['tooling', 'reproducibility', 'python'],
      blocks: [
        {
          kind: 'text',
          body: 'A virtual environment is a folder with its own copy of Python and its own packages. Having one per project means upgrading PyTorch for a new experiment cannot quietly break last month\'s work.',
        },
        {
          kind: 'code',
          lang: 'bash',
          caption: 'The whole workflow',
          code: `python -m venv .venv
source .venv/bin/activate        # Windows: .venv\\Scripts\\activate

pip install numpy pandas scikit-learn
pip freeze > requirements.txt    # exact versions, committed to git

# Later, on any machine:
pip install -r requirements.txt`,
        },
        {
          kind: 'text',
          body: 'Tools such as `uv`, `poetry` and `conda` add version solving and lock files on top of the same idea. Pick one and stick with it. Trouble starts when you mix two in one project.',
        },
        { kind: 'heading', text: 'Repeatable results need more than package versions' },
        {
          kind: 'list',
          items: [
            '**Seeds**: set them for Python, NumPy and your framework, and write the value down with the result.',
            '**Data version**: a model depends on its training data, so note which snapshot you used.',
            '**Hardware**: GPU calculations can differ from CPU ones in the last decimal place, and some GPU code gives slightly different answers on every run.',
            '**Settings**: keep hyperparameters in a file you commit, not in a notebook cell you edited nine times.',
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'Setting the seed for every source of randomness you control',
          code: `import os
import random

import numpy as np


def set_seed(seed: int = 42) -> None:
    random.seed(seed)
    np.random.seed(seed)
    os.environ["PYTHONHASHSEED"] = str(seed)
    try:
        import torch

        torch.manual_seed(seed)
        torch.cuda.manual_seed_all(seed)
    except ImportError:
        pass


set_seed(42)`,
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Seeds do not guarantee exactly identical results',
          body: 'When many threads add up decimal numbers, the order changes the result very slightly, so GPU runs can differ a little even with a fixed seed. Set seeds anyway, since that removes the biggest source of variation, but judge a change by whether it holds up across several seeds, not by the fourth decimal place.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'env-1',
            prompt: 'A colleague cannot reproduce your accuracy number. What do you check first?',
            options: [
              'Their GPU model',
              'The library versions and the data snapshot they used',
              'Their Python indentation',
              'The learning rate schedule',
            ],
            answer: 1,
            explanation:
              'Different versions and a different data snapshot explain the vast majority of failed reproductions, and both are cheap to check before anything else.',
          },
        },
      ],
      resources: [
        { label: 'Python venv documentation', url: 'https://docs.python.org/3/library/venv.html', kind: 'docs' },
        { label: 'pip user guide', url: 'https://pip.pypa.io/en/stable/user_guide/', kind: 'docs' },
      ],
      related: ['python-for-ml', 'experiment-tracking'],
    },
    {
      slug: 'git-and-collaboration',
      title: 'Git, GitHub, and working in the open',
      module: 'foundations',
      level: 'beginner',
      minutes: 10,
      summary: 'Version control as a record of your experiments, not just a backup.',
      why: 'An ML project is a long series of experiments. Git is what lets you answer \'what exactly produced this number?\' three weeks later, and it is how every team you join will share code.',
      prerequisites: ['python-for-ml'],
      outcomes: [
        'Branch, commit and merge without worrying',
        'Write a commit history that explains what an experiment did',
        'Keep data and secrets out of the repository',
      ],
      tags: ['git', 'tooling', 'collaboration'],
      blocks: [

        {
          kind: 'text',
          body: 'Git lets you change code without fear. Every version is kept, so any mistake can be undone, and that makes experimenting safe. This matters more in machine learning than almost anywhere else, because most of what you try will not work.',
        },
        {
          kind: 'text',
          body: 'The picture worth having in your head: git stores **snapshots**, not lists of changes. A commit is a complete picture of the project at one moment, plus a pointer to the commit before it. A branch is just a movable label pointing at one commit, which is why making one is instant and costs nothing.',
        },
        {
          kind: 'heading',
          text: 'The three places a change can be',
        },
        {
          kind: 'text',
          body: 'Most early confusion comes from not seeing these as separate. The **working folder** is your files as they are right now. The **staging area** is what you have chosen to put in the next commit. The **repository** is the saved history. `git add` moves work from the first to the second, and `git commit` moves it from the second to the third. Staging exists so you can commit only part of your changes, which keeps the history clean when you have been working on two things at once.',
        },
        {
          kind: 'heading',
          text: 'A commit is a message to your future self',
        },
        {
          kind: 'text',
          body: 'A commit should be one complete change, with a message that says *why*. The diff already shows what changed. What it cannot show is the reason, and the reason is what you will need in six months. \'Fix bug\' tells you nothing. \'Use a trailing instead of a centred rolling mean, because the centred one leaked future values into the features\' tells you everything, including why you should not undo it.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'What not to commit',
          body: 'Never commit passwords, API keys or `.env` files. Git history is permanent, and removing a secret later means rewriting history and changing the key anyway. Large data files and model weights do not belong in git either. It stores them badly and the repository becomes unusable. A `.gitignore` written on day one costs nothing and prevents both.',
        },
        {
          kind: 'text',
          body: 'Notebooks need extra care. Their JSON format produces messy diffs and stores output, so two people editing the same notebook get conflicts nobody can sort out. Clear the outputs before committing, or move the real code into `.py` files and keep the notebook as a thin layer on top.',
        },
        {
          kind: 'text',
          body: 'The commands you need every day fit on one card. Look up everything else when you need it.',
        },
        {
          kind: 'code',
          lang: 'bash',
          code: `git switch -c feature/baseline-model   # new branch
git add src/train.py                   # stage specific files, not -A
git commit -m "Add logistic baseline: 0.81 F1 on validation"
git push -u origin feature/baseline-model

git log --oneline --graph              # what happened
git diff main..HEAD                    # what this branch changes
git restore --source=HEAD~1 src/train.py   # undo one file`,
        },
        {
          kind: 'note',
          tone: 'tip',
          title: 'Commit messages are experiment notes',
          body: '\'Fix\' tells you nothing six weeks later. \'Swap TF-IDF for sentence embeddings: +4 F1, 3x slower\' tells you what you tried and what it got you.',
        },
        { kind: 'heading', text: 'What does not belong in a repository' },
        {
          kind: 'list',
          items: [
            'Datasets and model weights. They make cloning huge, and git stores them badly. Use releases, a storage bucket, or a data versioning tool.',
            'API keys and tokens. Use environment variables, because a key pushed even once has to be replaced.',
            'Notebook outputs containing customer data. Clear them, or strip them automatically with a pre-commit hook.',
            'The virtual environment folder. That is what `requirements.txt` is for.',
          ],
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'git-1',
            prompt: 'You accidentally committed an API key and pushed it. What is the correct response?',
            options: [
              'Delete the line and commit again',
              'Replace the key straight away, then clean up the history',
              'Make the repository private',
              'Rename the variable',
            ],
            answer: 1,
            explanation:
              'The key is in the history and may already have been copied by bots, so deleting the line changes nothing. Replacing the key is the real fix. Cleaning the history is tidying up afterwards.',
          },
        },
      ],
      resources: [
        { label: 'Pro Git (free book)', url: 'https://git-scm.com/book/en/v2', kind: 'book' },
        { label: 'GitHub documentation', url: 'https://docs.github.com/en', kind: 'docs' },
      ],
      related: ['environments-and-packaging', 'ci-cd-for-ml'],
    },
    {
      slug: 'shell-and-remote-machines',
      title: 'Shell, Linux and remote machines',
      module: 'foundations',
      level: 'beginner',
      minutes: 10,
      summary: 'Enough command line to work on a GPU machine you do not own, and keep a long job running.',
      why: 'Training runs and model servers live on Linux machines you reach over SSH. The terminal is the only interface you can count on having.',
      prerequisites: ['python-for-ml'],
      outcomes: [
        'Move around, look at and move files from the shell',
        'Keep a long-running job going after you disconnect',
        'Read logs and watch resources while a job runs',
      ],
      tags: ['linux', 'tooling', 'infrastructure'],
      blocks: [

        {
          kind: 'text',
          body: 'Training happens on machines you cannot see. There is no desktop, no file manager and nothing to click. The shell is the whole interface, so a little fluency is the difference between using a GPU server and being stuck.',
        },
        {
          kind: 'text',
          body: 'What makes the shell powerful is combining commands. Each command does one job and works with text, and the pipe sends one command\'s output into the next one\'s input. So you do not need a special tool to \'find the ten biggest log files\'. You build it from tools that list, sort and cut. Most of what looks like secret knowledge is this one idea used over and over.',
        },
        {
          kind: 'heading',
          text: 'Working on a machine you will disconnect from',
        },
        {
          kind: 'text',
          body: 'This catches everyone once. You connect over SSH, start a twelve-hour training run, close your laptop, and the run dies, because your shell was its parent and losing the connection killed it. **tmux** fixes it: start a session on the server, run the job inside it, detach, and the session keeps going without you. Reconnect tomorrow from anywhere and attach to the same session, with the output still there.',
        },
        {
          kind: 'list',
          items: [
            '`tmux new -s train`: start a session with a name.',
            '`Ctrl-b d`: detach and leave everything running.',
            '`tmux attach -t train`: come back to it later.',
            '`nvidia-smi`: what is running on the GPU and how much memory is left.',
            '`df -h`: why the disk is full, which sooner or later it will be.',
          ],
        },
        {
          kind: 'heading',
          text: 'Moving data and keys',
        },
        {
          kind: 'text',
          body: 'Log in with SSH keys instead of passwords: make a key pair, put the public half on the server and keep the private half to yourself. For copying files, `rsync` beats `scp` because it only sends what changed and can pick up after an interruption, which matters when the connection drops forty minutes into copying a dataset.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'There is no undo',
          body: 'Deleting on a server is permanent. There is no recycle bin and no confirmation, and a recursive delete aimed at the wrong path cannot be undone. Before any destructive command, run the listing version first and read what it shows. On a shared machine, assume someone else depends on anything you did not create.',
        },
        {
          kind: 'code',
          lang: 'bash',
          caption: 'The everyday set',
          code: `ls -lh data/             # what is here and how big
du -sh data/*            # which directory is eating the disk
head -3 train.csv        # look before you load
wc -l train.csv          # how many rows
grep -c "ERROR" train.log
tail -f train.log        # watch a run as it goes

nvidia-smi               # GPU memory and utilisation
htop                     # CPU and RAM`,
        },
        {
          kind: 'text',
          body: 'A training run that needs to outlive your SSH session needs a terminal multiplexer. Run `tmux new -s train`, start the job, then press `Ctrl-b d` to detach. `tmux attach -t train` picks it up again from anywhere.',
        },
        {
          kind: 'note',
          tone: 'info',
          title: 'Pipes are a data tool',
          body: 'Counting the labels in a 4 GB CSV does not need pandas: `cut -d, -f3 train.csv | sort | uniq -c | sort -rn` answers it in seconds without loading the whole file into memory.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'shell-1',
            prompt: 'Your training job dies every time your laptop sleeps. The fix?',
            options: [
              'Increase the SSH timeout',
              'Run the job inside tmux or screen on the remote machine',
              'Train with a smaller batch size',
              'Use a faster network',
            ],
            answer: 1,
            explanation:
              'The job is a child of your SSH session, so it dies along with it. A multiplexer session on the remote machine owns the process instead, so it survives the disconnect.',
          },
        },
      ],
      resources: [
        { label: 'The Missing Semester of Your CS Education (MIT)', url: 'https://missing.csail.mit.edu/', kind: 'course' },
        { label: 'tmux documentation', url: 'https://github.com/tmux/tmux/wiki', kind: 'docs' },
      ],
      related: ['git-and-collaboration', 'serving-and-inference'],
    },
    {
      slug: 'apis-json-and-http',
      title: 'APIs, JSON and HTTP',
      module: 'foundations',
      level: 'beginner',
      minutes: 7,
      summary: 'How data and models are really passed around: requests, status codes, JSON and retries.',
      why: 'Every hosted model is an HTTP API, every dataset you download comes through one, and every model you deploy becomes one. This is how the whole field connects.',
      prerequisites: ['python-for-ml'],
      outcomes: [
        'Call a JSON API and handle the ways it can fail',
        'Read an API\'s documentation and build a request from it',
        'Retry safely without flooding a service that limits requests',
      ],
      tags: ['api', 'http', 'json'],
      blocks: [
        { kind: 'flow', id: 'apis-json-and-http' },
        {
          kind: 'text',
          body: 'An HTTP request is a method, a URL, headers and an optional body. A response is a status code, headers and a body. Model APIs are exactly that, with JSON going both ways.',
        },
        {
          kind: 'text',
          body: 'In everyday terms: the **method** says what you want to do (GET to read, POST to send something to be processed), the **URL** says where, the **headers** carry details such as your API key and the format you are sending, and the **body** holds the data itself. The response comes back with a three-digit status code saying how it went. Most of the work in a real client is deciding what to do when that code is not 200.',
        },
        {
          kind: 'table',
          head: ['Status', 'Meaning', 'What to do'],
          rows: [
            ['200', 'Success', 'Parse the body'],
            ['400', 'Your request is malformed', 'Fix what you are sending, because retrying will not help'],
            ['401 / 403', 'Bad or missing credentials', 'Check the key and what it is allowed to do'],
            ['404', 'Wrong URL or missing record', 'Check the path and the id'],
            ['429', 'Rate limited', 'Back off exponentially and retry'],
            ['5xx', 'The server failed', 'Retry with increasing waits, and raise an alert if it keeps happening'],
          ],
        },
        {
          kind: 'code',
          lang: 'python',
          caption: 'A request with a timeout, retries and increasing waits',
          code: `import time

import requests


def post_json(url: str, payload: dict, attempts: int = 4) -> dict:
    for attempt in range(attempts):
        response = requests.post(url, json=payload, timeout=30)

        if response.status_code < 400:
            return response.json()
        if response.status_code in (429, 500, 502, 503, 504):
            # Exponential backoff: 1s, 2s, 4s, do not hammer a struggling service.
            time.sleep(2**attempt)
            continue
        response.raise_for_status()

    raise RuntimeError(f"{url} failed after {attempts} attempts")`,
        },
        {
          kind: 'text',
          body: 'Notice what the code does not retry. A 400 or 401 means the request itself is wrong, so sending it again gives the same error every time. Only "too busy" (429) and "server failed" (5xx) are worth retrying, and the doubling wait gives a struggling service time to recover instead of piling more load on it.',
        },
        {
          kind: 'note',
          tone: 'warn',
          title: 'Always set a timeout',
          body: 'Without a timeout, a connection that hangs blocks your program forever. This is the most common way a batch job quietly stops making progress.',
        },
        {
          kind: 'quiz',
          quiz: {
            id: 'api-1',
            prompt: 'A model API returns 429 on a third of your requests. What is the right fix?',
            options: [
              'Retry straight away, over and over in a loop',
              'Wait longer after each failure, with some randomness added, and send requests in batches where the API allows it',
              'Switch to a different model',
              'Increase the timeout',
            ],
            answer: 1,
            explanation:
              '429 means you are sending requests too fast. Retrying straight away makes it worse. Waiting longer each time, with a little randomness, spreads out the load, and batching cuts down the number of calls.',
          },
        },
      ],
      resources: [
        { label: 'MDN HTTP reference', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', kind: 'docs' },
        { label: 'Requests library documentation', url: 'https://requests.readthedocs.io/', kind: 'docs' },
      ],
      related: ['serving-and-inference', 'llm-apis-and-parameters'],
    },
  ],
};
