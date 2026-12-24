# Redesign documentation

Index of the documents for the landing page redesign. Each one is created when its
phase is carried out, never before: if a file is missing, that phase has not happened.

## Documents

| Document                   | Purpose                                                 | Created in           | Branch             |
| -------------------------- | ------------------------------------------------------- | -------------------- | ------------------ |
| `PROJECT_AUDIT.md`         | State of the original site: content, UX, design, code   | Audit                | `feature/redesign` |
| `CREATIVE_BRIEF.md`        | Goals, audience, constraints and evaluation criteria    | Creative brief       | `feature/redesign` |
| `DESIGN_OPUS.md`           | Design specification of the Opus proposal               | Prototyping          | `prototype/opus`   |
| `DESIGN_ASTRA.md`          | Design specification of the Astra proposal              | Prototyping          | `prototype/astra`  |
| `CREATIVE_DECISIONS.md`    | Comparison of both proposals and the approved decisions | Comparison, approval | `feature/redesign` |
| `DESIGN.md`                | Approved, final design specification                    | After approval       | `feature/redesign` |
| `IMPLEMENTATION_PLAN.md`   | Production build plan                                   | Planning             | `feature/redesign` |
| `IMPLEMENTATION_REPORT.md` | What was built, deviations and evidence                 | Implementation       | `feature/redesign` |
| `TECHNICAL_AUDIT.md`       | Performance, accessibility and code quality findings    | Technical audit      | `feature/redesign` |
| `FINAL_REVIEW.md`          | Final creative and functional review                    | Final review         | `feature/redesign` |
| `RELEASE_CHECKLIST.md`     | Checks required before deploying                        | Release              | `feature/redesign` |

## Branches and worktrees (proposed)

`main` stays at the original version (`1500f9a`) until the redesign is approved for
release. Shared documents are committed to `feature/redesign`, and both prototypes
branch from the same commit of it, once the audit and the brief are in.

| Branch             | Worktree                 | Port | Contents                         |
| ------------------ | ------------------------ | ---- | -------------------------------- |
| `main`             | `../andrers-dev`         | 3000 | Original site, untouched         |
| `prototype/opus`   | `../andrers-dev-opus`    | 3001 | Opus proposal                    |
| `prototype/astra`  | `../andrers-dev-astra`   | 3002 | Astra proposal                   |
| `feature/redesign` | `../andrers-dev-redesign` | 3003 | Shared documents, production code |

- Worktrees sit next to the repo, not inside it: `tsconfig.json` includes `**/*.ts`, so
  a nested one would be type checked together with the app.
- Each worktree needs its own `npm ci`, then `npm run dev -- -p <port>`.
- Each agent writes only in its own prototype branch.
- The approved prototype is frozen with a tag, `prototype-approved`. Production code is
  written in `feature/redesign` using it as a reference, not by merging it.
- `design/` and `references/` are ignored by Git, so worktrees do not contain them. Read
  them from the main checkout.

## Evidence

Screenshots and measurements live in `docs/evidence/<phase>/`, outside `src/` and
`public/`, so they are never deployed. They must not contain private information.
