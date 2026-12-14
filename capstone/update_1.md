# Update 1 — Choose a question and anchor it in a source

[Capstone home](README.md) · [Next checkpoint: Update 2](14_update_2.md)

By the end of Update 1, your team should be able to say **what you will investigate, where the evidence will come from, and why that source can support your question**. Commit to a question narrow enough to start working on in Python. You can revise it when the evidence gives you a reason.

Start your [research tree](https://mathguy-uf.github.io/MAD2502/capstone/06_research_tree.html) with the **primary source paper**. Record the authors, title, and the page, table, or figure that gave you an idea. Write one sentence connecting it to your question. If you use a different dataset or API, identify that source too. Keep the direct link in your notes for the [Works Cited entry](17_mla_style.md).

## What to show

1. **State your working question.** What will you count, compare, reproduce, or test? Name the population, time period, or mathematical case when it matters.
2. **Identify your anchor source.** Give the title, creator or publisher, and a direct link or citation. Point to the dataset, API endpoint, table, paper, or documented model you actually inspected. Other sources can supply context or extend the project.
3. **Show how the source supports the question.** Identify one concrete piece of evidence. For a dataset, explain what one record represents and name the fields you need. For a paper or simulation, identify the equation, assumptions, or published result that Python will implement or check. Name one limitation and explain how it shapes your question.
4. **Describe your first Python step.** What small calculation, comparison, or reproduction will tell you that you can proceed? Update 2 is where you show the code you ran and the output you obtained.

## Example — How a source changes a question

Suppose a campus events calendar lists dates, venues, and event categories. Your team wants to know which events attract the most students. Open an entry: it gives the scheduled time and place, but no attendance count. Even a complete download could only tell you which events were **listed**.

Using that calendar as your anchor, you could ask, “Which venues had the most listed music events during the fall term?” One record is a listed event. Its date and category select the events to include, and its venue tells you where to count it. Your first Python step would be to inspect a few music entries for missing venues. If attendance is what you really want to study, find a source that records attendance before committing to that question.

See [Question and Scope](01_question_and_scope.md) and [Finding and Evaluating Data](02_finding_data.md). Follow Canvas for submission details.
