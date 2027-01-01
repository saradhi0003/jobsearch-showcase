# Job Command Center · public showcase

![Job Command Center one-page overview](docs/one-pager.png)

Job Command Center is a personal job-search dashboard. It tracks applications on a Kanban pipeline, rebuilds a scored feed of matching job postings on a schedule, and keeps a strategy view of the market.

This repository is a **public-safe showcase**: a static demo with synthetic postings, fictional companies and fictional applications. It contains **no personal job-search data** and makes no network calls.

## How it works

High-level only.

```mermaid
flowchart LR
  src["Public job boards and career sites"] --> fetch["Scheduled fetch"]
  fetch --> score["Score against a target profile"]
  score --> filter["Filter by role, location and minimum score"]
  filter --> feed["Published feed with NEW flags"]
  feed --> dash["Dashboard: pipeline, live feed, sources"]
```

## What the demo shows

- **Pipeline**: Kanban board from Saved to Offer or Rejected, match %, notes, stats, and a banner when a follow-up is due within 48 hours. Move cards with the arrows.
- **Live feed**: sample postings scored and filtered, sorted by score, with NEW flags and a list of what was filtered out and why
- **Sources**: sample source status, including cached and skipped sources

## Quick start

No install and no keys.

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

Tests (Node 18 or newer):

```bash
npm test
```

## Screenshot

![Job Command Center demo pipeline with fictional applications](docs/screenshot.png)

## What's in this showcase

| Included | Left out or replaced |
|---|---|
| Pipeline board, scored feed and sources view | The real target profile, strategy notes and salary positioning |
| Illustrative keyword scoring and filters | Real postings feed and scheduled workflow |
| Synthetic postings from fictional companies | Any applicant data, tokens, repository settings or personal details |

## Tech stack

**Private app (high level):** one static web page, a Python feed builder, and a scheduled job that refreshes the feed.

**This demo:** plain HTML, CSS and JavaScript, synthetic sample data, Node's built-in test runner.

## License

MIT. See [LICENSE](LICENSE).
