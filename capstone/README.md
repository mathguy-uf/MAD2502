# MAD 2502 Capstone Project

The capstone is where your team uses Python and data to investigate a question you choose.

This is a **beginner capstone for a first Python/data-science course**. A strong project does **not** require advanced machine learning. Careful questions, reliable data, simple analysis, clear interpretation, and reproducible work matter more than complicated methods.

[← Return to the course website](https://mathguy-uf.github.io/MAD2502/)

## Finishing the capstone

Submit **one ZIP per group** containing the Python code, README, necessary ancillary files, and paper PDF. Follow Canvas for official submission instructions.

- **[Final submission checklist](12_final_checklist.md):** ZIP contents, paper versus presentation, sources, evidence, and responsible AI use.
- **[Last-minute project tips](13_last_minute_tips.md):** check data, compare columns, evaluate predictions, verify numerical output, and reproduce results.
- **[Update 1 checkpoint](update_1.md):** commit to a working question and show exactly how your anchor source can support it.
- **[Update 2 checkpoint](14_update_2.md):** show what changed since the first update, actual data, code/output, a first result, an obstacle, and individual contributions.
- **[When a data source goes down](15_data_source_recovery.md):** diagnose an outage, use authorized mirrors or archives, preserve a dataset snapshot, and adjust your research question responsibly.

Your paper documents the full investigation. Your presentation demonstrates what works. For each main result, connect a **claim, an independent check, actual evidence, and a limitation**. Cite a main source and verify important claims beyond an AI answer or social-media feed.

## Data, code, and writing guides

- **[Cleaning data with pandas](19_cleaning_data.md)** — Inspect missing values, duplicates, and warning flags. [Try the notebook](19_cleaning_data.ipynb) to see when a conclusion reverses.
- **[Python comments and docstrings](16_python_comments.md)** — Decide where to put a # comment and what to explain inside a function.
- **[MLA style and in-text citations](17_mla_style.md)** — Replace a pasted link with a short citation and a matching Works Cited entry.
- **[Document AI assistance in code](18_ai_assistance.md)** — Show the prompt, the suggestion, your changes, and how you tested them.

## The 12-step beginner pathway

Follow these steps in order. It is normal to move backward when the data teach you something new.

| Step | What you do | Resource | Before moving on, you should have... |
|---|---|---|---|
| **1** | Understand what a capstone is | [Start Here](00_start_here.md) | A one-sentence description of the project goal |
| **2** | Choose a manageable question | [Question and Scope](01_question_and_scope.md) | One specific question your team can explain |
| **3** | Find reliable sources/data | [Finding Data](02_finding_data.md) | A documented source you can actually access |
| **4** | Check whether the data can answer the question | [Finding Data](02_finding_data.md) | The needed ideas mapped to real columns/fields |
| **5** | Get one small Python result early | [First Python Result](03_first_python_result.md) | Data loaded, inspected, and one useful result |
| **6** | Choose a reasonable analysis | [Analysis Menu](04_analysis_menu.md) | A method that matches the question |
| **7** | Keep a project journal | [Project Journal](05_project_journal.md) | A short entry after every work session |
| **8** | Explore alternatives and learn from failed attempts | [Research Tree](https://mathguy-uf.github.io/MAD2502/capstone/06_research_tree.html) | A cited primary paper, the question it inspired, and a record of what changed |
| **9** | Interpret without overclaiming | [Responsible Interpretation](07_interpreting_results.md) | A claim whose strength matches the evidence |
| **10** | Write the final report | [Final Report](08_final_report.md) | A documented account of the larger research process and final evidence |
| **11** | Give the presentation | [Presentation](09_presentation.md) | One clean path through the project focused on the strongest evidence |
| **12** | Check reproducibility and accessibility | [Reproducibility & Accessibility](10_reproducibility_accessibility.md) | A fresh run plus a readability/accessibility check |

### Your immediate priorities

1. **Get one small result working.** Load a small, real dataset and make a meaningful count, table, figure, or calculation.
2. **Check that the result is credible.** Verify a sample by hand, compare with an independent computation or baseline, or examine an edge case.
3. **Document changes from your initial plan.** If your research question, dataset, or method changed, explain the evidence that prompted that decision.
4. **Prepare two different explanations.** The paper should document the meaningful research branches (including failed attempts); the presentation should follow one clear path through what works.
5. **Make it reproducible.** Have a teammate run the central analysis from a clean copy using your README.

A small project that works and has been checked is more convincing than an ambitious program whose output you cannot explain.

### The most important rule

**Do not wait until the end to find out whether the project works.**

As early as possible, prove that your team can:

1. access the data;
2. explain what one row or record represents;
3. identify the columns/fields needed for the question;
4. compute one small result;
5. explain that result in plain English.

If one of these fails, revise the question or source while the project is still small.

## What is enough analysis?

A good beginner project may use only a few well-chosen methods. Appropriate choices include:

- counts and percentages;
- mean and median;
- grouped summaries;
- comparisons;
- rankings;
- distributions;
- scatter plots;
- time trends;
- correlation, with appropriate caveats;
- simple regression when justified;
- simulation.

Advanced machine learning is **not required**. Do not add a method just because it sounds impressive.

## The research tree

The **primary source paper is the root**. Cite it where you introduce the idea you built on, show how it led to your question, and give the full entry in Works Cited. Cite the data you analyzed separately if they came from another source.

Read the tree from the bottom up. Try a download while a teammate checks whether an API offers newer observations. Compare [cleaning choices](19_cleaning_data.md) on the same rows. Then share a data version so teammates can compare models or explore related questions.

That branching process is part of the project, not something to hide.

The two final products use the tree differently:

- **Final report:** records the larger [research tree](https://mathguy-uf.github.io/MAD2502/capstone/06_research_tree.html), including meaningful mistakes, failed approaches, evidence that changed a decision, and what the team learned.
- **Presentation:** follows one clean path through the tree so the audience can understand the **question → method → evidence → conclusion** without hearing every detour.

A failed experiment or analysis can still support a strong project when the team clearly describes what failed, investigates why, provides evidence, explains what was learned, and avoids conclusions the evidence does not support.

## Current final-project expectations

Unless Canvas gives a different current instruction, plan for:

- **one ZIP per group** containing code, README, necessary ancillary files, and the paper as a PDF;
- **one coherent group report**, roughly **5 pages per student**;
- a **10–12 minute group presentation** that explains the math at the [Calculus I level](09_presentation.md);
- clear, readable figures with informative labels/captions;
- cited data sources and background sources;
- reproducible instructions for obtaining the data and running the code;
- **no API keys, passwords, or other secrets in the submission**;
- accessible figures and presentation materials, including readable text, usable contrast, meaningful labels, and communication that does not rely on color alone.

**If your group presented in class:** post a note on the Canvas discussion board saying you presented in class and attach the PowerPoint exported as a PDF. See the [final checklist](12_final_checklist.md) for details.

“One coherent group report” means the document should read as one project, not as separate mini-reports pasted together by different teammates.

## Copyable starter notebook

Use the [Capstone Starter Notebook](capstone_starter.ipynb) if a blank notebook feels too open-ended.

[View on GitHub](capstone_starter.ipynb) · [Run in Google Colab](https://colab.research.google.com/github/mathguy-uf/MAD2502/blob/main/capstone/capstone_starter.ipynb) · [Launch Binder/JupyterLab](https://mybinder.org/v2/gh/mathguy-uf/MAD2502/main?urlpath=lab/tree/capstone/capstone_starter.ipynb)

The starter notebook follows the same pathway as this guide. It gives you places to record the question and source, inspect the data, check whether the needed columns exist, compute a first result, make a useful graph, interpret it, record limitations, and update the project journal.

The example observations in the notebook are intentionally tiny and fictional so the notebook runs before you replace them with your own data.

## A strong beginner capstone

A strong project is not the one with the most code. It is one where your team can clearly answer:

- What question did we ask?
- Why is the source credible enough for this question?
- What does one row/record represent?
- What did we do to the data?
- Why did we choose this analysis?
- What did we find?
- What can we **not** conclude?
- Could another person follow our steps?

A smaller question answered carefully is better than a huge question answered vaguely.

## When the project changes

Real projects change. You may discover:

- the source is unreliable;
- the needed variable is missing;
- a column is stored differently than expected;
- the first graph is uninformative;
- an analysis is too complicated for the available data;
- your original question cannot be answered.

That is not automatically a failure. Record it in the [Project Journal](05_project_journal.md), explain the decision, and revise. The [Research Tree](https://mathguy-uf.github.io/MAD2502/capstone/06_research_tree.html) shows how useful detours can become part of the final report.

## What Canvas controls

The expectations above describe the general capstone structure. Canvas remains authoritative for requirements, grading, the presentation options available to your group, presentation and submission instructions, and course-specific AI-use rules.

## Working with your group on GitHub

If your team wants one shared place for code, notebooks, figures, and project history, use the **[GitHub for a Group Project](11_github_group_projects.md)** guide.

It is written for beginners and covers:

- creating one shared repository and adding collaborators;
- cloning the repository once;
- the everyday `pull → work → commit → push` cycle;
- dividing work so teammates do not overwrite each other;
- why two people should avoid editing the same Jupyter notebook at the same time;
- what to do when a push is rejected or a merge conflict appears;
- keeping API keys and private information out of GitHub.

For a first capstone, the goal is not to master every Git feature. The goal is to keep one reliable shared project without losing each other's work.

## Technical help

If Python or data science is still new, use the Applied Data materials:

- [Data Science Start Here](../applied_data/00_data_science_start_here.ipynb)
- [eBird API](../applied_data/01_ebird_api.ipynb)
- [pandas Basics](../applied_data/02_pandas_basics.ipynb)
- [Statistics Villains](../applied_data/03_statistics_villains.ipynb)
- [Data Rescue Kit](../applied_data/04_data_rescue_kit.ipynb)

The goal is not to memorize commands. The goal is to learn a repeatable process for turning data into evidence.

[← Return to the course website](https://mathguy-uf.github.io/MAD2502/)
