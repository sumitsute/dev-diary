'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { BloqPost } from '@/lib/bloq';
import { searchBlogPosts } from '@/lib/search';
import { paginate } from '@/lib/pagination';
import BloqCard from './BloqCard';
import FilterPanel from './FilterPanel';
import Pagination from '@/components/ui/Pagination';

const POSTS_PER_PAGE = 10;

interface BloqFeedProps {
  initialPosts: BloqPost[];
  allCategories: { category: string; count: number }[];
  allTags: { tag: string; count: number }[];
}

export default function BloqFeed({ initialPosts, allCategories, allTags }: BloqFeedProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(searchParams.get('category'));
  const [selectedTags, setSelectedTags] = useState<string[]>(
    searchParams.get('tags') ? searchParams.get('tags')!.split(',') : []
  );
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get('page') || '1', 10)
  );

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCategory) params.set('category', selectedCategory);
    if (selectedTags.length > 0) params.set('tags', selectedTags.join(','));
    if (currentPage > 1) params.set('page', currentPage.toString());

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [searchQuery, selectedCategory, selectedTags, currentPage, pathname, router]);

  // Filter posts logic
  const filteredPosts = useMemo(() => {
    let results = initialPosts;

    // 1. Filter by Category
    if (selectedCategory) {
      results = results.filter(post => 
        post.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 2. Filter by Tags (OR logic - match ANY selected tag)
    if (selectedTags.length > 0) {
      results = results.filter(post => 
        post.tags.some(tag => selectedTags.includes(tag))
      );
    }

    // 3. Filter by Search Query (using Fuse.js wrapper from lib/bloq if available, or simple filter)
    // Note: The searchBlogPosts function in lib/bloq.ts uses Fuse.js
    if (searchQuery) {
      results = searchBlogPosts(results, searchQuery);
    }

    return results;
  }, [initialPosts, selectedCategory, selectedTags, searchQuery]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  
  const paginatedPosts = useMemo(() => {
    return paginate(filteredPosts, currentPage, POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
    setCurrentPage(1);
  };

  const handleClearAll = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedTags([]);
    setCurrentPage(1);
  };

  return (
    <div className="w-full">
      <FilterPanel
        categories={allCategories}
        tags={allTags}
        selectedCategory={selectedCategory}
        selectedTags={selectedTags}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCategoryChange={handleCategoryChange}
        onTagToggle={handleTagToggle}
        onClearAll={handleClearAll}
      />

      <div className="flex items-center justify-between mb-1 text-sm text-gray-500">
        <span>Showing {paginatedPosts.length} of {filteredPosts.length} posts</span>
      </div>

      <motion.div 
        layout
        className='all-tiles grid sm:grid-cols-1 grid-cols-1 gap-3'
      >
        <AnimatePresence mode='popLayout'>
          {paginatedPosts.map((post) => (
            <BloqCard key={post.slug} post={post} />
          ))}
        </AnimatePresence>
      </motion.div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {filteredPosts.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">No posts found matching your criteria.</p>
          <button 
            onClick={handleClearAll}
            className="mt-4 text-blue-600 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
