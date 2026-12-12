---
layout: default
title: The Research Tree
permalink: /capstone/06_research_tree.html
---

# How the research tree grows

[← Project Journal](https://github.com/mathguy-uf/MAD2502/blob/main/capstone/05_project_journal.md) · [Cleaning data](https://github.com/mathguy-uf/MAD2502/blob/main/capstone/19_cleaning_data.md) · [Next: Interpretation →](https://github.com/mathguy-uf/MAD2502/blob/main/capstone/07_interpreting_results.md)

**Start at the bottom and read upward.** Your primary source paper is the root. A question grows from it. Each time you encounter a choice, try a small test that helps you decide which branch to follow. Teammates can explore different branches at the same time.

[![Read upward from a cited paper to a question. Explore a download, an API or another source. Compare cleaning choices, test models and related questions, then bring the evidence together.](research_tree.svg)](research_tree.svg)

[Open the full-size tree to zoom in](research_tree.svg)

## 1. Begin with the primary paper

Which result, assumption, figure, or method made you curious? Read the original paper. Cite it where you introduce the idea and include its full entry in Works Cited. Refer to it again when you adapt a method or compare findings. Cite a separate data source if you obtained the observations elsewhere.

Try completing this sentence together.

> The authors found **[result]** using **[method]** **[in-text citation]**. We want to know whether the same pattern holds when we change **[one condition]**. To check, we need **[specific fields and coverage]**.

The [MLA guide](https://github.com/mathguy-uf/MAD2502/blob/main/capstone/17_mla_style.md) shows how to connect a published finding to your own question.

## 2. Make progress with the data you can get

Suppose you want to know whether a pattern still holds in recent months. A downloadable CSV opens immediately. The API, a way for Python to request selected records from a service, takes longer to learn. **What can you learn from the file today?**

| Branch | Small test | What to do with the evidence |
| --- | --- | --- |
| Download the file | Inspect the columns, check the latest observation date, and plot a small sample. | If the file covers the question, keep using it. If it ends too early, keep the working code and label the plot as preliminary. |
| Try the API | Request one short period that overlaps the file and one recent period. Check for missing pages of results. | Compare matching records, units, and dates. Switch if the API supplies the coverage you need and you can explain any discrepancies. |
| Try another source | Look up a missing variable and check its definition. | If it measures something different, revise the question or seek better data. |

These branches can reconnect. A teammate can work on the first graph while another tests a small API request. If each source can produce a table with the same columns and units, both can use the same plotting function.

## 3. Let the evidence change your question

Imagine the file ends in June and you need observations through September. Test the API before assuming it is more current. If the API includes September, check an overlapping week in June before switching. If both sources end in June, consider asking **“Did the pattern hold during the first half of the year?”** State why the time window changed.

If one source reports daily totals and the other reports individual events, decide how to make the units comparable. Avoid appending overlapping rows twice. Keep a dated copy when permitted, record the query and filters, and preserve the earlier result for comparison.

## 4. Compare two cleaning decisions

Start from the same unchanged records. Suppose a measurement has a warning flag and its accuracy is uncertain. One teammate keeps it. Another temporarily sets it aside. Both calculate the same statistic and record the number of observations used.

In the [fictional data cleaning exercise](https://github.com/mathguy-uf/MAD2502/blob/main/capstone/19_cleaning_data.md), keeping the flagged value puts one group 2 mm ahead. Setting it aside puts that group 2 mm behind. The reversal tells you where to investigate. Check the flag's definition and report the uncertainty if you cannot resolve it.

## 5. Explore different models and questions together

Agree on a data version and write down what one row represents. Then divide a **question** into small investigations. These are options. Use the branches that help answer your question.

| Parallel branch | What a teammate might try | What to bring back |
| --- | --- | --- |
| Simple baseline | Predict the training-set mean for every test observation. | A first error value that another method should improve on. |
| Another model | Fit a line using a relevant variable. | The error on the same test rows, in the same units, plus a plot showing where the line misses. |
| Related question | Does the overall pattern also hold within each group or time period? | A graph with group sizes and an explanation of any exceptions. |
| Independent check | Recompute a small result by hand or reproduce a teammate's figure from the original file. | The expected and actual results, including any mismatch. |

For prediction, agree on the training and test rows and an error measure before comparing methods. For example, if the baseline's average absolute error is 3.0 units and the line's is 3.4 on those same rows, the baseline did better on that test. A more complicated model still taught you something. For a descriptive project, compare summaries or plots instead.

If two teammates changed both the cleaning rule and the method, you cannot tell which change caused a difference. Rerun both methods on the same data, then hold the method fixed and vary the cleaning rule.

## Bring the branches back together

At your next meeting, ask each teammate to show **one result, one decision it affected, and one question that remains**. Decide which branches to combine, keep separate, pause, or pursue. You do not need to try every method on this page.

A useful journal entry might read like this.

> The download ended in June. We used it to test our monthly graph while we checked the API. The first API request returned fewer June records because we had retrieved only the first page. After loading every page, the overlapping counts matched. We used the API for July through September and kept the June comparison as a check.

## When a branch stalls

Record what you expected, what happened, the evidence you checked, what you learned, and what you tried next. A failed attempt can explain a good decision.

### When code fails

Treat an error as information.

Ask:

1. What line failed?
2. What type of object did Python actually receive?
3. What did I expect?
4. Is the problem code, data, file location, missing values, or an assumption?
5. What is the smallest test that would distinguish those possibilities?

Record a meaningful discovery in the journal. You do not need to preserve every typo.

### When the analysis fails even though the code runs

Sometimes the program runs but the analysis is still inappropriate.

Examples:

- correlation used on a relationship that is clearly nonlinear;
- means compared when one group has a severe outlier and tiny sample;
- regression used without first examining the scatter plot;
- a time trend built from dates that do not represent the event time;
- missing values silently changing the denominator;
- a model used mainly because it sounds advanced rather than because it answers the question.

A program that runs is not automatically a valid analysis.

## Final report: show the larger tree

The final report should document the **larger research tree**. Include meaningful branches when they affected the project, such as:

- sources or datasets considered and rejected;
- missing variables that forced a change;
- important errors that exposed a real problem;
- changes in data cleaning;
- revisions to the question;
- methods tried and abandoned;
- evidence that led to the final method;
- limitations discovered along the way.

Do not turn the report into a diary of every typo. Include the branches that explain important decisions.

A reader should be able to reproduce your final approach and understand why you chose it.

## Presentation: follow one clean path

The presentation has a different job. It should follow **one clean path through the tree** so the audience can understand the project within the available time.

A useful presentation path is:

**cited paper → question → data → method → strongest evidence → conclusion → limitation**

You may briefly mention a failed branch when it explains an important decision, but you do not need to present every source, error message, or abandoned idea.

Think of the distinction this way:

- **Report:** show the important tree.
- **Presentation:** trace the clearest honest path through that tree.

## Beginner checkpoint

Draw your current project tree using boxes, arrows, or indented bullet points. Mark:

- the primary paper with a citation and the idea you took from it;
- your original question and how it grew from that idea;
- sources/datasets tried;
- a decision you changed after checking the evidence;
- what different teammates tried and where their work came together;
- a cleaning choice and what changed when you tested another rule, if relevant;
- the result that currently best answers the question.

Then write:

> We changed **[source/question/cleaning/method]** because **[specific evidence]**. We learned **[lesson]**, so our next step is **[action]**.

Next: [Interpret Results Responsibly](https://github.com/mathguy-uf/MAD2502/blob/main/capstone/07_interpreting_results.md)
