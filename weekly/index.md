<!-- Markdown copy of https://obliquedata.com/weekly/ for LLMs. Keep in sync with the HTML page. -->

Oblique Weekly

# A free weekly index of industrial activity, measured from orbit

Oblique Weekly is our free public index of industrial activity, built from Copernicus satellite data. Each Monday you get a short note and the CSV files behind it.

Free. No account, no payment.

## Why this exists

Official industrial production data come out once a month, weeks after the month ends. PMIs are faster. They are also surveys of what purchasing managers report.

Satellites measure emissions, gas flares and ships every day. Most of that data is public. Turning it into a clean weekly series means cloud masking and weather adjustment on several gigabytes of raw files a day.

Oblique Weekly does that work each week and publishes the result with its gaps marked.

## What you get each week

- **A report of one to two pages.** What moved in each index against the prior week and the same week a year earlier, and where the data were thin.
- **CSV files** for every index and region, with full history and a coverage column for each week.
- **Chart pages** for each index, updated with every issue.
- **Method notes** with a dated changelog. When we change a method, the changelog says what changed and which history we recalculated.

## Industrial activity index (Sentinel-5P NO2)

Regions: China, Germany, US Gulf Coast. Each region covers its main industrial clusters.

**What it measures:** Nitrogen dioxide in the lower atmosphere over industrial areas, measured once a day by the TROPOMI instrument on Sentinel-5P. NO2 comes mostly from burning fuel, so more factory and power-plant activity raises it.

**Its limit:** Clouds and snow block the measurement. Wind and sunlight change NO2 levels from day to day, and levels follow the seasons. We adjust for weather and show the share of usable observations for each week. Traffic and power plants emit NO2 as well, so the index tracks combustion activity in a region broadly.

**The research behind it:** A Banque de France working paper tested daily Sentinel-5P NO2 data on 33 countries. Models that used NO2 nowcast monthly industrial production better than benchmark models built on PMIs. NO2 data also detected turning points about 2.5 months earlier than official monthly data. The sample ran from December 2018 to 2020, and the gains were largest during the Covid shock. Our index uses the same sensor with our own weather adjustment. We have not repeated the paper's test.

Source: Bricongne, Meunier and Pical, "Can satellite data on air pollution predict industrial production?", Banque de France Working Paper No. 847, November 2021. [Read the paper (PDF)](https://www.banque-france.fr/system/files/2023-01/wp847.pdf)

## In development

**Gas-flaring index per oil basin (VIIRS).** Heat from gas flares at oil fields, detected at night by the VIIRS instrument on NOAA's polar-orbiting satellites. Producers flare gas that comes up with the oil when they cannot pipe or sell it, so flaring tends to move with output.

**Vessel counts at ports and anchorages (Sentinel-1).** The number of vessels at each port and anchorage, from radar detections by Sentinel-1. Radar works through cloud and at night.

## Method and sources

Every index is built from data anyone can download. We name each source so you can check our work.

| Index | Sensor | Data source | Resolution | First year in our history |
|---|---|---|---|---|
| Industrial activity | TROPOMI on Sentinel-5P (ESA/Copernicus) | Copernicus, via Google Earth Engine | about 5.5 × 3.5 km, daily | 2019 |

**Weekly cadence.** Each issue covers the latest complete week.

**Weather and season.** NO2 values are adjusted for weather, then compared with the same week in earlier years. The method note gives the model and its weather inputs.

**Gaps.** When a region has too few usable observations in a week, we mark that week as low coverage in the CSV and shade it on the chart. We leave the gap visible and do not fill it with interpolated values.

**What we do not have yet.** A track record. Oblique Weekly is new. The CSV history goes back to 2019, so you can test each index against your own series before you rely on it.

## Sample chart

China industrial activity index (Sentinel-5P NO2), weekly, weather-adjusted. Solid line: this year. Dashed line: same week, average of prior years. Grey bands: low-coverage weeks.

Illustration of the weekly chart format. The live chart is published with every issue.

## Why it is free

Oblique Weekly is free. It shows how we work: open sources, stated limits and data you can check yourself. If you need a series like this for your own question, such as a region, a commodity or a single site, we build it as a data programme. [Talk to us](mailto:hello@obliquedata.com)

## FAQ

### Why not pull the data myself?

You can. Every source is public and listed above. The work sits in the processing: daily Sentinel-5P files, cloud and snow masking, a weather model, region masks and a weekly run that does not break. If you already run that pipeline, you probably do not need this. If you would rather spend those hours on your own analysis, take the cleaned series for free.

### How is this different from PMI?

PMI is a monthly survey of purchasing managers. The NO2 index measures emissions over industrial areas every week. They answer different questions, and many readers will use both. In the Banque de France study, models with daily NO2 nowcast industrial production better than PMI-based benchmarks. That sample was short (December 2018 to 2020) and included the Covid shock.

### What happens when clouds block the data?

Clouds and snow block NO2 readings. Each CSV row carries a coverage value, and the chart shades weeks with low coverage. We do not fill gaps with estimates.

### Do you have a backtest or a track record?

No track record yet. We do not publish trading backtests. You get the full history as CSV to run your own.

### Are these satellite photos of tanks or ships?

No. The indices come from gas concentrations, heat signals and radar detections measured from orbit. We do not use high-resolution photos and we do not measure tank levels.

### Why is it free?

Oblique Weekly shows our methods in public. Our work for clients is custom data programmes. The weekly index lets you judge our work before you talk to us.

## Read a full issue first

We email you a complete sample issue with its CSV files, so you can check the data before you rely on it. Sign-up opens with the first issue.

## Need a series for your own question?

Tell us the place, the period and what you need to know. We reply within two working days. [Talk to us](mailto:hello@obliquedata.com)

---

Oblique Data, headquartered in Singapore, with an office in Zug, Switzerland. Contains modified Copernicus Sentinel data 2026. For information only, not investment advice. [Legal notice](https://obliquedata.com/legal/) · [Privacy](https://obliquedata.com/privacy/) · [Careers](https://obliquedata.com/careers/)
