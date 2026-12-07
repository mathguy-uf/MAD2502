# MAD 2502 — Start Here

Welcome to the MAD 2502 course repository. You do **not** need to be a GitHub expert to use this material.

The course website is the easiest place to navigate the material. GitHub stores the notebooks behind the site.

## Three ways to use a notebook

Every current notebook will provide the same three choices used in MAD 4401:

| Choice | Best for | What happens |
|---|---|---|
| **View on GitHub** | Reading quickly | Opens the notebook as a rendered page. You can read code and saved output, but you cannot execute cells. |
| **Run in Colab** | Easiest way to experiment | Opens a copy in Google Colab. Python runs in your browser; no local Jupyter installation is required. |
| **Launch Binder / JupyterLab** | Browser-based Jupyter experience | Builds the repository in a temporary hosted JupyterLab session. Startup can take longer than Colab. |

If you already have Python and JupyterLab installed on your computer, cloning the repository is usually the best option for repeated course use.

---

# Using Git and GitHub for this course

## What is GitHub?

GitHub stores the course files online. **Git** is the tool that keeps your local copy synchronized with the online repository.

For this course, students usually need only two Git operations:

1. `git clone` — make your first local copy.
2. `git pull` — update that copy later.

You normally do **not** need `git push` for the instructor's course repository.

## First time only

For local use, install Git and Python 3.11 or newer. Open Terminal on macOS/Linux or PowerShell on Windows. In the folder where you want to keep the course, run:

```text
git clone https://github.com/mathguy-uf/MAD2502.git
cd MAD2502
```

Create a course-only virtual environment named `.venv`, then use its Python to install the packages and open JupyterLab. Run **only** the block for your operating system. You do not need to activate the environment.

**macOS and Linux**

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install -r requirements.txt
./.venv/bin/python -m jupyterlab
```

**Windows PowerShell**

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m jupyterlab
```

If Windows does not recognize `py` but `python --version` shows Python 3.11 or newer, use `python -m venv .venv` for the first line instead.

**Already using Anaconda?** Use a separate course environment instead of the `.venv` instructions above. In a Conda-enabled terminal, run `conda create -n mad2502 python=3.12 pip`, then `conda activate mad2502`. From the course folder, run `python -m pip install -r requirements.txt` and `python -m jupyterlab` in that activated environment.

## Later course sessions

Return to your existing `MAD2502` folder and run `git pull`. Do not clone the repository again. Open JupyterLab with the same Python you used above:

- macOS and Linux: `./.venv/bin/python -m jupyterlab`
- Windows PowerShell: `.\.venv\Scripts\python.exe -m jupyterlab`
- Anaconda: `conda activate mad2502`, then `python -m jupyterlab`

If the requirements file changes, rerun the matching install command. If an operating-system Python upgrade breaks your `.venv`, rename the old `.venv` folder and run the first-time environment commands again from the course folder using the new Python. Your notebooks are outside `.venv` and do not need to change.

## Useful terminal commands

| Command | What it does |
|---|---|
| `pwd` | Shows the folder you are currently in. |
| `ls` | Lists files and folders. |
| `cd folder_name` | Moves into a folder. |
| `cd ..` | Moves up one folder. |
| `git clone URL` | Makes the first local copy of a repository. |
| `git pull` | Downloads new course changes into your existing copy. |
| `git status` | Shows files you have changed locally. |
| `-m jupyterlab` | Opens JupyterLab when run with the course Python. |
| `-m pip install package_name` | Installs a package when run with the course Python. |

## A common Git problem: you changed the instructor notebook

Suppose you edit `lecture_12_graphics.ipynb` and later run:

```bash
git pull
```

Git may warn you that your local changes conflict with the updated course file.

The easiest student workflow is:

1. Make a personal copy before changing a course notebook.
2. Give the copy a different filename, such as `lecture_12_graphics_jason_work.ipynb`.
3. Keep the original course notebook unchanged when possible.

You can always check what Git sees with:

```bash
git status
```

## Working on a group project

**Finishing your capstone?** Start with the [final submission checklist](capstone/12_final_checklist.md), [practical project tips](capstone/13_last_minute_tips.md), and [data-source recovery guide](capstone/15_data_source_recovery.md). Follow Canvas for official submission instructions.

The workflow above is for **using the instructor's course repository**. A capstone group is different because your teammates need to share and upload changes.

See **[GitHub for a Group Project](capstone/11_github_group_projects.md)** for a beginner-friendly guide to:

- creating one shared repository;
- adding your teammates as collaborators;
- cloning the group repository;
- using `git pull`, `git add`, `git commit`, and `git push`;
- avoiding Jupyter notebook conflicts;
- handling rejected pushes and basic merge conflicts;
- keeping API keys and private information out of GitHub.

The everyday group workflow is:

**pull → work → check → commit → push**

For beginning groups, the most important rule is to avoid having two people edit the same `.ipynb` file at the same time.

## If you only want one notebook

Use **Run in Colab** from the course website. This is often the quickest option if you do not need the whole repository.

## If Binder takes a while

Binder creates a temporary environment for the repository. It can take a few minutes to start, particularly the first time after course files change. Colab is usually faster for a single notebook.

---

# Jupyter basics

## Run a cell

- **Shift + Enter** — run the current cell and move to the next cell.
- **Ctrl + Enter** — run the current cell and remain in that cell.

## If a notebook becomes confused

Variables live in the running Python kernel, not permanently in the notebook cells. If results do not make sense:

1. Restart the kernel.
2. Choose **Run All**.
3. Read the first error rather than only the last one.

## Check which Python is running

```python
import sys
print(sys.executable)
```

If a notebook says it cannot find a package you installed, check that this path is inside your course environment (`.venv` or the `mad2502` Conda environment). If not, switch to that environment’s Python kernel or reopen JupyterLab with the course Python.

## Check your current folder

```python
from pathlib import Path
print(Path.cwd())
```

Many file errors happen because Python is looking in a different folder than you expected.

---

# API keys and private information

Some course examples use APIs such as eBird.

**Never upload a personal API key, password, token, or private student information to GitHub.**

For course examples, API keys should be stored in a local file such as:

```text
my_api_info.py
```

That file should remain ignored by Git and should not be committed to a public repository.

---

[Return to the MAD 2502 course website](https://mathguy-uf.github.io/MAD2502/)

