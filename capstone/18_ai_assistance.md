# How to document AI assistance in Python

[Capstone home](README.md) · [Python comments and docstrings](16_python_comments.md) · [MLA style](17_mla_style.md)

Check Canvas first. The course rules determine what assistance you may use and what you must submit. These examples show how to explain permitted help so a teammate can trace a piece of code back to the prompt, the suggestion, and your own work.

## What belongs next to the code?

A note like `# Used ChatGPT.` leaves the reader guessing. Did you ask for an explanation, get a test case, adapt a whole function, or debug one line?

Put a short `#` note directly above the affected block or function. In Jupyter, a Markdown cell immediately above the code also works. Keep the function's docstring focused on how to use it. If several cells share one prompt, give the prompt a label in your journal or README and refer to that label at each relevant location.

## Worked example — a suggestion that loses valid data

This is a fictional exchange. Use your own details and only report checks you actually ran.

**Prompt A1** — “How can I average the absolute values in a list of prediction errors while skipping missing values represented by None?”

**Suggested filter** — `if e`. Before running it, predict what will happen to `0`. Should an exact prediction count toward the average?

```python
errors = [-2, 0, 1, None]
print([e for e in errors if e])
print([e for e in errors if e is not None])
```

The first list is `[-2, 1]`. The second is `[-2, 0, 1]`. Python treats both zero and `None` as false in a condition. Removing an exact prediction changes the average absolute error from 1 to 1.5.

**Revised code with a local note**

```python
# AI help A1 (ChatGPT, 6 Oct. 2025). Asked how to skip missing errors.
# We adapted the suggested filter to keep zeros and tested it below.
def mean_absolute_error(errors):
    """Return the mean absolute error, skipping None values.

    Raise ValueError if no numeric observations remain.
    """
    magnitudes = [abs(e) for e in errors if e is not None]
    if not magnitudes:
        raise ValueError("At least one recorded error is required.")
    return sum(magnitudes) / len(magnitudes)


assert mean_absolute_error([-2, 0, 1, None]) == 1.0
assert mean_absolute_error([0, 0]) == 0.0
```

Run the cell. Both assertions pass silently. The first checks the hand calculation (2 + 0 + 1) / 3 = 1. The second checks that a perfect set of predictions is valid. Change the filter back to `if e` in a practice copy and see which assertion fails first.

## What would a matching journal entry look like?

| Field | Example for A1 |
| --- | --- |
| Location | `analysis.py`, `mean_absolute_error` |
| Tool, model, date | ChatGPT, GPT-4o, 6 Oct. 2025. Record the actual model if shown. |
| Prompt | “How can I average the absolute values in a list of prediction errors while skipping missing values represented by None?” |
| Suggestion | Use a list comprehension with `if e`. |
| Our contribution | We kept the comprehension, replaced its condition with `if e is not None`, and added an error for an empty result. |
| Independent check | With the corrected filter, the mixed list gave 1.0 and two zeros gave 0.0. Both matched our hand calculations. |

For a follow-up prompt that changes the approach, add a second entry and identify the affected lines or function. If you summarize a long prompt, label it as a summary. Preserve exact wording when the assignment requires it. Keep secrets, private records, and restricted data out of prompts and submitted logs. See the [course data guidance](12_final_checklist.md#sources-research-notes-and-ai-assistance).

**If you only asked for an explanation**, say so. For example, `# A2. ChatGPT explained truth testing. We wrote the filter and tests.` If you used generated code unchanged, identify the relevant block and say that explicitly. You still need to understand and check it.

## How to reference the help in the report

Explain the role of the tool in Methods or the course's required disclosure. When you quote, paraphrase, or incorporate AI-generated material, give it an in-text reference and a matching Works Cited entry. A code note helps a reader locate the contribution. Follow any additional Canvas disclosure requirements.

**Example sentence for A1**

> We adapted a suggested filter (“How can I average”) because it removed exact predictions. We verified our revision by hand on a list containing both zero and a missing value.

**Matching MLA entry for this fictional example**

> “How can I average the absolute values in a list of prediction errors while skipping missing values represented by None?” prompt. *ChatGPT*, model GPT-4o, OpenAI, 6 Oct. 2025, [safe, stable conversation URL].

Replace the placeholder with a stable link when sharing is permitted and safe. If the tool offers no stable link, use its general URL. Never publish a private conversation to make a citation. Identify the generated material first, then the tool, model if known, provider, date, and location. Read and cite the original paper or documentation for any factual claim you use.

**Team check.** Choose one assisted block. Can a teammate locate the prompt, explain which part came from the tool, identify your changes, and reproduce a test that would catch a wrong answer?

[MLA guidance on generative AI](https://style.mla.org/citing-generative-ai-updated-revised/) · [Project journal](05_project_journal.md) · [Final checklist](12_final_checklist.md)
