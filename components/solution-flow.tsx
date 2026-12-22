'use client'

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

export type SolutionFlowStep = {
  key: string
  label: string
  meta: string
  title: string
  description: string
}

type SolutionFlowProps = {
  steps: SolutionFlowStep[]
  icons: Record<string, LucideIcon>
  visuals: Record<string, ReactNode>
  liveLabel: string
  chipLabel: string
  progressLabel: string
  listLabel: string
  stepMs?: number
  holdLastMs?: number
}

const DEFAULT_STEP_MS = 2600
const DEFAULT_HOLD_MS = 4200

export function SolutionFlow({
  steps,
  icons,
  visuals,
  liveLabel,
  chipLabel,
  progressLabel,
  listLabel,
  stepMs = DEFAULT_STEP_MS,
  holdLastMs = DEFAULT_HOLD_MS,
}: SolutionFlowProps) {
  const [step, setStep] = useState(0)
  const [inView, setInView] = useState(true)
  const reduceMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!reduceMotion) return
    setStep(steps.length - 1)
  }, [reduceMotion, steps.length])

  const running = !reduceMotion && inView

  useEffect(() => {
    if (!running) return
    const delay = step === steps.length - 1 ? holdLastMs : stepMs
    const timer = window.setTimeout(() => {
      setStep((current) => (current + 1) % steps.length)
    }, delay)
    return () => window.clearTimeout(timer)
  }, [running, step, steps.length, stepMs, holdLastMs])

  const current = steps[step]
  const CurrentIcon = icons[current.key]
  const duration = step === steps.length - 1 ? holdLastMs : stepMs

  return (
    <div ref={rootRef} className="sb-flow" data-step={step}>
      <div className="sb-meta">
        <span className="sb-live">
          <span className="sb-live-dot" aria-hidden="true" />
          {liveLabel}
        </span>
        <span className="sb-meta-chip">{chipLabel}</span>
      </div>

      <div className="sb-track">
        {steps.map((item, index) => {
          const state = index < step ? 'done' : index === step ? 'active' : 'idle'
          return (
            <Fragment key={item.key}>
              {index > 0 && (
                <span
                  className="sb-connector"
                  data-state={step > index ? 'done' : step === index ? 'active' : 'idle'}
                  aria-hidden="true"
                >
                  <span className="sb-connector-fill" />
                  <span className="sb-packet" />
                </span>
              )}
              <div className={`sb-node sb-node--${item.key} is-${state}`}>
                <div className="sb-node-visual">
                  <span className="sb-visual">{visuals[item.key]}</span>
                </div>
                <span className="sb-node-copy">
                  <span className="sb-node-label">{item.label}</span>
                  <span className="sb-node-meta">{item.meta}</span>
                </span>
              </div>
            </Fragment>
          )
        })}
      </div>

      <div className="sb-progress" role="group" aria-label={progressLabel}>
        {steps.map((item, index) => (
          <button
            key={item.key}
            type="button"
            className={index < step ? 'is-done' : index === step ? 'is-active' : undefined}
            style={{ '--sb-duration': `${duration}ms` } as CSSProperties}
            aria-label={`Show step ${index + 1}: ${item.title}`}
            aria-current={index === step ? 'step' : undefined}
            onClick={() => setStep(index)}
          >
            <span />
          </button>
        ))}
      </div>

      <div className="sb-caption">
        <div className="sb-caption-index" aria-hidden="true">
          <strong key={step}>{String(step + 1).padStart(2, '0')}</strong>
          <span>/ {String(steps.length).padStart(2, '0')}</span>
        </div>
        <div className="sb-caption-copy" key={step} aria-live={running ? 'off' : 'polite'}>
          <span className="sb-caption-step">{current.label}</span>
          <strong>{current.title}</strong>
          <p>{current.description}</p>
        </div>
        <span className="sb-caption-mark" key={`mark-${step}`} aria-hidden="true">
          {CurrentIcon && <CurrentIcon />}
        </span>
      </div>

      <ol className="sr-only" aria-label={listLabel}>
        {steps.map((item) => (
          <li key={item.key}>
            <strong>{item.title}.</strong> {item.description}
          </li>
        ))}
      </ol>
    </div>
  )
}
