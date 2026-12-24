# Global Pathogen & Health Security Observatory 3.3.0

## Browser interface · 24 December 2026

Search and group WHO notices, inspect a country profile, and compare two countries using common reporting years.

See the [interface code and integration notes](interface/README.md) or [open the website](https://sebastienspiess.ch/health/). This source update is separate from the dated research releases below. It does not include a dataset or change the archived methodology.

## How should a surveillance count be read?

A notice counts a publication. To interpret it, check the reporting source and the limit attached to its evidence class. On a narrow screen, each row now keeps its class, description and interpretation together.

[Open the related dashboard or methods page](https://sebastienspiess.ch/health/methods/)

### Local check · 18 December 2026

From the repository root, use Flask and requests to check the four classification rows, mobile labels and the difference between a zero median and no observations.

~~~sh
python test_methods.py
~~~

### Background map

The source copy starts without a background tile layer. To enable one, configure **window.observatoryTiles.dark** with an authorised dark tile URL template before the map script runs. Keep provider credentials on the server and check the required attribution when changing providers.

Earlier release manifests and citations refer to their dated snapshots. The local check covers the source in this branch.

## 10 September 2026 · 3.3.0

See [the dated release notes](RELEASE-20260910.md) for the reviewed changes and verification. Zenodo archival updates are pending; existing DOI links identify their older archived versions, not this source update.

An open-evidence health-security dashboard by Sebastien Spiess.

Live application: https://sebastienspiess.ch/health/

Archived release: https://doi.org/10.5281/zenodo.22176516

The release separates observed country indicators, surveillance notices, health-system capacity and methodological limitations. It does not diagnose individuals, predict outbreaks or combine indicators into an opaque risk score. Missing data are retained as missing.

This checkout contains application code and templates. The historical archive manifest also lists data files that are absent from this checkout.
