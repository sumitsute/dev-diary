# Pagination

**Branch:** `feature/pagination`  
**Status:** Complete

---

## What

Client-side pagination for Bloqs and Blips listing pages.

## Files Changed

| File | Action |
|------|--------|
| `src/lib/pagination.ts` | Created |
| `src/components/ui/Pagination.tsx` | Created |
| `src/app/blip/components/BlipFeed.tsx` | Created |
| `src/app/bloq/components/BloqFeed.tsx` | Modified |
| `src/app/blip/page.tsx` | Modified |

## Configuration

| Page | Items Per Page |
|------|----------------|
| Bloqs | 10 |
| Blips | 20 |

## Manual Tests

1. `/bloq` - pagination if > 10 posts
2. `/blip` - pagination if > 20 blips
3. Filter change - resets to page 1
4. URL `?page=2` - loads correct page
