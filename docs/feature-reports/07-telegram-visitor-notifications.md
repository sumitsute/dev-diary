# Telegram Visitor Notifications

**Branch:** `feature/telegram-visitor-notifications`  
**Status:** Complete

---

## What

Telegram notifications when new visitors are recorded (24h rate-limited per IP).

## Files Changed

| File | Action |
|------|--------|
| `src/lib/telegram/formatters.ts` | Modified |
| `src/lib/telegram/replies.ts` | Modified |
| `src/app/api/visit/route.ts` | Modified |

## Rate Limiting

Only notifies if IP hasn't visited in last 24 hours.

## Manual Tests

1. New visitor - Telegram channel receives notification
2. Same IP within 24h - no notification
