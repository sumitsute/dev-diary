# Sitemap and RSS XML PRD

## Confirmation

Yes. This codebase currently generates XML for both sitemap discovery and RSS syndication.

- Sitemap route: `src/app/sitemap.xml/route.ts`
- RSS route: `src/app/feed.xml/route.ts`
- Sitemap stylesheet: `public/sitemap.xsl`
- RSS stylesheet: `public/feed.xsl`
- RSS generator utilities: `src/lib/feed/*`
- RSS `<link rel="alternate">` metadata: `src/app/layout.tsx`

Both endpoints return XML responses with `Content-Type: application/xml` and include XSLT stylesheet processing instructions so browsers render a human-friendly HTML view while crawlers and feed readers still consume the raw XML.

## Current Product Shape

### Problem

The site needs machine-readable discovery and distribution surfaces that expose content inventory, freshness, and recent updates without requiring crawlers or subscribers to infer the site structure from HTML navigation alone.

### Users

- Search engines and crawlers consuming `/sitemap.xml`
- RSS readers and aggregators consuming `/feed.xml`
- Human operators debugging or inspecting XML directly in a browser
- Future agent pipelines or metadata tooling that need structured site outputs

### Goals

- Expose a canonical, machine-readable sitemap for all important public URLs
- Expose a canonical RSS feed for recent content updates
- Keep both artifacts generated from the same content sources as the site itself
- Make XML inspectable by humans without compromising protocol compatibility
- Revalidate often enough for freshness without adding unnecessary runtime cost

### Non-Goals

- Full-text article syndication in RSS
- Multiple feed variants (`/rss.xml`, `/feed`, category feeds, author feeds)
- Real-time regeneration on every publish
- Admin tooling for sitemap/feed editing

## Functional Requirements

### Sitemap

- Serve XML from `/sitemap.xml`
- Include static pages, bloqs, projects, bytes, and blips
- Include `loc`, `lastmod`, `changefreq`, and `priority` for each entry
- Build canonical absolute URLs
- Escape XML-sensitive characters
- Attach `<?xml-stylesheet ... /sitemap.xsl?>` for browser rendering
- Cache and revalidate every 6 hours

### RSS Feed

- Serve XML from `/feed.xml`
- Merge bloqs and bytes into one reverse-chronological feed
- Emit RSS 2.0 with Atom self-link
- Include title, link, description, pubDate, guid, and optional category per item
- Limit output to the most recent 50 items
- Attach `<?xml-stylesheet ... /feed.xsl?>` for browser rendering
- Cache and revalidate every 6 hours

### Metadata and Discoverability

- Advertise RSS in root metadata with alternate type `application/rss+xml`
- Keep endpoint URLs canonical and singular
- Ensure XML is consumable without JavaScript

## Current Data Sources

### Sitemap sources

- Static route metadata config
- MDX bloq posts from the filesystem
- Project data from static project definitions
- Bytes from Supabase
- Blips from Supabase

### RSS sources

- MDX bloq posts from the filesystem
- Bytes from the byte service layer

## Implementation Details

### Sitemap pipeline

`src/app/sitemap.xml/route.ts`:

- builds static entries from metadata config
- derives bloq entries from `getBloqPosts()`
- derives project entries from the project list
- fetches bytes and blips from Supabase
- normalizes entries into a local `SitemapEntry` shape
- serializes entries into XML manually
- returns XML with cache headers

Supporting utilities used by the route:

- `buildCanonicalUrl()` for absolute URLs
- `getBloqPosts()` for MDX-backed articles
- `getSupabaseServerClient()` for dynamic content lookup
- metadata constants for site-level timestamps and paths

### RSS pipeline

`src/app/feed.xml/route.ts`:

- calls `generateFeed()`
- injects the `feed.xsl` stylesheet declaration
- returns XML with cache headers
- returns JSON error payload on failure

`src/lib/feed/generator.ts`:

