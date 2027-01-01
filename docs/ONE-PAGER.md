# Job Command Center · one-page overview

![Job Command Center one-page overview](one-pager.png)

A job-search dashboard with a scored feed · public showcase

This markdown page follows the same overview as [one-pager.html](one-pager.html) and [one-pager.png](one-pager.png). This repository is a **public-safe showcase** with synthetic postings, fictional companies and fictional applications.

## What it is

Job Command Center tracks job applications on a Kanban pipeline and keeps a scored feed of matching postings, refreshed on a schedule, with flags for what is new.

## The idea

Applications, follow-ups and new postings usually live in different places. The product keeps the pipeline in one board and rebuilds a scored feed so matching roles are easier to review. This showcase demonstrates that flow with sample data only.

## How it works

1. **Fetch** — Public job boards and career sites.
2. **Score** — Each posting is scored against a target profile.
3. **Filter** — Role type, location and minimum score.
4. **Show** — Pipeline, live feed and source status.

In this showcase, step 1 uses synthetic sample postings. The page makes no network calls.

## Key features

- Pipeline from Saved to Offer or Rejected
- Follow-up reminders within 48 hours
- Scored feed with NEW flags
- Source status, with cached and skipped sources

## Tech stack

- One static web page
- A Python feed builder
- A scheduled job that refreshes the feed
- This repo: a demo with synthetic postings (plain HTML, CSS and JavaScript)

## Demo

Coming soon. Run the showcase locally:

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## What's live vs next

**Live**

- Pipeline tracking, hourly scored feed, and source health in the private app (high level only)
- This public-safe showcase: pipeline board, scored sample feed, and sample source status

**Next**

- A hosted public demo with fictional companies and applications (coming soon)
- A walkthrough recording of the real app
