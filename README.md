# dakagoa.com

The website for DakaGoaAudio's plugins: **https://dakagoa.com/**. It is a static site served by
GitHub Pages from `docs/` on `main`; the domain is set by `docs/CNAME`.

The plugins live in their own repositories. This one holds only the site:

| Plugin | Source |
|---|---|
| GoaSynth | https://github.com/DakaGoa/GoaSynth |
| G-AcidBase | https://github.com/DakaGoa/G-AcidBase |
| Goa-Gen | https://github.com/DakaGoa/G-Goa-Gen |
| G-Growler | https://github.com/DakaGoa/G-Growler |
| G-Analog, G-Hum, G-Sidechain, G-KickHealer, G-Master, G-Aether | https://github.com/DakaGoa/ (one repository each) |

## How the site follows the plugins

* **GoaSynth** — `tools/sync-goasynth.py` reads the latest GitHub release (its `CHANGELOG.md` at the
  tag and its `SHA256SUMS.txt`), then runs `tools/make-changelog.py`, which regenerates the release
  notes on the product page and `docs/version.json`, the update feed the plugin reads. The
  `Sync GoaSynth release` workflow does this every three hours and on demand.
* **G-AcidBase** — `tools/make-gacidbase-feed.py` builds its feed and release notes from
  `tools/gacidbase/` and the plugin's public release (see its workflow).
* Everything generated is checked offline (`--check`), so a hand edit that drifts from its source fails.

## Checks

```bash
cmake -S . -B build -DGOASYNTH_SRC=../GoaSynth   # a checkout of the GoaSynth repository
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
```

* `PublishCheck` — nothing secret or seller-side is under `docs/`; `PublishCheckTest` proves each
  way of leaking is caught.
* `DocsCheck` — the site's claims (no price, no trial, preset count, AI defaults, local storage
  paths) still match the plugin's `Source/`; `DocsCheckTest` proves each kind of drift is caught.
* `ChangelogCheck`, `SiteIndexCheck`, `GAcidBaseFeedCheck`, `PythonTests` — generated files match
  their sources.

After a push, `python tools/check-deployed.py` waits for GitHub Pages and confirms the live site is
byte-identical to `docs/`. `python tools/make-site-index.py` regenerates `sitemap.xml`, `robots.txt`
and the pages' canonical links.

## Licence

AGPLv3, like the plugins; see `LICENSE`.
