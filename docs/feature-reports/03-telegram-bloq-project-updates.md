# Telegram Bloq/Project Updates

**Branch:** `feature/telegram-bloq-project-updates`  
**Status:** Complete

---

## What

Telegram channel notifications for new bloq posts and project updates.

## Files Changed

| File | Action |
|------|--------|
| `src/lib/telegram/formatters.ts` | Modified |
| `src/lib/telegram/replies.ts` | Modified |
| `src/app/api/bloq/publish/route.ts` | Created |
| `src/app/api/project/notify/route.ts` | Created |

## API Endpoints

- `POST /api/bloq/publish` - Notify channel of new bloq
- `POST /api/project/notify` - Notify channel of project update

## Manual Tests

```bash
curl -X POST http://localhost:3000/api/bloq/publish \
  -H "Content-Type: application/json" \
  -H "K: YOUR_API_KEY" \
  -d '{"slug": "post-slug"}'
```
