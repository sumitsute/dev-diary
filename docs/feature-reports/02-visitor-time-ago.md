# Visitor Time Ago

**Branch:** `feature/visitor-time-ago`  
**Status:** Complete

---

## What

Displays "time ago" alongside last visitor location in footer (e.g., "Mumbai, IN · 5m ago").

## Files Changed

| File | Action |
|------|--------|
| `src/lib/formatTimeAgo.ts` | Created |
| `src/app/api/visit/route.ts` | Modified |
| `src/hooks/useAnalytics.ts` | Modified |
| `src/components/layout/footer/Footer.tsx` | Modified |

## Note

**Dev mode blocks tracking.** To test:
- Run `npm run build && npm run start`
- Or comment out dev mode check in `useAnalytics.ts`

## Manual Tests

1. Production build - footer shows "City, CC · Xm ago"
2. First visit - shows default location
