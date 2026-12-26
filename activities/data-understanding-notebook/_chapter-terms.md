## Chapter Terms {#chapter-terms}

**Callout Block**: A formatted block in Quarto Markdown that sets off important content, such as a note, tip, warning, or reflection, so it stands out visually in the rendered document. Callout blocks are created with `:::` syntax and a callout class such as `.callout-note`, and in HTML output they appear as styled boxes with distinctive formatting.

**Categorical Data**: Data whose values place observations into groups or categories. The categories may have no natural order (nominal) or may have an order with uneven gaps between categories (ordinal). In R, categorical data are often stored as factors.

**Census**: A complete count or measurement of every member of a population, rather than just a subset.

**Central Tendency**: A measure that represents the center or typical value of a dataset. Common measures of central tendency include the mean, median, and mode.

**Continuous Data**: Numerical data that can take any value within a range, including values between other values. Measurements such as height, weight, and time are typical examples.

**Descriptive statistics**: Numerical summaries that describe the main features of a dataset, such as measures of central tendency (mean, median, mode) and measures of variability (range, variance, standard deviation).

**Discrete Data**: Numerical data that can take only specific, separate values, often counts such as 0, 1, 2, 3, and so on. In practice, discrete data are commonly integer-valued.

**Frequency**: The number of times a value or category appears in a dataset.

**Inline Code**: Code-style text placed within a sentence by surrounding the text with single backticks, such as `penguins`. In Quarto and Markdown, inline code is used to mark object names, function names, file names, or short code expressions so they appear in a monospace code font in the rendered report. This formatting signals to the reader, “treat this as code or a code-related name,” not as ordinary prose.

**Inline R Code**: A short R expression written inside backticks with the prefix `{r}` in this Quarto notebook (for example, <code>&#96;{r} Sys.Date()&#96;</code>) that is evaluated when you knit/render the document and replaced with its result in the output. Inline R is used to insert dynamic values (dates, computed statistics, labels) directly into your narrative text, and it can also be used in YAML fields like <code>date: "&#96;{r} Sys.Date()&#96;"</code> when supported.

**Interquartile Range (IQR)**: The range of the middle 50% of the data, calculated as `Q3 - Q1`. Because it ignores the lowest 25% and highest 25%, it is less sensitive to extreme values than the full range.

**Length**: The number of elements in an object. For a vector, `length(x)` counts its elements. For a list, it counts the components. For a data frame, it counts the columns.

**Mean**: The arithmetic average of a set of numbers, found by adding all values and dividing by the number of values.

**Median**: The middle value in an ordered dataset. If there is an even number of values, the median is the average of the two middle values.

**Mode** (statistic): The value or category with the greatest frequency in a dataset. A dataset can have one mode, more than one mode, or no mode if no value occurs more often than the others.

**Numerical Data**: Data recorded as numbers, where the values have meaningful magnitudes and consistent intervals. Numerical data are also called *quantitative* data.

**Ordered Sample**: A sample in which the order of the selected elements does matter, so `(1, 2, 3)` is different from `(3, 2, 1)`. In counting language, this is the idea behind a *permutation*.

**Ordinal Data**: Categorical data with a meaningful ranking or order, but where the differences between adjacent categories are not necessarily equal or measurable. Examples include Likert-scale responses such as “strongly disagree” to “strongly agree.”

**Parameter**: A numerical summary of a population.

**Percentile**: A value that marks the point at or below which a given percentage of observations fall. For example, the 50th percentile is the median.

**Population**: The entire collection of individuals, cases, or objects you want to study.

**Quartile**: One of the cut points that divides ordered data into four equal parts. The first quartile (`Q1`) is the 25th percentile, the second quartile (`Q2`) is the median, and the third quartile (`Q3`) is the 75th percentile.

**Range**: A simple measure of spread found by subtracting the smallest value from the largest value in a dataset.

**Sample**: A subset of the population that you actually observe or measure.

**Source**: The plain-text editing view for an `.Rmd` or `.qmd` file, where you can see and edit the actual document syntax, including the YAML header, Markdown formatting, code chunk fences, and inline R. Use Source when instructions ask you to type exact code or formatting. In RStudio, you can switch to this view with the Source button at the top-left of the document toolbar.

**Spread**: How much the values in a dataset vary or scatter rather than cluster tightly together. Common measures of spread include range, interquartile range (IQR), variance, and standard deviation.

**Standard Deviation**: A measure of spread equal to the square root of the variance. Because it takes the square root, standard deviation is expressed in the same units as the original data.

**Statistic**: A numerical summary computed from a sample.

**Summation**: The process of adding a sequence of values together. In formulas, summation is written with the capital Greek letter sigma, `Σ`, as a compact way to show a sum.

**Unordered Sample**: A sample in which the order of the selected elements does not matter, so `{1, 2, 3}` represents the same selection as `{3, 2, 1}`. In counting language, this is the idea behind a *combination*.

**Variance**: A measure of spread that describes how far values tend to vary from the mean, based on squared deviations. In introductory statistics, sample variance is commonly calculated using `n - 1` in the denominator.

**Visual**: The formatted editing view for an `.Rmd` or `.qmd` file, where the document appears more like a word processor while still saving as Markdown underneath. Visual is useful for writing narrative text, tables, citations, and formatted content, but it can hide some of the syntax students need to learn. In RStudio, you can toggle between Source and Visual using the buttons at the top-left of the document toolbar.
