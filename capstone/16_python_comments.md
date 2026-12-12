# Python comments and docstrings

[MAD 2502 capstone](README.md) · [Document AI assistance](18_ai_assistance.md)

A teammate reads your code and asks, “Did you mean to keep the zeros?” That question tells you exactly where a comment would help.

## What does the reader need to know?

| Reader's question | Where to answer it |
| --- | --- |
| What does this variable hold? | Use a name like `errors` or `observed_errors` instead of `a`. |
| Why did you filter the data this way? | Put a `#` comment immediately above the decision, at the same indentation. |
| What can I pass to this function, and what will I get back? | Put a docstring inside the function, as its first statement. |
| How does this calculation answer our research question? | Use a Markdown cell before the analysis in Jupyter. Interpret the result below it. |

## One line, two comments

Suppose an error is the observed value minus the predicted value. A zero means the prediction was exact. In this example, `None` means the observation was unavailable.

**First draft**

```python
errors = [-2, 0, 1, None]

# Loop through the errors.
observed_errors = [e for e in errors if e is not None]
```

**Revision**

```python
errors = [-2, 0, 1, None]

# Keep exact predictions in the average. Only None means missing.
observed_errors = [e for e in errors if e is not None]
```

The first comment describes Python syntax. The second protects a mathematical decision. A teammate who shortens the condition to `if e` will accidentally remove both `0` and `None`.

Python ignores the text after a `#` outside a string. You can add or remove that comment without changing the calculation.

## When to use `"""`

A docstring is a string that Python makes available through `help()` and `__doc__`. Use three straight double quotes on each side. A one-line summary is enough for a simple function.

```python
def residual(observed, predicted):
    """Return the observed value minus the predicted value."""
    return observed - predicted
```

Document functions your teammates will call. Start with a verb such as “Return” or “Compute.” If the caller needs more information, leave a blank line after the summary. Explain inputs, units, return value, special cases, and any important exceptions or side effects. Put the closing quotes on their own line for a multiline docstring.

**Predict first.** What should the mean absolute error be for `[-2, 0, 1, None]`? How many values belong in the denominator?

```python
def mean_absolute_error(errors):
    """Return the average absolute error in the original units.

    Pass an iterable of numeric errors with None for missing values.
    Raise ValueError if there are no recorded errors.
    """
    # Keep exact predictions in the average. Only None means missing.
    magnitudes = [abs(e) for e in errors if e is not None]
    if not magnitudes:
        raise ValueError("At least one recorded error is required.")
    return sum(magnitudes) / len(magnitudes)


print(mean_absolute_error([-2, 0, 1, None]))
help(mean_absolute_error)
```

Run the cell. You should see `1.0` because (2 + 0 + 1) / 3 = 1. The help text explains how to call the function. The `#` comment stays in the source for the person editing it.

**Change one thing.** In a practice copy, replace `if e is not None` with `if e` and rerun the cell. The result jumps to `1.5`. Explain which term disappeared and why the numerator stayed the same. Restore the original condition and try `[0, 0]` and `[None]`.

Triple quotes also create ordinary strings. A standalone string midway through a function does not become its docstring. For a longer comment, start each line with `#` and a space. In a notebook, use Markdown for longer explanations.

## PEP 8 habits worth practicing

- Put one space after `#`. Write complete sentences. Indent a comment inside a loop or function to match the code it explains.
- Use an inline comment sparingly for a short detail. Leave at least two spaces between the code and `#`, as in `threshold_mm = 0.5  # Smaller readings fall below sensor accuracy.`
- Aim for at most 79 characters per code line and 72 for flowing comments and docstrings. Break a long explanation across lines above the code.
- Explain a cutoff, unit conversion, unexpected exception, source assumption, or reason for choosing a method. Remove comments like `# Import pandas.` when the next line already says it.
- Reread the comment after changing the code. An outdated explanation can persuade a teammate to undo a correct fix.

## Try it on your project

Pick one line that changes which observations enter a calculation. Ask a teammate to predict which rows survive and explain why. If they can read the condition but have to guess the reason, add that reason. Then ask them to call one of your functions using only `help()`. What information was missing?

[PEP 8 on comments](https://peps.python.org/pep-0008/#comments) · [PEP 257 on docstrings](https://peps.python.org/pep-0257/) · [Final checklist](12_final_checklist.md)
