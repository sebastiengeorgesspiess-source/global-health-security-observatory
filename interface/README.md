# Global Health · Browser interface

24 December 2026 · [Live application](https://sebastienspiess.ch/health/)

Search and group WHO notices, inspect a country profile, and compare two countries using common reporting years.

A publication is not a count of infections. Several notices can describe the same outbreak. Compare indicators only when their definitions, units and reporting years agree.

## Integration and manual check

This directory holds the project interface. Keep its URL paths when integrating it. It needs a compatible data service or local fixtures. The website's navigation, background jobs, full translation service, provider datasets and hosting configuration are outside this package. The older archived application remains separate.

Serve this directory at the web root with the entry point at `/health/`. The host supplies `/health/api/data` and `/health/api/health`. The `health-ready` event carries `notices` and `countries`. Notices use title, date, summary and source URL. Countries use name, ISO2, ISO3 and indicator values with year, value and an optional timeline.

Try a search with no matches and reset it. Switch from a country profile to the two-country view and check that a missing year does not turn into zero.

The basemap is off by default. To use a permitted public layer, set `window.observatoryTiles.dark` to its tile URL template and `window.observatoryTiles.options` to its Leaflet settings including attribution before the map initializes. Keep private credentials out of browser code. The page uses Leaflet 1.9.4 from unpkg. The template also references Google Fonts.

For German controls append `?read=de`. The small glossary covers static interface labels. Source material and some older sections remain in English.

## Integrity

From this directory on a system with GNU coreutils, run `sha256sum -c SHA256SUMS`. The hashes cover the UTF-8 files in this directory with LF line endings, except the manifest itself. Older manifests refer to their original snapshots. Data providers retain their respective rights.
