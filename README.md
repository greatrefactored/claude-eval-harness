# claude-eval-harness

TypeScript harness using `@anthropic-ai/sdk` to grade coding-agent diffs.

It pairs test results with a tool-use rubric check (`submit_rubric_verdict`).
The check flags scope creep, merge issues, and shortcuts.
It does not override failed tests.

A sample patch (`src/fixtures/known-bad-diff.patch`) hardcodes a discount case.
The demo logs token counts and latency with the verdict.

## Setup

```bash
npm install
cp .env.example .env