- loads bloqs from `getBloqPosts()`
- loads bytes from `getBytes(1, 100)`
- maps both into a shared `FeedItem` shape
- sorts by publication date descending
- slices to `maxItems`
- serializes an RSS 2.0 XML string

`src/lib/feed/formatters.ts`:

- formats RFC 822 dates
- escapes XML entities
- converts bloqs to feed items
- converts bytes to feed items

`src/lib/feed/types.ts`:

- defines `FeedItem`
- defines `FeedConfig`

## Utilities and Reusable Building Blocks

These are the concrete utilities worth citing later in a spec, ADR, or resume bullet:

- `buildCanonicalUrl()` for canonical absolute URL generation
- `getBloqPosts()` for filesystem-backed MDX content ingestion
- `getBytes()` for service-layer byte retrieval
- `getSupabaseServerClient()` for server-only dynamic content access
- `escapeXml()` in both sitemap and feed paths for safe serialization
- `formatDateToRFC822()` for RSS-compliant pubDate output
- `bloqToFeedItem()` and `byteToFeedItem()` for cross-source normalization
- XSLT stylesheets in `public/` for dual-mode machine/human presentation
- `revalidate = 21600` plus cache headers for low-cost freshness

## Known Gaps and Follow-Up Opportunities

These matter if we want to tighten the implementation before using it as polished portfolio material.

- RSS byte item links currently use `/byte?byte={serial}` in `src/lib/feed/formatters.ts`, while sitemap and most canonical site links use `/byte/{serial}`.
- Sitemap route does not currently wrap dynamic fetches in `try/catch`, so a Supabase failure can fail the entire XML response.
- RSS currently includes bloqs and bytes, but not blips or projects.
- Sitemap XML is serialized manually inside the route rather than via a shared serializer utility.
- There is duplicated XML escaping logic between sitemap and RSS paths.

## Suggested Next Iteration

If we want this area to be more spec-ready and stronger for resume bullets, the cleanest next slice is:

1. Align RSS byte URLs to canonical `/byte/{serial}` routes.
2. Extract shared XML helpers into a small serialization utility module.
3. Add graceful degradation for sitemap dynamic fetch failures.
4. Centralize feed and sitemap source selection behind a content manifest abstraction.
5. Optionally add more feed variants only if a real product need appears.

## Resume-Spec Raw Material

This is the high-signal framing that can be reused later for resume tailoring.

### Feature summary

Designed and implemented machine-readable publishing surfaces for a Next.js personal platform, including a dynamically generated XML sitemap and RSS feed with XSLT-based browser rendering, backed by MDX content, static project metadata, and Supabase-hosted dynamic content.

### Technical themes

- structured content distribution
- search discoverability
- standards-based XML generation
- content normalization across multiple sources
- cache-aware route design
- canonical URL strategy
- dual-mode machine and human readability

### Candidate resume bullets

- Built dynamic `/sitemap.xml` and `/feed.xml` endpoints in Next.js, generating standards-compliant XML from MDX, static metadata, and Supabase-backed content to improve discoverability and content syndication.
- Implemented a reusable RSS generation pipeline that normalized multiple content sources into a shared feed model, sorted and capped recent items, and emitted protocol-compliant RSS 2.0 with Atom self-link metadata.
- Added XSLT presentation layers for sitemap and RSS endpoints, preserving crawler-compatible XML while making infrastructure outputs human-readable for debugging and manual inspection.
- Designed cache-aware content distribution endpoints using ISR-style revalidation and explicit cache headers to balance freshness, performance, and operational simplicity.

## Source References

- `src/app/sitemap.xml/route.ts`
- `src/app/feed.xml/route.ts`
- `src/lib/feed/generator.ts`
- `src/lib/feed/formatters.ts`
- `src/lib/feed/types.ts`
- `src/app/layout.tsx`
- `public/sitemap.xsl`
- `public/feed.xsl`
