# Cleaning data and checking what changes

[MAD 2502 capstone](README.md) · [First Python result](03_first_python_result.md) · [Research tree](https://mathguy-uf.github.io/MAD2502/capstone/06_research_tree.html)

[Open in Google Colab](https://colab.research.google.com/github/mathguy-uf/MAD2502/blob/main/capstone/19_cleaning_data.ipynb) · [View the notebook on GitHub](19_cleaning_data.ipynb)

**Can one cleaning decision change your answer?** You will compare two groups of fictional measurements. One reading has a warning attached. Decide how to handle it, then see what happens under the other choice.

You need Python and pandas. Run the three code blocks in order in one notebook. All ten rows are invented for this exercise.

## 1. Start with the meaning of a row

Suppose an instrument measures length in millimeters. Our question is **which group has the larger mean measured length?** The accompanying instructions give us four facts.

- Each `id` represents one measurement. A repeated identical row with the same ID is a duplicate export. Two different IDs can have the same value.
- Group names ignore capitalization and surrounding spaces.
- Zero is a real reading. `NA` means the instrument did not record a value.
- `review` means the reading needs a second check. It could be accurate.

**Predict.** Which records would you check before calculating a mean? Would `isna()` recognize the text `"NA"` in a list you typed yourself?

```python
import pandas as pd

raw = pd.DataFrame(
    [
        ("01", "A", "0", "ok"),
        ("02", " A", "4", "ok"),
        ("02", " A", "4", "ok"),
        ("03", "a", "8", "ok"),
        ("04", "A", "20", "review"),
        ("05", "B", "4", "ok"),
        ("06", "B", "6", "ok"),
        ("07", "B", "8", "ok"),
        ("08", "B", "NA", "ok"),
        ("09", "B", "oops", "ok"),
    ],
    columns=["id", "group", "mm", "status"],
)

print(raw)
print(raw.dtypes)
print(raw["mm"].isna().sum())
print(raw.loc[raw.duplicated("id", keep=False)])
```

The missing count is **0**. Here `"NA"` is still a string, and so is `"oops"`. A CSV reader may already have converted some text to missing values. Inspect the actual file and the source's definitions before choosing your rules.

The last line shows **both** copies of ID 02. If the two readings had differed, you would need to investigate which record was correct. Keeping the first row would make file order decide for you.

## 2. Make a working copy and account for every change

Keep the original file or permitted API response unchanged. Work in a copy so you can rerun the analysis after you learn something new.

```python
work = raw.copy()
work["group"] = work["group"].str.strip().str.upper()

# The export repeats one identical record for the same measurement.
work = work.drop_duplicates().copy()
assert work["id"].is_unique

# Keep the original text so we can inspect failed conversions.
text = work["mm"].str.strip()
known_missing = text.eq("NA")
work["value_mm"] = pd.to_numeric(text.mask(known_missing), errors="coerce")
unexpected = work["value_mm"].isna() & ~known_missing

print(work.loc[unexpected, ["id", "mm"]])
print(work.groupby("group")["value_mm"].agg(["size", "count"]))

# Only a measured length is needed for this calculation.
usable = work.dropna(subset=["value_mm"]).copy()
print(len(raw), len(work), len(usable))
```

`errors="coerce"` turns unparseable values into missing values. We print ID 09 so that the unexpected text is visible. Check the original record or contact the provider if appropriate. Never guess a replacement from the desired result.

| Check | Rows left | What happened |
| --- | ---: | --- |
| Original export | 10 | Includes the repeated record. |
| Standardized group labels | 10 | `" A"` and `"a"` now belong to A. |
| Removed the confirmed duplicate | 9 | Each measurement ID occurs once. |
| Required a numeric length for the mean | 7 | One missing and one unreadable measurement were set aside. Zero stayed. |

In the grouped output, `size` counts all records and `count` counts available numbers. Group A has 4 of 4 readings. Group B has only 3 of 5. **Both unavailable readings belong to B.** Even a correct calculation may give a misleading comparison if those missing values were systematically high or low.

## 3. Split the analysis into two branches

**Predict first.** A has 0, 4, 8, and a flagged 20. B has 4, 6, and 8. Work out both means by hand. Now set aside the 20. Does the direction of the comparison change?

```python
def summarize(frame):
    """Return the count, mean, and median length for each group."""
    return frame.groupby("group")["value_mm"].agg(
        ["count", "mean", "median"]
    )


# Change only the rule for the warning flag.
with_flag = summarize(usable)
without_flag = summarize(usable.loc[usable["status"] != "review"])
print(with_flag)
print(without_flag)
```

| Choice | A count | A mean | B count | B mean | A mean − B mean |
| --- | ---: | ---: | ---: | ---: | ---: |
| Keep the flagged reading | 4 | 8 mm | 3 | 6 mm | +2 mm |
| Set it aside | 3 | 4 mm | 3 | 6 mm | −2 mm |

This is a **sensitivity check**. We repeated the same calculation under a different assumption. The conclusion reverses. The warning deserves investigation because the result depends on it. A large number alone is insufficient evidence of an error.

**Try one change.** Replace `"20"` with `"12"` in the first cell and rerun all three. Predict which mean will move. With the flagged value included, the groups now tie at 6 mm. With it set aside, A still averages 4 mm. Restore the original example before continuing.

**Try another question.** Look at the median, the middle value after sorting, averaging the middle pair for an even count. With 20 included, both medians are 6 mm. What does that tell you about the difference between a typical reading and the arithmetic mean?

## 4. Decide what you can defend

Look up how the provider defines quality flags. If the reading is confirmed valid, keep it. If it is a documented measurement failure, exclude it from this calculation and record why. If its status remains unresolved, show both results. Choose the rule using evidence about the measurement. Choosing whichever result makes the strongest claim would hide the uncertainty.

**Example report paragraph**

> We found nine distinct measurement IDs in ten rows. Two records from group B lacked usable lengths. Among the seven numeric readings, A averaged 8 mm and B averaged 6 mm. Excluding one unverified reading reduced A's mean to 4 mm. Because the comparison reversed, we could not confidently rank the groups without checking that reading and investigating B's missing measurements.

## 5. Apply the process to your own data

| What you find | What to try | Evidence to keep |
| --- | --- | --- |
| A download and an API cover different dates | Compare a few matching IDs over the dates both cover. Check units, time zones, and update schedules. | Source versions, retrieval dates, earliest and latest observations, and mismatches. |
| Several rows share an ID | Determine whether the ID identifies an object or an observation. Repeated measurements may require an ID and timestamp together. | The rule that defines a unique row and examples of conflicts. |
| A column mixes units or labels | Check the documentation. Convert to one unit and keep the original column. | The conversion formula and a hand-checked value. |
| Values are missing | Count missing values by group and date. Exclude only records missing a field needed for this calculation. | Counts before and after, including groups that lost the most rows. |
| An extreme value changes the result | Check for unit or entry errors. Compare with and without the value while you investigate. | Both summaries and the reason for your final choice. |
| Combining tables changes the row count | Check whether one ID matches several rows in the other table. Inspect unmatched records. | Row counts on both sides and after the join. |

**If you are predicting**, set aside test data before learning replacements, scaling factors, or thresholds from the data. Learn those rules from training data only, then apply the same rules to the test data. Otherwise, information from the test set can make a model look better than it is.

## What to bring back to your team

Share one short [journal entry](05_project_journal.md) and a before-and-after table. Include the source version, what one row means, your rule, the evidence behind it, the affected count, and the change in the result. Ask a teammate to reproduce it from the unchanged input. If two choices are defensible, show both branches in the [final report](08_final_report.md).

[Inspect missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html) · [Check repeated rows](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.duplicated.html) · [Convert text to numbers](https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html)
