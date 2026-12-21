# CalibraLab

Turn a table of UV–Vis standards into a calibration curve, inspect the residuals and calculate the concentration of a diluted sample. Designed for chemistry practicals on shared computers and phones.

**[Download the project](https://github.com/prasadbg17-star/CalibraLab/archive/refs/heads/main.zip)** · Extract the ZIP and open **index.html** in a modern browser. No server, login, packages or network connection required.

## Try a worked example

The app opens with synthetic practice readings. The first column is concentration in mg/L and the second is absorbance.

~~~csv
0,0.011
2,0.171
4,0.325
6,0.496
8,0.641
10,0.816
~~~

1. Keep the sample absorbance at **0.431** and dilution factor at **5**.
2. The fitted line is approximately **A = 0.080086 C + 0.0095714**. The measured solution contains about **5.262 mg/L**. Multiplying by five gives **26.31 mg/L** in the original sample.
3. Click **Show residuals** to examine the deviations from the line. Expand **Check calculations and readings** to see each fitted value.
4. Change the sample absorbance to **1.2**. The app withholds the estimate because the measured solution would exceed the calibration range.

## Use your own readings

Choose **Clear**, paste two numeric columns without a header and select the unit used in your table. Use decimal points. Commas, tabs and semicolons separate columns. Use at least three distinct concentration levels and up to 500 rows. Each replicate has equal weight.

Enter the absorbance and the ratio of final volume to aliquot volume. Use 1 for undiluted samples. Changing units only relabels values. Export a CSV or print a report before closing the tab. No readings are stored or sent anywhere.

## Method and limits

The model uses ordinary least squares with a fitted intercept and a positive slope. For a fitted line A = mC + b, the original concentration is (A − b) × dilution factor / m. The range check applies before dilution correction. Residuals are observed minus predicted absorbance.

Use only in a suitable linear range. Check residuals, blanks and measurement conditions independently. A high R² alone cannot validate a method. The app does not estimate uncertainty, remove outliers or perform blank correction. Intended for education.

## Development

Run `node test.cjs` with Node.js 18 or newer. The tests use the analysis code embedded in the app. No install step is required.

For a bug report, include a small synthetic dataset, the expected calculation and the observed output. Please keep confidential lab records out of public issues. Contributions with reproducible tests are welcome.

[MIT licence](LICENSE)
