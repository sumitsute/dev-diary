# Plan: "The Body That Lied" — Bloq Article

## Concept

**Primary (Idea 1): "The Body That Lied"**
The focused narrative about discovering that the HTTP request body had a `Content-Length` header prepended to it. The JSON was valid. The transport layer corrupted it. The fix was ugly (`indexOf('{')`) but honest.

**Secondary (Idea 2): "Seven Ways to Fail Silently"**
Woven in as a reflective section that catalogs the distinct failure modes encountered during debugging. Not the main structure, but a structural device that reinforces the primary insight: every failure was invisible by default.

## Target

- **Category**: `Reflections` (it's about debugging methodology, not a specific feature build)
- **Tags**: `debugging`, `architecture`, `reflections`, `devops` (4 tags, 3 shared with existing articles)
- **Length target**: 200-300 lines (shorter than the Knip article, similar to "When Z-Index Lies to You" at 89 lines but more substantial)
- **Date**: `2026-04-16` (today)
- **Slug**: `the-body-that-lied`

## Title Options

1. `The Body That Lied` — clean, literary, hints at the twist
2. `The Request That Arrived Wrong` — more descriptive, less mysterious
3. `What You Send Is Not What They Receive` — principle-stated, a bit dry

Recommendation: **"The Body That Lied"**

## Structure

### Opening (~15 lines)
- Epigraph about trust and verification
- Scene-setting: a GitHub Action that should send a Telegram notification. Five lines of curl. How hard could it be?

### Section 1: The Silent Green Checkmark (~25 lines)
- The first failure: missing secret, no `set -e`, 401 that looked like success
- Brief mention of the "wrong code path" issue (modified vs new file)
- Establishes the pattern: failures were invisible

### Section 2: The Redirect That Lied (~20 lines)
- Domain redirect from `sumitsute.com` to `www.sumitsute.com`
- Returned 200 with literal text "Redirecting..."
- A success code that meant nothing. The first "lying" failure.

### Section 3: The Stream That Could Only Be Read Once (~15 lines)
- Web Streams API: `req.json()` consumed the body, `req.text()` failed
- Brief, technical, sets up the final section

### Section 4: The Body That Lied (THE main section, ~60-80 lines)
- We finally captured the raw request body
- `Content-Length: 188\r\n\r\n{"type": "bloq", ...}`
- The JSON was perfect. Something prepended an HTTP header to it.
- Show the raw body. Show the fix: `indexOf('{')`.
- The philosophical core: you can't trust what you sent, only what arrived

### Section 5: Seven Silent Failures (~40 lines, secondary focus)
- A reflective interlude that catalogs all failure modes as a numbered list
- Each entry is 1-2 sentences: name the failure, name the fix
- Not a tutorial. A taxonomy. The point is the pattern, not the steps.
- Connects back to the primary insight: each failure was invisible until we made it loud

### Closing: Takeaways (~20 lines)
- 3-4 bullet-point takeaways
- The broader principle: design systems that fail loudly
- Forward-looking close

## Frontmatter

```yaml
---
title: "The Body That Lied"
publishedAt: "2026-04-16"
summary: "A GitHub Action that sends a Telegram notification. Five lines of curl. Twenty-eight commits later, I finally saw what the server was actually receiving."
slug: "the-body-that-lied"
tags:
  - debugging
  - architecture
  - reflections
  - devops
authors:
  - Sumit Sute
category: "Reflections"
draft: true
featured: false
---
```

## Files to create

```
src/content/bloqs/2026/04/2026-04-16-the-body-that-lied/index.mdx
```

## Post-article updates

1. Add entry to BLOQ-SKILL.md Evolution Log
2. Add new patterns to "pending verification" if applicable
3. Update tag registry if needed (devops is new)
4. Increment version

## Tone notes

- Keep it shorter and tighter than the Knip article. The Knip article was 310 lines and wandered. This should be 200-300 lines and focused.
- The Knip article was a deep technical dive. This is a debugging war story with a philosophical undercurrent. Different genre, same voice.
- The "seven silent failures" section should feel like a natural reflection, not a forced listicle. It's the author looking back and counting the ways things went wrong.
- Resist the urge to explain curl flags or sed syntax. The audience is developers. Name the tool, show the result, move on.
