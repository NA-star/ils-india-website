'use client'

import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ChevronRight, CloudCog, Headset, Layers3, Network, Pause, Play, Workflow } from 'lucide-react'

type ServiceArea = { title: string; description: string; points: string[] }

const serviceIcons = [
  { pattern: /network/i, icon: Network },
  { pattern: /system|application/i, icon: Layers3 },
  { pattern: /help desk|support/i, icon: Headset },
  { pattern: /cloud/i, icon: CloudCog },
  { pattern: /end-to-end|solution/i, icon: Workflow },
]

const getServiceIcon = (title: string) => serviceIcons.find(({ pattern }) => pattern.test(title))?.icon ?? Layers3

const AUTOPLAY_MS = 7000

export function ServicesPresenter({ areas }: { areas: ServiceArea[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const reduceMotion = useReducedMotion()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const remainingRef = useRef(AUTOPLAY_MS)
  const resetRef = useRef(false)

  const count = areas.length
  const isPaused = paused || hovered || Boolean(reduceMotion)
  const current = areas[active] ?? areas[0]

  useEffect(() => {
    if (isPaused || count < 2) return
    const started = Date.now()
    const timer = window.setTimeout(() => {
      remainingRef.current = AUTOPLAY_MS
      setActive((index) => (index + 1) % count)
    }, remainingRef.current)

    return () => {
      window.clearTimeout(timer)
      if (resetRef.current) {
        resetRef.current = false
        remainingRef.current = AUTOPLAY_MS
      } else {
        remainingRef.current = Math.max(1200, remainingRef.current - (Date.now() - started))
      }
    }
  }, [active, isPaused, count])

  const select = (index: number) => {
    if (index === active) return
    resetRef.current = true
    setActive(index)
  }

  const focusTab = (index: number) => {
    const next = (index + count) % count
    select(next)
    tabRefs.current[next]?.focus()
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      focusTab(index + 1)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      focusTab(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusTab(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusTab(count - 1)
    }
  }

  if (!current) return null
  const ActiveIcon = getServiceIcon(current.title)

  return (
    <div
      className={`services-presenter${isPaused ? ' is-paused' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="services-presenter-tabs"
        role="tablist"
        aria-label="Services we provide"
        aria-orientation="vertical"
      >
        {areas.map((area, index) => {
          const Icon = getServiceIcon(area.title)
          const selected = index === active
          return (
            <button
              key={area.title}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`service-tab-${index}`}
              aria-selected={selected}
              aria-controls={`service-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              className={`services-presenter-tab${selected ? ' is-active' : ''}`}
              onClick={() => select(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="services-presenter-tab-icon">
                <Icon aria-hidden="true" />
              </span>
              <span className="services-presenter-tab-label">{area.title}</span>
              <ChevronRight aria-hidden="true" className="services-presenter-tab-arrow" />
            </button>
          )
        })}
      </div>

      <div className="services-presenter-stage">
        <div className="services-presenter-bar">
          <span className="services-presenter-count" aria-hidden="true">
            {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <span className="services-presenter-progress" aria-hidden="true">
            <span
              key={active}
              style={{
                animationDuration: `${AUTOPLAY_MS}ms`,
                animationPlayState: isPaused ? 'paused' : 'running',
              }}
            />
          </span>
          <button
            type="button"
            className="services-presenter-toggle"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Resume automatic service tour' : 'Pause automatic service tour'}
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            id={`service-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`service-tab-${active}`}
            className="services-presenter-panel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="services-presenter-info">
              <span className="services-presenter-glyph">
                <ActiveIcon aria-hidden="true" />
              </span>
              <h3>{current.title}</h3>
              <p>{current.description}</p>
            </div>

            {current.points.length > 0 && (
              <div className="services-presenter-flow">
                <span className="services-presenter-flow-label">What it covers</span>
                <div className="services-presenter-hub" aria-hidden="true">
                  <span>
                    <Workflow />
                  </span>
                  ILS service scope
                </div>
                <ol>
                  {current.points.map((point, index) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + index * 0.09, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="services-presenter-node" aria-hidden="true">
                        <Check />
                      </span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
