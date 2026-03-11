'use client'

import React, { useState, useCallback, useMemo } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import type { Blip } from '@/types/blip'
import { paginate } from '@/lib/pagination'
import BlipCard from './BlipCard'
import Pagination from '@/components/ui/Pagination'

const BLIPS_PER_PAGE = 20

interface BlipFeedProps {
  blips: Blip[]
}

export default function BlipFeed({ blips }: BlipFeedProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get('page') || '1', 10)
  )

  const totalPages = Math.ceil(blips.length / BLIPS_PER_PAGE)

  const paginatedBlips = useMemo(() => {
    return paginate(blips, currentPage, BLIPS_PER_PAGE)
  }, [blips, currentPage])

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page)
    
    const params = new URLSearchParams()
    if (page > 1) params.set('page', page.toString())
    
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [router, pathname])

  if (blips.length === 0) {
    return (
      <div className="text-center py-10 text-slate-400 dark:text-slate-600">
        no blips yet...
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-2">
        <AnimatePresence mode="popLayout">
          {paginatedBlips.map((blip) => (
            <motion.div
              key={blip.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <BlipCard blip={blip} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  )
}
