# Contributing

Thanks for looking at the Job Command Center public showcase.

## What this repository is

A static demo of a private job-search dashboard. It uses synthetic postings, fictional companies and fictional applications. Keep it that way.

## Before you open a pull request

1. Keep personal job-search data, real employer details, tokens and private app code out of the change.
2. Keep companies, applications and notes fictional. Feed links should stay on `example.com`.
3. Run the tests:

```bash
npm test
```

4. If you change the demo UI, serve it locally and check the Pipeline, Live feed and Sources tabs:

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## Pull requests

- Describe what changed and why.
- Note any user-facing demo behavior that changed.
- Confirm `npm test` passes.

## Issues

Use the bug report or feature request templates. Do not paste real applications or recruiter mail into an issue.

## Code of conduct

Be respectful. This showcase is a portfolio demo, not a place to share private job-search records.
