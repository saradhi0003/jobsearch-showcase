# Job Command Center

Track job applications on a Kanban pipeline and review a scored feed of matching postings, shown here as a public-safe showcase with synthetic data.

[![CI](https://img.shields.io/github/actions/workflow/status/saradhi0003/jobsearch-showcase/ci.yml?branch=main&label=CI)](https://github.com/saradhi0003/jobsearch-showcase/actions)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/demo-coming%20soon-lightgrey)](#live-demo)

![Job Command Center one-page overview](docs/one-pager.png)

This repository is a **public-safe showcase**: a static demo with synthetic postings, fictional companies and fictional applications. It contains **no personal job-search data** and makes no network calls.

## Live demo

Coming soon.

## Walkthrough

[![Walkthrough poster](docs/demo/walkthrough-poster.png)](https://github.com/saradhi0003/jobsearch-showcase/blob/main/docs/demo/walkthrough.mp4)

Recorded from the public demo (synthetic data). It shows the application pipeline from saved to offer or rejected, sample postings scored against a sample profile, and sample sources.

Until a hosted demo is published, run the showcase locally with the [Quickstart](#quickstart).

## The idea / problem

A job search splits across saved roles, applications, recruiter screens, interviews, follow-ups, and a stream of new postings. Job Command Center keeps those applications on one pipeline and rebuilds a scored feed of matching jobs so new postings are easier to spot.

The private app does that work on a schedule. This repository shows the same dashboard shape with sample data only.

## Architecture

High-level only. This first diagram describes the private app. The showcase files are listed below.

```mermaid
flowchart LR
  src["Public job boards and career sites"] --> fetch["Scheduled fetch"]
  fetch --> score["Score against a target profile"]
  score --> filter["Filter by role, location and minimum score"]
  filter --> feed["Published feed with NEW flags"]
  feed --> dash["Dashboard: pipeline, live feed, sources"]
```

This showcase replaces the scheduled fetch with files in the repo:

```mermaid
flowchart LR
  html["index.html"] --> data["data/sample-data.js"]
  html --> engine["js/engine.js"]
  html --> app["js/app.js"]
  data --> engine
  engine --> app
  app --> pipeline["Pipeline tab"]
  app --> livefeed["Live feed tab"]
  app --> sources["Sources tab"]
  tests["tests/engine.test.js"] --> engine
```

`js/engine.js` scores each sample posting from keyword groups, applies role, location and minimum-score filters, and computes pipeline stats. `js/app.js` renders the three tabs. Card moves stay in the current browser tab.

## Features

What this demo shows:

- **Pipeline**: Kanban board from Saved to Offer or Rejected, match %, notes, stats, and a banner when a follow-up is due within 48 hours. Move cards with the arrows.
- **Live feed**: sample postings scored and filtered, sorted by score, with NEW flags and a list of what was filtered out and why. Rebuild the feed from the sample postings.
- **Sources**: sample source status, including cached and skipped sources.

| Included | Left out or replaced |
|---|---|
| Pipeline board, scored feed and sources view | The real target profile, strategy notes and salary positioning |
| Illustrative keyword scoring and filters | Real postings feed and scheduled workflow |
| Synthetic postings from fictional companies | Any applicant data, tokens, repository settings or personal details |

## Quickstart

No install and no keys.

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

The same server is available as `npm start`.

Tests (Node 18 or newer):

```bash
npm test
```

## Screenshot

![Job Command Center demo pipeline with fictional applications](docs/screenshot.png)

## Tech stack

**Private app (high level):** one static web page, a Python feed builder, and a scheduled job that refreshes the feed.

**This demo:** plain HTML, CSS and JavaScript, synthetic sample data, Node's built-in test runner.

## Testing

`npm test` runs Node's built-in test runner (`node --test`) against `tests/engine.test.js`. The suite checks that:

- sample feed links stay on `example.com` and the profile is labeled as a sample
- scoring rewards matching keyword groups and remote roles
- the feed drops excluded titles, locations outside the target set, non-matching roles, and scores below the minimum
- kept jobs are sorted by score and NEW flags apply only to postings from the last day
- pipeline stats and the 48-hour follow-up rule match the sample cards

GitHub Actions runs the same `npm test` command on push and pull request.

## Security & privacy

This showcase uses **sample/synthetic data only**. Companies, applications, salaries and notes are fictional. Feed links point at `example.com`. The page states that nothing leaves the browser, and the demo makes no network calls.

Do not paste real applications, recruiter mail, tokens, or personal job-search data into issues or pull requests. See [SECURITY.md](SECURITY.md).

## Roadmap

- Publish a hosted demo of this showcase (coming soon)
- Add a walkthrough recording of the real app
- Keep this repository public-safe: synthetic data, no private feed builder, no personal job-search records

## One-pager

- [Markdown one-pager](docs/ONE-PAGER.md)
- [Printable one-pager](docs/one-pager.html)
- [One-pager image](docs/one-pager.png)

## License

MIT. See [LICENSE](LICENSE).
