<!-- Markdown copy of https://obliquedata.com/research/china-no2/ for LLMs. Keep in sync with the HTML page. -->

Research note · Status: method published, results in preparation

# Reading China's industrial cycle from NO2

**Area:** Economy and markets

**Question:** Does weekly NO2 over China's industrial regions turn before the official industrial production figures do?

**Why it matters:** China's industrial production data come out monthly, about two weeks after the month ends. The official PMI is a survey. A weekly measured series could show turns earlier.

**Data:** TROPOMI on Sentinel-5P, daily since 2018, about 5.5 × 3.5 km per pixel. Official industrial production from the National Bureau of Statistics of China.

**Method:**

1. Mask clouds and snow; keep pixels with quality value of at least 0.75.
2. Average over fixed industrial region masks, weighted by area.
3. Adjust for weather (wind, temperature, boundary-layer height) and compare each week with the same week in earlier years.
4. Compare turning points of the weekly index with monthly industrial production.

**What earlier work found:** A Banque de France working paper (No. 847, 2021) tested NO2 on 33 countries. Models with NO2 nowcast industrial production better than PMI-based benchmarks, and NO2 detected turning points about 2.5 months before official monthly data. The sample ran from December 2018 to 2020, including the Covid shock.

**Limits:** NO2 also comes from traffic and power plants. Winter heating and snow cover change the signal. Lockdowns and holidays (Chinese New Year) need separate handling.

**Status:** Method published, results in preparation. The live index runs in [Oblique Weekly](https://obliquedata.com/weekly/).

---

Oblique Data, headquartered in Singapore, with an office in Zug, Switzerland. Contains modified Copernicus Sentinel data [2026]. For information only, not investment advice. [Legal notice](https://obliquedata.com/legal/) · [Privacy](https://obliquedata.com/privacy/) · [Careers](https://obliquedata.com/careers/)
