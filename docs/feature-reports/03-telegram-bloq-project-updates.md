# Telegram Bloq/Project Updates

**Branch:** `feature/telegram-bloq-project-updates`  
**Status:** Complete

---

## What

Sends Telegram channel notifications when bloq posts are published or projects are updated.

---

## Files Changed

| File | Action |
|------|--------|
| `src/lib/telegram/formatters.ts` | Modified |
| `src/lib/telegram/replies.ts` | Modified |
| `src/app/api/bloq/publish/route.ts` | Created |
| `src/app/api/project/notify/route.ts` | Created |

---

## Code Flow

```
┌─────────────────────────────────────────────────────────────┐
│           Manual Trigger / CI/CD / Admin                    │
│                                                             │
│   curl -X POST /api/bloq/publish                            │
│   -H "K: API_KEY" -d '{"slug":"post-slug"}'                 │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              POST /api/bloq/publish                         │
│                                                             │
│   1. Validate API key (header: K or X-Key)                  │
│   2. Parse slug from body                                   │
│   3. Fetch bloq post via getBloqPostBySlug(slug)           │
│   4. Format message using replies.channelBloq()            │
│   5. Send to Telegram channel                               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Telegram Channel                               │
│                                                             │
│   📝: <link>Title</link>                                    │
│   Summary snippet...                                        │
└─────────────────────────────────────────────────────────────┘
```

---

## Key Logic

### 1. API Authentication (src/app/api/bloq/publish/route.ts)

```typescript
export async function POST(req: Request) {
    // Auth via header
    const authHeader = req.headers.get("K") || req.headers.get("X-Key");
    
    if (!validateApiKey(authHeader)) {
        return unauthorizedResponse();  // 401
    }

    // Parse slug from JSON or form-data
    let slug: string | undefined;
    const contentType = req.headers.get("content-type") || "";
    
    if (contentType.includes("application/json")) {
        const body = await req.json();
        slug = body?.slug;
    } else {
        const text = await req.text();
        const params = new URLSearchParams(text);
        slug = params.get("slug") || undefined;
    }

    if (!slug) {
        return jsonError("Slug is required", 400);
    }
    // ... continue
}
```

### 2. Message Formatting (src/lib/telegram/replies.ts)

```typescript
// Bloq notification
channelBloq: (slug: string, title: string, summary: string) =>
    `📝: <a href="https://www.sumitsute.com/bloq/${slug}">${title}</a>\n${summary.slice(0, 100)}...`,

// Project notification
channelProject: (slug: string, title: string, description: string) =>
    `🚀: <a href="https://www.sumitsute.com/work/${slug}">${title}</a>\n${description.slice(0, 100)}...`,
```

### 3. Telegram API Call

```typescript
const channelId = process.env.TELEGRAM_CHANNEL_ID;
if (!channelId) {
    return jsonError("Telegram channel not configured", 500);
}

const bot = await initBot();
await bot.api.sendMessage(
    channelId,
    replies.channelBloq(post.url, post.title, post.summary),
    { parse_mode: "HTML" }  // Enables <a> links
);
```

---

## API Endpoints

### POST /api/bloq/publish

**Request:**
```bash
curl -X POST http://localhost:3000/api/bloq/publish \
  -H "Content-Type: application/json" \
  -H "K: YOUR_BLIP_SECRET_KEY" \
  -d '{"slug": "hello-world"}'
```

**Response (Success):**
```json
{
  "success": true,
  "post": {
    "slug": "hello-world",
    "title": "Hello World"
  }
}
```

**Response (Error):**
```json
{ "error": "Unauthorized" }           // 401
{ "error": "Slug is required" }       // 400
{ "error": "Bloq post not found" }    // 404
```

### POST /api/project/notify

**Request:**
```bash
curl -X POST http://localhost:3000/api/project/notify \
  -H "Content-Type: application/json" \
  -H "K: YOUR_BLIP_SECRET_KEY" \
  -d '{"slug": "art"}'
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `BLIP_SECRET_KEY` | Yes | API key for authentication |
| `TELEGRAM_BOT_TOKEN` | Yes | Bot token |
| `TELEGRAM_CHANNEL_ID` | Yes | Target channel ID |

---

## Why Notifications May Fail

| Reason | Solution |
|--------|----------|
| Missing/invalid API key | Check `BLIP_SECRET_KEY` env var |
| Channel ID not configured | Set `TELEGRAM_CHANNEL_ID` |
| Bot not in channel | Add bot to channel as admin |
| Invalid slug | Verify slug exists in bloq/project data |
| Network error | Check console for error logs |

---

## Manual Tests

1. **Test bloq notification:**
   ```bash
   curl -X POST http://localhost:3000/api/bloq/publish \
     -H "Content-Type: application/json" \
     -H "K: $BLIP_SECRET_KEY" \
     -d '{"slug": "existing-post-slug"}'
   ```
   → Check Telegram channel for message

2. **Test project notification:**
   ```bash
   curl -X POST http://localhost:3000/api/project/notify \
     -H "Content-Type: application/json" \
     -H "K: $BLIP_SECRET_KEY" \
     -d '{"slug": "art"}'
   ```

3. **Test auth failure:**
   ```bash
   curl -X POST http://localhost:3000/api/bloq/publish \
     -H "Content-Type: application/json" \
     -d '{"slug": "test"}'
   ```
   → Should return 401 Unauthorized

4. **Test invalid slug:**
   ```bash
   curl -X POST http://localhost:3000/api/bloq/publish \
     -H "K: $BLIP_SECRET_KEY" \
     -d '{"slug": "non-existent"}'
   ```
   → Should return 404
