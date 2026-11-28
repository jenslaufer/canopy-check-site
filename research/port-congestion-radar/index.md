<!-- Markdown copy of https://obliquedata.com/research/port-congestion-radar/ for LLMs. Keep in sync with the HTML page. -->

Research note · Status: method published, results in preparation

# Ships at anchor: port congestion from radar

**Area:** Economy and markets · Security

**Question:** Can weekly radar passes show when ships start to queue at a major port, before freight rates and official port statistics react?

**Why it matters:** Queues at anchorages tie up ships and push up freight costs. Port statistics arrive late, and ship tracking (AIS) misses vessels that switch their transponder off.

**Data:** Sentinel-1 C-band radar (ESA/Copernicus), passes every few days per port, works through cloud and at night.

**Method:**

1. Detect vessels in each radar scene with a constant-false-alarm-rate detector.
2. Count vessels inside fixed anchorage polygons; drop detections under about 25 m.
3. Build a weekly count with the number of passes per week.
4. Compare with published port statistics and, where public, AIS-based counts.

**Limits:** A few passes per week give a coarse count. Small vessels are missed. Near-shore clutter (platforms, buoys) needs masking.

**Status:** Method published, results in preparation.

---

Oblique Data, headquartered in Singapore, with an office in Zug, Switzerland. Contains modified Copernicus Sentinel data [2026]. For information only, not investment advice. [Legal notice](https://obliquedata.com/legal/) · [Privacy](https://obliquedata.com/privacy/) · [Careers](https://obliquedata.com/careers/)
