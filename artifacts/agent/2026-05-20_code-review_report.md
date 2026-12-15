# Code Review Report

## Verdict
approve-with-required-fixes

## Human Calibration
- Human expected blocker: Not answered before artifact creation.
- Agent comparison: The only required finding is merge-scope hygiene: unrelated untracked artifacts/docs are mixed with the work preview refactor. The implementation itself built successfully and has no critical correctness/security finding from static review.

## Findings
| ID | Severity | Axis | Location | Summary | Evidence strength | Recommended decision |
|---|---|---|---|---|---|---|
| F1 | Important | Architecture / Change Scope | `docs/SITEMAP_RSS_PRD.md`, `artifacts/*`, work preview files | The uncommitted set mixes a work-page preview refactor with unrelated sitemap/RSS PRD docs and prior review artifacts. Split or exclude unrelated files before merging this change. | High | fix-now |
| F2 | Suggestion | Readability / Type Safety | `src/app/(pages)/work/components/ProjectPage.tsx:68`, `src/components/work/ProjectPreviewFrame.tsx:15` | `previewRect!` bypasses the hook's nullable return type even though the frame already guards null at render time. Accept `PreviewRect | null` in the component prop and remove the assertion. | High | defer |
| F3 | Suggestion | Performance / UI Robustness | `src/hooks/usePreviewExpansion.ts:141`, `src/components/work/ProjectPreviewFrame.tsx:61` | The collapsed preview remains `position: fixed` and follows the placeholder through scroll-driven React state updates. This enables animation but adds scroll work and can visually drift if updates lag. Consider using fixed positioning only during expansion/collapse or coalescing scroll updates with `requestAnimationFrame`. | Medium | defer |

## Human Decisions And Comments
| ID | Decision | Human comment |
|---|---|---|
| F1 |  |  |
| F2 |  |  |
| F3 |  |  |

## Evidence Gaps
| Gap | Impact | How to resolve |
|---|---|---|
| Browser runtime verification did not complete. | The preview interaction was reviewed statically and by build only; animation/scroll behavior was not confirmed in a browser. | Start the local dev server successfully and verify `/work/art` expand/collapse, scroll alignment, Escape close, and mobile layout. |
| Human calibration answer was not available before final artifact creation. | Dreyfus comparison is limited. | Add the expected blocker answer in the session continuation. |

## Assumptions, Scope, and Ownership
| Type | Item | Review impact |
|---|---|---|
| Scope | Reviewed all uncommitted files reported by `git status --short`. | Unrelated untracked files are treated as part of the current merge candidate. |
| Project guidance | AGENTS.md says not to add tests. | No tests were added; verification used `npm run build` and static review. |
| Existing warning | Build reports `_event` unused in `src/lib/content-publish/homepage-effect.ts`. | Warning is outside this diff and not counted against this change. |

## Dreyfus Learning Note
- Human expectation: Not yet provided.
- Agent comparison: The review distinguishes code correctness from merge hygiene; a change can build and still need splitting before merge.
- Observed review behavior: The strongest issue is not inside a function body but in the shape of the change set.
- Possible level signal: Competent review practice, because it maps scope to merge risk.
- Useful next move: `exercises/competent.md`
