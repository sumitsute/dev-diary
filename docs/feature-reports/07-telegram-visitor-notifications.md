# Telegram Visitor Notifications

**Branch:** `feature/telegram-visitor-notifications`  
**Status:** Complete

---

## What

Sends Telegram notifications when new visitors are recorded. Includes 24-hour rate limiting per IP to prevent spam.

---

## Files Changed

| File | Action |
|------|--------|
| `src/lib/telegram/formatters.ts` | Modified |
| `src/lib/telegram/replies.ts` | Modified |
| `src/app/api/visit/route.ts` | Modified |

---

## Code Flow

```
┌─────────────────────────────────────────────────────────────┐
│              User visits site (any page)                    │
│              VisitorAnalytics component fires               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              POST /api/visit                                │
│                                                             │
│   1. Check: Has this IP visited in last 24h?               │
│      SELECT FROM visits WHERE ip = current_ip               │
│      AND created_at > now() - 24 hours                      │
│                                                             │
│   2. Insert current visit                                   │
│                                                             │
│   3. If NEW visitor (no recent visits):                     │
│      → Send Telegram notification                           │
│                                                             │
│   4. Return visitor data                                    │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
┌──────────────────────────┐    ┌──────────────────────────┐
│   New IP (or > 24h)      │    │   Recent IP (< 24h)      │
│                          │    │                          │
│   → Send notification    │    │   → Skip notification    │
│   → Log to channel       │    │   → Silent               │
└──────────────────────────┘    └──────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Telegram Channel                               │
│                                                             │
│   🌍 New visitor from Mumbai, IN                            │
│   via Jio Fiber                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Key Logic

### 1. Rate Limiting Check (src/app/api/visit/route.ts)

```typescript
// Check if IP visited in last 24 hours
const { data: existingVisit } = await supabase
    .from('visits')
    .select('ip')
    .eq('ip', body.ip)
    .gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
    .limit(1);

const isNewVisitor = !existingVisit || existingVisit.length === 0;
```

### 2. Conditional Notification

```typescript
// Only notify for new visitors
if (isNewVisitor && !insertError) {
    const channelId = process.env.TELEGRAM_CHANNEL_ID;
    if (channelId) {
        try {
            const bot = await initBot();
            await bot.api.sendMessage(
                channelId,
                replies.newVisit(body.city, body.country_code, body.org),
                { parse_mode: "HTML" }
            );
        } catch (notifyError) {
            console.error("Failed to send visitor notification:", notifyError);
            // Don't fail the request - just log
        }
    }
}
```

### 3. Message Formatting (src/lib/telegram/replies.ts)

```typescript
newVisit: (city: string, country: string, org?: string) =>
    `🌍 New visitor from ${city}, ${country}${org ? `\nvia ${org}` : ''}`,
```

**Example outputs:**
```
🌍 New visitor from Mumbai, IN
via Jio Fiber

🌍 New visitor from New York, US
via Verizon

🌍 New visitor from Berlin, DE
```

---

## Rate Limiting Strategy

| Scenario | Action |
|----------|--------|
| First visit from IP | Send notification |
| Same IP within 24h | Skip (silent) |
| Same IP after 24h | Send notification |
| Missing location data | Still notify (with available data) |

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `TELEGRAM_BOT_TOKEN` | Yes | Bot token |
| `TELEGRAM_CHANNEL_ID` | Yes | Target channel for notifications |

---

## Why Notifications May Not Send

| Reason | Solution |
|--------|----------|
| Same IP within 24h | Wait 24h or use different IP/VPN |
| Channel ID not configured | Set `TELEGRAM_CHANNEL_ID` |
| Bot not in channel | Add bot to channel as admin |
| Missing location data | Check if IP geolocation works |
| API error | Check server console logs |

---

## Manual Tests

1. **First visit notification:**
   - Clear visits for your IP (or use VPN)
   - Visit site
   - Check Telegram channel for notification

2. **Rate limiting test:**
   - Trigger a visit (should notify)
   - Visit again within 24h (should NOT notify)
   - Check server console - no notification sent

3. **Different IP test:**
   - Use VPN or different network
   - Visit site
   - Should trigger new notification

4. **Error handling test:**
   - Set invalid `TELEGRAM_CHANNEL_ID`
   - Visit site
   - Visit should still succeed (notification fails silently)
   - Check console for error log

5. **Database verification:**
   ```sql
   -- Check recent visits
   SELECT ip, city, country, created_at 
   FROM visits 
   ORDER BY created_at DESC 
   LIMIT 10;
   ```
