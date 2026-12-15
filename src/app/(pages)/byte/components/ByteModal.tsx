'use client'

import React, { useEffect, useCallback, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion as m, AnimatePresence } from 'framer-motion'
import { Link, Check, X } from 'lucide-react'
import type { Byte } from '@/types/byte'
import ByteCardContent from './ByteCardContent'
import TrackView from '@/components/shared/TrackView'

type ByteModalProps = {
  bytes: Byte[]
}

type ByteContextResponse = {
  item: Byte
  newer: Byte | null
  older: Byte | null
}

type ByteNeighbors = {
  newerSerial?: string | null
  olderSerial?: string | null
}

type ByteModalIndex = {
  itemsBySerial: Record<string, Byte>
  neighborsBySerial: Record<string, ByteNeighbors>
}

function indexBytePage(bytes: Byte[]): ByteModalIndex {
  const itemsBySerial: Record<string, Byte> = {}
  const neighborsBySerial: Record<string, ByteNeighbors> = {}

  for (const [index, byte] of bytes.entries()) {
    const newerByte = bytes[index - 1]
    const olderByte = bytes[index + 1]

    itemsBySerial[byte.byte_serial] = byte
    neighborsBySerial[byte.byte_serial] = {
      newerSerial: newerByte?.byte_serial,
      olderSerial: olderByte?.byte_serial,
    }
  }

  return { itemsBySerial, neighborsBySerial }
}

const ByteModal = ({ bytes }: ByteModalProps) => {
  const searchParams = useSearchParams()
  const router = useRouter()

  const rawParam = searchParams.get('byte')
  const activeSerial = rawParam || null
  const [modalIndex, setModalIndex] = useState<ByteModalIndex>(() => indexBytePage(bytes))

  useEffect(() => {
    const pageIndex = indexBytePage(bytes)

    setModalIndex((current) => ({
      itemsBySerial: { ...current.itemsBySerial, ...pageIndex.itemsBySerial },
      neighborsBySerial: { ...current.neighborsBySerial, ...pageIndex.neighborsBySerial },
    }))
  }, [bytes])

  const activeByte = activeSerial ? modalIndex.itemsBySerial[activeSerial] ?? null : null
  const activeNeighbors = activeSerial ? modalIndex.neighborsBySerial[activeSerial] : undefined
  const newerByte = activeNeighbors?.newerSerial ? modalIndex.itemsBySerial[activeNeighbors.newerSerial] ?? null : null
  const olderByte = activeNeighbors?.olderSerial ? modalIndex.itemsBySerial[activeNeighbors.olderSerial] ?? null : null

  const close = useCallback(() => {
    router.push('/byte', { scroll: false })
  }, [router])

  const [isCopied, setIsCopied] = useState(false)
  const [isModalHovered, setIsModalHovered] = useState(false)

  const copyLink = useCallback(() => {
    if (activeByte) {
      navigator.clipboard.writeText(`${window.location.origin}/byte/${activeByte.byte_serial}`)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    }
  }, [activeByte])

  const [direction, setDirection] = useState(0)

  const mergeContext = useCallback((context: ByteContextResponse) => {
    setModalIndex((current) => ({
      itemsBySerial: {
        ...current.itemsBySerial,
        [context.item.byte_serial]: context.item,
        ...(context.newer ? { [context.newer.byte_serial]: context.newer } : {}),
        ...(context.older ? { [context.older.byte_serial]: context.older } : {}),
      },
      neighborsBySerial: {
        ...current.neighborsBySerial,
        [context.item.byte_serial]: {
          newerSerial: context.newer?.byte_serial ?? null,
          olderSerial: context.older?.byte_serial ?? null,
        },
      },
    }))
  }, [])

  const fetchContext = useCallback(async (serial: string): Promise<ByteContextResponse | null> => {
    const response = await fetch(`/api/byte/${serial}/context`)

    if (!response.ok) {
      return null
    }

    const context = await response.json() as ByteContextResponse
    mergeContext(context)
    return context
  }, [mergeContext])

  useEffect(() => {
    if (!activeSerial) return

    const needsContext = !modalIndex.itemsBySerial[activeSerial]
      || modalIndex.neighborsBySerial[activeSerial]?.newerSerial === undefined
      || modalIndex.neighborsBySerial[activeSerial]?.olderSerial === undefined

    if (!needsContext) return

    fetchContext(activeSerial)
      .catch((error: unknown) => {
        console.error('Error resolving byte modal context:', error)
      })
  }, [activeSerial, fetchContext, modalIndex])

  const goToByte = useCallback(async (serial: string, nextDirection: number) => {
    setDirection(nextDirection)

    if (!modalIndex.itemsBySerial[serial]) {
      const context = await fetchContext(serial)

      if (!context) {
        return
      }
    }

    router.push(`/byte?byte=${serial}`, { scroll: false })
  }, [fetchContext, modalIndex.itemsBySerial, router])

  const goToNewer = useCallback(() => {
    if (newerByte) {
      void goToByte(newerByte.byte_serial, -1)
    }
  }, [goToByte, newerByte])

  const goToOlder = useCallback(() => {
    if (olderByte) {
      void goToByte(olderByte.byte_serial, 1)
    }
  }, [goToByte, olderByte])

  useEffect(() => {
    if (!activeByte) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') goToNewer()
      if (e.key === 'ArrowRight') goToOlder()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [activeByte, close, goToNewer, goToOlder])

  useEffect(() => {
    document.body.style.overflow = activeByte ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [activeByte])

  return (
    <AnimatePresence>
      {activeByte && (
        <m.div
          key="byte-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={close}
          aria-modal="true"
          role="dialog"
        >
          <div className="absolute inset-0 bg-white/90 dark:bg-black/90" />

          <m.div
            key="byte-modal-card"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={() => setIsModalHovered(true)}
            onMouseLeave={() => setIsModalHovered(false)}
            className="relative w-full max-w-[65ch] overflow-hidden rounded-md border-l-[2px] border-l-blue-500 !border-l-solid bg-white dark:bg-[#0a0a0a] shadow-2xl font-roboto-mono lowercase"
          >
            <ByteCardContent
              byte={activeByte}
              newerByte={newerByte}
              olderByte={olderByte}
              isHovered={isModalHovered}
              direction={direction}
              onNewerClick={goToNewer}
              onOlderClick={goToOlder}
              renderHeaderRight={() => (
                <div className="flex items-center gap-3">
                  <button
                    onClick={copyLink}
                    title={isCopied ? "copied!" : "copy permalink"}
                    className={`transition-colors relative overflow-hidden flex items-center justify-center w-7 h-7 rounded-sm ${
                      isCopied ? "text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10" : "text-slate-400 dark:text-slate-600 hover:text-blue-500 hover:bg-slate-100 dark:hover:text-blue-400 dark:hover:bg-slate-800"
                    }`}
                    aria-label={isCopied ? "copied!" : "copy permalink"}
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      {isCopied ? (
                        <m.div
                          key="check"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                          <Check size={16} strokeWidth={2.5} />
                        </m.div>
                      ) : (
                        <m.div
                          key="copy"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                          <Link size={16} strokeWidth={2} />
                        </m.div>
                      )}
                    </AnimatePresence>
                  </button>
                  <button
                    onClick={close}
                    aria-label="close"
                    className="transition-colors relative overflow-hidden flex items-center justify-center w-7 h-7 rounded-sm text-slate-400 dark:text-slate-600 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <X size={16} strokeWidth={2} />
                  </button>
                </div>
              )}
            />
            <TrackView type="byte" identifier={activeByte.byte_serial} />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

export default ByteModal
