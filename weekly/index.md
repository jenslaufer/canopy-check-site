<!-- Markdown copy of https://obliquedata.com/weekly/ for LLMs. Keep in sync with the HTML page. -->

Oblique Weekly

# Weekly activity indices from orbit, as CSV, for 49 € a month

Oblique Weekly turns free Copernicus satellite data into weekly indices for commodity and macro traders. Each [Monday] you get a short report and the CSV files behind it.

49 € a month or 490 € a year. Card payment via Stripe. Cancel online at any time.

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

Regions: China, Germany, US Gulf Coast. [Exact areas to be fixed, e.g. named industrial clusters.]

**What it measures:** Nitrogen dioxide in the lower atmosphere over industrial areas, measured once a day by the TROPOMI instrument on Sentinel-5P. NO2 comes mostly from burning fuel, so more factory and power-plant activity raises it.

**Its limit:** Clouds and snow block the measurement. Wind and sunlight change NO2 levels from day to day, and levels follow the seasons. We adjust for weather and show the share of usable observations for each week. Traffic and power plants emit NO2 as well, so the index tracks combustion activity in a region broadly.

**The research behind it:** A Banque de France working paper tested daily Sentinel-5P NO2 data on 33 countries. Models that used NO2 nowcast monthly industrial production better than benchmark models built on PMIs. NO2 data also detected turning points about 2.5 months earlier than official monthly data. The sample ran from December 2018 to 2020, and the gains were largest during the Covid shock. Our index uses the same sensor with our own weather adjustment. We have not repeated the paper's test.

Source: Bricongne, Meunier and Pical, "Can satellite data on air pollution predict industrial production?", Banque de France Working Paper No. 847, November 2021. [Link: https://www.banque-france.fr/system/files/2023-01/wp847.pdf]

## In development

**Gas-flaring index per oil basin (VIIRS).** Heat from gas flares at oil fields, detected at night by the VIIRS instrument on NOAA's polar-orbiting satellites. Producers flare gas that comes up with the oil when they cannot pipe or sell it, so flaring tends to move with output.

**Vessel counts at ports and anchorages (Sentinel-1).** The number of vessels at each port and anchorage, from radar detections by Sentinel-1. Radar works through cloud and at night.

## Method and sources

Every index is built from data anyone can download. We name each source so you can check our work.

| Index | Sensor | Data source | Resolution | First year in our history |
|---|---|---|---|---|
| Industrial activity | TROPOMI on Sentinel-5P (ESA/Copernicus) | Copernicus, via Google Earth Engine | about 5.5 × 3.5 km, daily | [2019] |

**Weekly cadence.** Each issue covers the latest complete week.

**Weather and season.** NO2 values are adjusted for weather, then compared with the same week in earlier years. The method note gives the model and its weather inputs.

**Gaps.** When a region has too few usable observations in a week, we mark that week as low coverage in the CSV and shade it on the chart. We leave the gap visible and do not fill it with interpolated values.

**What we do not have yet.** A track record. Oblique Weekly started publishing in [month 2026]. The CSV history goes back to the first year in the table above, so you can test each index against your own series before you rely on it.

## Sample chart

[CHART PLACEHOLDER: China industrial activity index (Sentinel-5P NO2), weekly, weather-adjusted, [2019]–today. Solid line: this year. Dashed line: same week, average of prior years. Grey bands: low-coverage weeks. Axis: index, [2019 average = 100].]

China industrial activity index, weekly, from Sentinel-5P NO2 data. Grey bands mark weeks with low coverage. This chart is free and updates every week.

## Pricing

The satellite data products we found for commodity markets are sold to funds, mostly by quote and after a sales process. Oblique Weekly is priced for individuals who pay by card.

| | Monthly | Yearly |
|---|---|---|
| Price | 49 € a month | 490 € a year (two months free) |
| Weekly report | yes | yes |
| CSV files and full history | yes | yes |
| Chart pages | yes | yes |
| Cancel | online, any time | online, any time |

[Checkout link pending]

Checkout runs on Stripe. No call, no contract. When you cancel, access runs until the end of the period you paid for. [Prices incl./excl. VAT: to be decided.]

## FAQ

### Why not pull the data myself?

You can. Every source is public and listed above. The work sits in the processing: daily Sentinel-5P files, cloud and snow masking, a weather model, region masks and a weekly run that does not break. If you already run that pipeline, you probably do not need this. If you would rather spend those hours on your own analysis, 49 € a month buys the cleaned series.

### How is this different from PMI?

PMI is a monthly survey of purchasing managers. The NO2 index measures emissions over industrial areas every week. They answer different questions, and many readers will use both. In the Banque de France study, models with daily NO2 nowcast industrial production better than PMI-based benchmarks. That sample was short (December 2018 to 2020) and included the Covid shock.

### What happens when clouds block the data?

Clouds and snow block NO2 readings. Each CSV row carries a coverage value, and the chart shades weeks with low coverage. We do not fill gaps with estimates.

### Do you have a backtest or a track record?

No track record yet. We started publishing in [month 2026]. We do not publish trading backtests. You get the full history as CSV to run your own.

### Are these satellite photos of tanks or ships?

No. The indices come from gas concentrations, heat signals and radar detections measured from orbit. We do not use high-resolution photos and we do not measure tank levels.

### Can I cancel or get a refund?

Cancel online at any time from the Stripe customer portal. Access runs to the end of the paid period. [If the first month is no use to you, email us within 14 days of your first payment and we refund it in full.]

## Read a full issue first

We email you a complete sample issue with its CSV files, so you can check the data before you pay. [Sign-up opens at launch]

## Start with this week's issue

49 € a month or 490 € a year. You get the report, the CSV files and the full history from the first issue.

---

Oblique Data, headquartered in Singapore, with an office in Zug, Switzerland. Contains modified Copernicus Sentinel data [2026]. For information only, not investment advice. [Legal notice](https://obliquedata.com/legal/) · [Privacy](https://obliquedata.com/privacy/) · [Careers](https://obliquedata.com/careers/)
