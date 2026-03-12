# Pagination

**Branch:** `feature/pagination`  
**Status:** Complete

---

## What

Client-side pagination for Bloqs and Blips listing pages with URL sync for page state.

---

## Files Changed

| File | Action |
|------|--------|
| `src/lib/pagination.ts` | Created |
| `src/components/ui/Pagination.tsx` | Created |
| `src/app/blip/components/BlipFeed.tsx` | Created |
| `src/app/bloq/components/BloqFeed.tsx` | Modified |
| `src/app/blip/page.tsx` | Modified |

---

## Code Flow

```
┌─────────────────────────────────────────────────────────────┐
│           User visits /bloq?page=2                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              BloqFeed.tsx (Client Component)                │
│                                                             │
│   1. Read page from URLSearchParams                         │
│   2. Apply category/tag filters                             │
│   3. Call paginate(filteredPosts, page, 10)                 │
│   4. Render current page posts                              │
│   5. Render Pagination component                            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Pagination.tsx                                 │
│                                                             │
│   Props: currentPage, totalPages, onPageChange              │
│                                                             │
│   - Previous/Next buttons                                   │
│   - Page number buttons                                     │
│   - Ellipsis for large page counts                          │
│   - Keyboard navigation (arrow keys)                        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              User clicks page 3                              │
│                                                             │
│   onPageChange(3) → router.push('?page=3')                  │
│   URL updates, component re-renders                          │
└─────────────────────────────────────────────────────────────┘
```

---

## Key Logic

### 1. Pagination Utilities (src/lib/pagination.ts)

```typescript
// Calculate total pages
export function calculateTotalPages(totalItems: number, itemsPerPage: number): number {
    return Math.ceil(totalItems / itemsPerPage);
}

// Slice array for current page
export function paginate<T>(items: T[], page: number, perPage: number): T[] {
    const start = (page - 1) * perPage;
    const end = start + perPage;
    return items.slice(start, end);
}

// Generate page numbers with ellipsis
export function getPaginationRange(current: number, total: number): (number | string)[] {
    // Returns: [1, 2, 3, '...', 10] for large counts
    // Returns: [1, 2, 3, 4, 5] for small counts
}
```

### 2. Pagination Component (src/components/ui/Pagination.tsx)

```typescript
interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    className?: string;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    const range = getPaginationRange(currentPage, totalPages);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowLeft' && currentPage > 1) {
            onPageChange(currentPage - 1);
        }
        if (e.key === 'ArrowRight' && currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    return (
        <nav onKeyDown={handleKeyDown}>
            {/* Previous button */}
            <button 
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                ←
            </button>

            {/* Page numbers */}
            {range.map((item, i) => (
                item === '...' 
                    ? <span key={i}>...</span>
                    : <button 
                        key={i}
                        onClick={() => onPageChange(item as number)}
                        className={currentPage === item ? 'active' : ''}
                      >
                        {item}
                      </button>
            ))}

            {/* Next button */}
            <button 
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                →
            </button>
        </nav>
    );
}
```

### 3. BloqFeed Integration (src/app/bloq/components/BloqFeed.tsx)

```typescript
export default function BloqFeed({ initialPosts, allCategories, allTags }) {
    const searchParams = useSearchParams();
    const router = useRouter();

    // Get page from URL, default to 1
    const currentPage = parseInt(searchParams.get('page') || '1', 10);

    // Filter state
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    // Filter posts
    const filteredPosts = initialPosts.filter(post => {
        if (selectedCategory && post.category !== selectedCategory) return false;
        if (selectedTags.length > 0 && !selectedTags.some(t => post.tags.includes(t))) return false;
        return true;
    });

    // Paginate
    const totalPages = calculateTotalPages(filteredPosts.length, 10);
    const currentPosts = paginate(filteredPosts, currentPage, 10);

    // Handle page change
    const handlePageChange = (page: number) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', page.toString());
        router.push(`?${params.toString()}`);
    };

    // Reset to page 1 when filters change
    useEffect(() => {
        if (currentPage !== 1) {
            handlePageChange(1);
        }
    }, [selectedCategory, selectedTags]);

    return (
        <>
            {/* Filter panel */}
            <FilterPanel ... />

            {/* Posts */}
            <div className="posts">
                {currentPosts.map(post => <BloqCard key={post.url} post={post} />)}
            </div>

            {/* Pagination - hidden if only 1 page */}
            {totalPages > 1 && (
                <Pagination 
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
        </>
    );
}
```

---

## Configuration

| Page Type | Items Per Page | Notes |
|-----------|----------------|-------|
| Bloqs | 10 | Resets to page 1 on filter change |
| Blips | 20 | Chronological order preserved |
| Projects | — | Skipped (only 2 projects) |

---

## URL Behavior

| URL | Behavior |
|-----|----------|
| `/bloq` | Page 1 (default) |
| `/bloq?page=2` | Page 2 |
| `/bloq?page=999` | Shows empty (out of range) |
| `/bloq?category=tech&page=2` | Filtered + page 2 |
| Filter change | Resets to `?page=1` |

---

## Why Pagination May Not Show

| Reason | Solution |
|--------|----------|
| Less than threshold items | Normal - pagination hidden for single page |
| Invalid page number | Shows empty, check URL |
| Client-side only | Requires JavaScript |

---

## Manual Tests

1. **Basic pagination:**
   - Navigate to `/bloq`
   - If > 10 posts, pagination appears at bottom
   - Click page 2 → URL changes to `?page=2`
   - Different posts shown

2. **Filter + pagination:**
   - Apply category filter
   - Should reset to page 1
   - Clear filter → shows all posts

3. **URL navigation:**
   - Direct visit to `/bloq?page=3`
   - Should load page 3
   - Browser back/forward should work

4. **Keyboard navigation:**
   - Tab to pagination
   - Press → arrow → next page
   - Press ← arrow → previous page

5. **Edge cases:**
   -
