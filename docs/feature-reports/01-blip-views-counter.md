# Blip Views Counter

**Branch:** `feature/blip-views-counter`  
**Status:** Complete

---

## What

View counting for Blips - displays view count with eye icon, increments on page visit.

## Files Changed

| File | Action |
|------|--------|
| `src/app/api/blip/views/[serial]/route.ts` | Created |
| `src/app/blip/components/ViewCounter.tsx` | Created |
| `src/app/blip/components/TrackView.tsx` | Created |
| `src/app/blip/[serial]/page.tsx` | Modified |
| `src/app/blip/components/BlipCardContent.tsx` | Modified |

## Manual Tests

1. Navigate to `/blip` - ViewCounter shows in each card footer
2. Open a blip detail page - view count increments
3. Refresh - count persists
