'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'

type CaseStudy = { title: string; sector: string; description: string; metric: string; metricLabel: string; services: string[] }

export function CaseStudies({ studies }: { studies: CaseStudy[] }) {
  const [selected, setSelected] = useState<CaseStudy | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!selected) return
    closeButtonRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return <section id="work" className="section-padding bg-white"><div className="page-shell"><div className="section-heading"><div><span className="eyebrow">SELECTED WORK</span><h2>Better systems. <span className="text-amber">Measurable change.</span></h2></div><p>Every engagement is different. The common thread is progress you can see and outcomes that matter.</p></div><div className="mt-12 grid gap-4 lg:grid-cols-3">{studies.map((study, index) => <motion.button type="button" key={study.title} onClick={() => setSelected(study)} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }} className={`case-card case-tone-${index + 1} text-left`}><div className="case-art" aria-hidden="true"><div className="case-art-window"><div /><div /><div /></div><span className="case-art-mark">{String(index + 1).padStart(2, '0')}</span><div className="case-art-line" /></div><div className="case-card-body"><span className="case-sector">{study.sector}</span><h3>{study.title}</h3><p>{study.description}</p><div className="case-result"><strong>{study.metric}</strong><span>{study.metricLabel}</span><ArrowUpRight size={17} /></div></div></motion.button>)}</div><div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6 text-sm text-slate-500"><span>Explore a few examples of what better can look like.</span><a href="#contact" className="text-link">Discuss your challenge <ArrowRight size={15} /></a></div></div>
    <AnimatePresence>{selected && <><motion.button aria-label="Close case study" className="drawer-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} /><motion.aside role="dialog" aria-modal="true" aria-labelledby="case-drawer-title" className="case-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }}><button ref={closeButtonRef} type="button" className="drawer-close" aria-label="Close case study" onClick={() => setSelected(null)}><X size={19} /></button><span className="eyebrow">CASE STUDY / {selected.sector.toUpperCase()}</span><h2 id="case-drawer-title">{selected.title}</h2><p className="drawer-description">{selected.description}</p><div className="drawer-metric"><strong>{selected.metric}</strong><span>{selected.metricLabel}</span></div><div className="drawer-divider" /><h3>What we brought together</h3><ul className="drawer-services">{selected.services.map((service) => <li key={service}><Check size={15} />{service}</li>)}</ul><p className="drawer-note">Every project starts with a conversation about the people, process and outcomes that matter to you.</p><a href="#contact" onClick={() => setSelected(null)} className="button-amber w-fit">Talk to our team <ArrowRight size={16} /></a></motion.aside></>}</AnimatePresence>
  </section>
}
