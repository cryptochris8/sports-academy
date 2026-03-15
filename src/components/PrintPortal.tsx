import { useEffect, useRef, useState, useCallback, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface PrintPortalProps {
  children: ReactNode
  active: boolean
  onDone: () => void
}

/**
 * Portal-based print component.
 * Renders children into a hidden #print-portal div, triggers window.print(),
 * and cleans up after the print dialog closes.
 */
export function PrintPortal({ children, active, onDone }: PrintPortalProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [ready, setReady] = useState(false)
  const printTriggeredRef = useRef(false)

  const handleDone = useCallback(() => {
    onDone()
  }, [onDone])

  // Ensure the portal container exists
  useEffect(() => {
    if (!containerRef.current) {
      const el = document.createElement('div')
      el.id = 'print-portal'
      el.className = 'print-only'
      document.body.appendChild(el)
      containerRef.current = el
    }
    return () => {
      if (containerRef.current && document.body.contains(containerRef.current)) {
        document.body.removeChild(containerRef.current)
        containerRef.current = null
      }
    }
  }, [])

  // Reset on active change
  useEffect(() => {
    if (!active) {
      setReady(false)
      printTriggeredRef.current = false
      return
    }
    // Small delay to let React render portal content
    const timer = setTimeout(() => setReady(true), 50)
    return () => clearTimeout(timer)
  }, [active])

  // Trigger print once content is rendered
  useEffect(() => {
    if (!ready || !active || printTriggeredRef.current) return
    printTriggeredRef.current = true

    const timer = setTimeout(() => {
      window.print()
      const cleanup = () => handleDone()
      window.addEventListener('afterprint', cleanup, { once: true })
      // Fallback if afterprint doesn't fire
      setTimeout(() => {
        window.removeEventListener('afterprint', cleanup)
        handleDone()
      }, 1000)
    }, 100)

    return () => clearTimeout(timer)
  }, [ready, active, handleDone])

  if (!active || !containerRef.current) return null

  return createPortal(children, containerRef.current)
}
