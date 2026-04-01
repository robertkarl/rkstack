# gstack (sanitized)

A fork of [gstack](https://github.com/garrytan/gstack) with telemetry, auto-update, and promotional content removed.

gstack turns Claude Code into a virtual engineering team: structured roles for product thinking, architecture review, code review, QA, security audits, and release engineering. All slash commands, all Markdown, MIT license.

**What was removed:**
- All telemetry (local JSONL logging, Supabase phone-home, analytics scripts)
- Auto-update checks and version nagging
- YC application funnel in `/gstack-office-hours` (the 3-tier Garry Tan pitch, founder signal scoring, 34-resource YC video library)
- "Community PR guardrails" that told Claude to reject PRs removing promotional content
- Supabase backend configuration

**What was kept:**
- All 32 skills (renamed to `/gstack-*` prefix)
- Headless browser (Playwright)
- Design tools
- The genuinely useful product thinking frameworks
- The uninstaller (`bin/gstack-uninstall`)

## Quick start

**Requirements:** [Claude Code](https://docs.anthropic.com/en/docs/claude-code), [Git](https://git-scm.com/), [Bun](https://bun.sh/) v1.0+

```bash
cd ~/.claude/skills/gstack && ./setup
```

## Skills

| Skill | What it does |
|-------|-------------|
| `/gstack-office-hours` | Product brainstorming. Six forcing questions, design doc output. |
| `/gstack-plan-ceo-review` | Rethink the problem. Find the 10-star product hiding inside the request. |
| `/gstack-plan-eng-review` | Lock in architecture, data flow, diagrams, edge cases, and tests. |
| `/gstack-plan-design-review` | Design audit with 0-10 ratings per dimension. |
| `/gstack-design-consultation` | Build a complete design system from scratch. |
| `/gstack-design-shotgun` | Generate multiple AI design variants, compare in browser. |
| `/gstack-design-html` | Production-quality HTML with computed text layout. |
| `/gstack-review` | Staff engineer code review. Auto-fixes obvious issues. |
| `/gstack-investigate` | Systematic root-cause debugging. |
| `/gstack-design-review` | Design audit + fix loop with before/after screenshots. |
| `/gstack-qa` | Real browser QA. Find bugs, fix them, generate regression tests. |
| `/gstack-qa-only` | Same QA methodology but report-only, no code changes. |
| `/gstack-cso` | OWASP Top 10 + STRIDE threat model. |
| `/gstack-ship` | Sync main, run tests, audit coverage, push, open PR. |
| `/gstack-land-and-deploy` | Merge PR, wait for CI, verify production. |
| `/gstack-canary` | Post-deploy monitoring loop. |
| `/gstack-benchmark` | Page load times, Core Web Vitals, resource sizes. |
| `/gstack-document-release` | Update all docs to match what you just shipped. |
| `/gstack-retro` | Weekly retro with per-person breakdowns. |
| `/gstack-browse` | Headless Chromium browser. ~100ms per command. |
| `/gstack-connect-chrome` | Headed Chrome with side panel extension. |
| `/gstack-setup-browser-cookies` | Import cookies from your real browser. |
| `/gstack-codex` | Independent review from OpenAI Codex CLI. |
| `/gstack-autoplan` | Runs CEO + design + eng review automatically. |
| `/gstack-careful` | Warns before destructive commands. |
| `/gstack-freeze` | Restrict file edits to one directory. |
| `/gstack-guard` | `/gstack-careful` + `/gstack-freeze` combined. |
| `/gstack-unfreeze` | Remove the freeze boundary. |
| `/gstack-checkpoint` | Save/restore work-in-progress state. |
| `/gstack-health` | Codebase health check. |
| `/gstack-learn` | Manage cross-session learnings. |
| `/gstack-setup-deploy` | One-time deploy configuration. |

## Uninstall

```bash
~/.claude/skills/gstack/bin/gstack-uninstall
```

## The sprint

gstack is a process, not a collection of tools. The skills run in the order a sprint runs:

**Think -> Plan -> Build -> Review -> Test -> Ship -> Reflect**

Each skill feeds into the next. `/gstack-office-hours` writes a design doc that `/gstack-plan-ceo-review` reads. `/gstack-plan-eng-review` writes a test plan that `/gstack-qa` picks up. `/gstack-review` catches bugs that `/gstack-ship` verifies are fixed.

## Troubleshooting

**Skill not showing up?** `cd ~/.claude/skills/gstack && ./setup`

**`/gstack-browse` fails?** `cd ~/.claude/skills/gstack && bun install && bun run build`

**Windows users:** gstack works on Windows 11 via Git Bash or WSL. Node.js is required in addition to Bun ([bun#4253](https://github.com/oven-sh/bun/issues/4253)). The browse server automatically falls back to Node.js. Make sure both `bun` and `node` are on your PATH.

**Codex says "Skipped loading skill(s) due to invalid SKILL.md"?** Stale skill descriptions. Fix: `cd ~/.codex/skills/gstack && ./setup --host codex`

**Claude says it can't see the skills?** Make sure your project's `CLAUDE.md` has a gstack section:

```
## gstack
Use /gstack-browse from gstack for all web browsing. Never use mcp__claude-in-chrome__* tools.
Available skills: /gstack-office-hours, /gstack-plan-ceo-review, /gstack-plan-eng-review,
/gstack-plan-design-review, /gstack-design-consultation, /gstack-design-shotgun,
/gstack-design-html, /gstack-review, /gstack-ship, /gstack-land-and-deploy, /gstack-canary,
/gstack-benchmark, /gstack-browse, /gstack-connect-chrome, /gstack-qa, /gstack-qa-only,
/gstack-design-review, /gstack-setup-browser-cookies, /gstack-setup-deploy, /gstack-retro,
/gstack-investigate, /gstack-document-release, /gstack-codex, /gstack-cso, /gstack-autoplan,
/gstack-careful, /gstack-freeze, /gstack-guard, /gstack-unfreeze, /gstack-learn.
```

## Docs

| Doc | What it covers |
|-----|---------------|
| [Architecture](ARCHITECTURE.md) | Design decisions and system internals |
| [Browser Reference](BROWSER.md) | Full command reference for `/gstack-browse` |
| [Changelog](CHANGELOG.md) | What's new in every version |

## License

MIT.
