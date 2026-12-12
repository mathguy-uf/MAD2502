# MLA style for the capstone paper

[Capstone home](README.md) · [Final report structure](08_final_report.md) · [The research tree](https://mathguy-uf.github.io/MAD2502/capstone/06_research_tree.html)

**Use a short citation where you borrow an idea. Put the full publication details and link in Works Cited.** The citation lets the reader find both the source and the part you used.

## Replace a pasted link with a citation

**First draft**

> Four datasets can have nearly identical regression lines and very different scatterplots. https://doi.org/10.1080/00031305.1973.10478966

**Revision**

> Four datasets can have nearly identical regression lines and very different scatterplots (Anscombe 17–18). We wanted to know whether the largest prediction error would distinguish the four datasets, so we computed it separately for each one.

**What changed?** The name points to a Works Cited entry beginning with *Anscombe*. The numbers point to the article's printed pages. The period follows the parentheses. The next sentence identifies the group's own question. A reader can now tell where the published work ends and the team's investigation begins.

**Matching Works Cited entry**

> Anscombe, F. J. “Graphs in Statistical Analysis.” *The American Statistician*, vol. 27, no. 1, Feb. 1973, pp. 17–21, https://doi.org/10.1080/00031305.1973.10478966.

The entry gives the page range for the whole article. The in-text citation points to just the pages supporting the sentence. Use the page printed on the article, even if a PDF viewer counts a cover sheet as page 1.

## Choose the shortest clear in-text citation

Cite quotations, paraphrases, borrowed methods, data, figures, and ideas. Changing the wording still leaves you responsible for crediting the source. Put the citation close enough that readers know which claim it supports.

| Situation | Example or pattern |
| --- | --- |
| Author named in your sentence | Anscombe compares four datasets with nearly identical regression results (17–18). |
| Author absent from your sentence | The four scatterplots reveal different patterns (Anscombe 18). |
| Exact words | Anscombe writes, “Graphs are essential to good statistical analysis” (17). |
| Two authors | `(Lee and Patel 42)` |
| Three or more authors | `(Lee et al. 42)` |
| Named author, no pages or other numbered divisions | `(Lee)`. If you already named Lee in the sentence, you are done. |
| No author, no pages | Use the opening words of the title, such as `(“Anscombe’s Quartet”)` for the documentation below. |
| Two works by the same author | Add a short title to distinguish them, as in `(Anscombe, “Graphs” 18)`. |

Lee and Patel are sample names. In an author–page citation, skip the comma, year, and `p.` or `pp.` Never invent a page number for a website. If a source has an organization as its author, match the name that starts the entry. Keep quotation marks for article or page titles and italics for standalone works.

## Give the paper and the data separate credit

The **primary paper** explains where your research question came from. The **dataset** supplies observations. A **documentation page** explains fields or units. A single project may use all three.

Suppose you read Anscombe's article and used the R documentation to understand the columns. Here is a sentence citing the documentation.

> The first three datasets use the same x-values, while the fourth uses only 8 and 19 (“Anscombe’s Quartet”).

The matching entry begins with the page title because the page lists no individual author.

> “Anscombe’s Quartet of ‘Identical’ Simple Linear Regressions.” *R Documentation*, https://stat.ethz.ch/R-manual/R-devel/library/datasets/html/anscombe.html.

If you downloaded the data elsewhere, cite the exact file or release you analyzed too. Use the following patterns and omit unavailable elements. Replace every bracketed field.

- **Dataset** — [Creator]. *[Dataset Title]*. [Version], [Repository or publisher], [Release date], [DOI or stable URL].
- **Web page or API documentation** — [Author]. “[Page Title].” *[Site Name]*, [Publisher if different from site], [Date], [URL]. Accessed [day abbreviated month year].

For changing sources, record your actual access date. In Methods, identify the endpoint, filters, units, and time window so a teammate can repeat the request. Remove keys and tokens from links. For a graph you made from outside data, credit the data in the caption and include its full entry in Works Cited.

## Set up your group paper

Follow Canvas for assignment-specific directions. Use the [report guide](08_final_report.md) for the sections and this checklist for MLA formatting.

1. **Page setup.** Use one-inch margins, a readable font such as 12-point Times New Roman, and double spacing throughout. Set extra paragraph spacing to zero. Indent each body paragraph's first line half an inch.
2. **Names and title.** For a group paper, list each contributor on a separate line, then the instructor, course, and date on separate lines, for example Dr. Harrington, MAD 2502, and 6 October 2025. Follow the course directions for a group title page. Center the paper title in normal type. A specific title such as “Can Prediction Errors Distinguish Four Datasets with Similar Regression Lines?” tells readers what you investigated.
3. **Page numbers.** Use automatic page numbers in the upper-right running header, half an inch from the top. A typical single-author header reads `Rivera 2`. For a group, use the team identification requested by your instructor. Keep numbering consecutive through Works Cited.
4. **Works Cited.** Insert a page break at the end of the paper. Center the plain heading Works Cited. Alphabetize entries by their first element, ignoring an initial *A*, *An*, or *The* in titles. Double-space without bullets or extra blank lines. Apply a half-inch **hanging indent** so the first line is flush left and later lines are indented.
5. **Export and check.** In the PDF, pick one in-text citation and find its matching entry. Follow the DOI or URL and locate the evidence. Work backward from each entry to where you used it in the paper.

## Try the edit

Find a sentence in your draft that ends in a URL. Open the source. What exact fact did you borrow? What name or title will start its entry? Write the sentence again using that name or title and a page number if available. Follow it with one sentence explaining what your team did with the idea.

[MLA in-text citations](https://style.mla.org/in-text-citations-overview/) · [MLA Works Cited examples](https://style.mla.org/works-cited/citations-by-format/) · [Purdue OWL on MLA formatting](https://owl.purdue.edu/owl/research_and_citation/mla_style/mla_formatting_and_style_guide/mla_general_format.html) · [AI assistance and citations](18_ai_assistance.md)
