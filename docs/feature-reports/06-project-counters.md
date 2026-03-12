# Project Counters

**Branch:** `feature/project-counters`  
**Status:** Complete

---

## What

ClapsCounter and ViewsCounter for project pages.

## Files Changed

| File | Action |
|------|--------|
| `src/app/api/project/views/[slug]/route.ts` | Created |
| `src/app/work/components/ViewCounter.tsx` | Created |
| `src/app/work/components/TrackProjectView.tsx` | Created |
| `src/app/work/[slug]/page.tsx` | Modified |
| `src/app/work/components/ProjectPage.tsx` | Modified |
| `src/components/shared/ClapsCounter.tsx` | Modified |

## Manual Tests

1. Navigate to `/work/[slug]`
2. ViewCounter + ClapsCounter visible
3. Click clap - count increments (max 50)
