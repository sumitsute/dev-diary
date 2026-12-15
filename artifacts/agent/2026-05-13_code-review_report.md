# Code Review: docs/SITEMAP_RSS_PRD.md

**Date:** 2026-05-13
**Reviewer:** agent (code-review-and-quality skill)
**File:** docs/SITEMAP_RSS_PRD.md (206 lines, new/untracked)

## Summary

| Severity | Count |
|----------|-------|
| Critical | 2 |
| Required | 4 |
| Nit | 3 |
| Verified | 5 |

## Critical Findings

1. **Sitemap has no error handling on Supabase fetches.** The PRD correctly flags this but undersells the blast radius. Feed.xml already has try/catch in the same codebase — the fix pattern exists. 10-minute fix.
2. **RSS byte URL format is inconsistent with sitemap.** `formatters.ts:38` uses `/byte?byte={serial}` (query param) while `sitemap/route.ts:83` uses `/byte/{serial}` (path segment). This is a live inconsistency, not just a documentation note.

## Required Findings

3. **`layout.tsx` missing from Source References.** Listed in Confirmation section but not in the bottom reference list.
4. **Stylesheet injection is inconsistent.** Sitemap uses template literal, RSS uses fragile string-replace. PRD doesn't note the asymmetry.
5. **Blips/projects exclusion from RSS — intent unclear.** PRD lists as a gap but doesn't say whether it's editorial choice or oversight.
6. **Error handling asymmetry not cross-referenced.** PRD describes RSS error handling but doesn't contrast with sitemap's lack of it in the Implementation Details section.

## Nits

7. Resume-Spec section blurs PRD purpose — consider extracting
8. Duplicated XML escaping noted, but stylesheet injection duplication is same class of problem — extend scope
9. "Cache and revalidate" — clarify ISR vs. cache-control distinction for non-Next.js readers

## Verified Accurate

- Source file inventory (8/8 confirmed; 1 omission flagged)
- Content source enumeration
- Functional requirements against implementation
- Suggested Next Iteration scope
- Known Gaps self-assessment (honest, 1 addition flagged)

## Human Decision Required

Open `artifacts/human/2026-05-13_annotated-review.html` in your browser. For each finding, choose: fix now, defer, clarify, or keep as-is. Use the "Export decisions" button to produce a JSON file, or "Copy for agent" to paste back into this conversation.
