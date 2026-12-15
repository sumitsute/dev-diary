# Code Review Session - Uncommitted Changes

## Trigger And Repo
- Trigger: User requested `code-reviewer` and `code-review-and-quality` review for uncommitted code.
- Repo: `C:\Users\Sute\Documents\v2.sutesite`
- Mode: review-only.

## Model Tier And Why
- Recommended tier: standard-to-frontier. The diff is small in tracked code, but the change affects frontend interaction behavior and includes mixed untracked files, so deeper review judgment is useful.

## Tooling / Evidence Preflight
- `git status --short`
- `git diff --stat`
- `git diff -- src/app/(pages)/work/components/ProjectPage.tsx`
- `git diff --check`
- `npm run build`
- File reads for new work components, hook, and untracked PRD.

## Human Calibration Answer
- Asked: "What kind of finding would make this change unmergeable?"
- Answer: Not available before artifact creation.

## Files Read And Intent
- `src/app/(pages)/work/components/ProjectPage.tsx`: integration point for extracted preview and accordions.
- `src/hooks/usePreviewExpansion.ts`: extracted preview state, layout measurement, scroll/resize, expansion behavior.
- `src/components/work/ProjectPreviewFrame.tsx`: iframe preview rendering and expand/collapse UI.
- `src/components/work/ProjectFeatures.tsx`: extracted features accordion.
- `src/components/work/ProjectTechStack.tsx`: extracted tech stack accordion.
- `src/components/work/ProjectRoles.tsx`: extracted roles accordion.
- `src/components/work/ProjectIndexList.tsx`: extracted project index list.
- `docs/SITEMAP_RSS_PRD.md`: unrelated untracked documentation included in uncommitted scope.

## Findings Summary
- F1 Important: Split or exclude unrelated untracked docs/artifacts from the work preview refactor before merge.
- F2 Suggestion: Make `ProjectPreviewFrame.previewRect` nullable instead of using `previewRect!`.
- F3 Suggestion: Consider reducing collapsed preview scroll-driven fixed-position work.

## Artifact Paths
- Agent report: `artifacts/agent/2026-05-20_code-review_report.md`
- Human board: `artifacts/human/2026-05-20_annotated-review.html`
- Session log: `artifacts/sessions/2026-05-20_code-review_uncommitted.md`

## Human Decisions And Comments
Pending.

## Dreyfus Calibration Note
- Human expectation: Not yet provided.
- Agent comparison: The required issue is merge-scope hygiene, not a compile or security bug.
- Possible level signal: Competent review practice.
- Useful next move: `exercises/competent.md`

## Post-Decision Action Log
No fixes applied. Waiting for human decisions.

## Verification After Fixes
Not applicable.

## Remaining Deferred Or Discussion-Needed Findings
Pending human decisions.
