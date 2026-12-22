'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Braces, CloudCog, PanelsTopLeft } from 'lucide-react'

const capabilities = [
  { icon: Braces, number: '01', title: 'Web & mobile engineering', text: 'Purpose-built digital products that feel effortless to use and are ready to grow with your business.', tags: ['Product engineering', 'Mobile apps', 'Experience design'] },
  { icon: CloudCog, number: '02', title: 'Cloud & API systems', text: 'Resilient foundations that connect your ecosystem, unlock your data and simplify what comes next.', tags: ['Cloud platforms', 'API integration', 'Data systems'] },
  { icon: PanelsTopLeft, number: '03', title: 'Enterprise portals', text: 'Connected workspaces that help your customers and teams get the right things done, faster.', tags: ['Customer portals', 'Workflow tools', 'Modernization'] },
]

export function Capabilities() {
  return <section id="capabilities" className="section-padding bg-white"><div className="page-shell"><div className="section-heading"><div><span className="eyebrow">WHAT WE DO</span><h2>Complexity, <span className="text-amber">made workable.</span></h2></div><p>From first principles to production-ready platforms, we bring the right people and technology around your toughest challenges.</p></div><div className="mt-12 grid gap-4 md:grid-cols-3">{capabilities.map(({ icon: Icon, number, title, text, tags }, index) => <motion.article key={number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .45, delay: index * .09 }} whileHover={{ y: -5, rotateX: 1.5 }} className="capability-card"><div className="flex items-center justify-between"><span className="capability-icon"><Icon size={22} strokeWidth={1.8} /></span><span className="card-number">{number}</span></div><h3>{title}</h3><p>{text}</p><div className="tag-list">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Discuss ${title}`} className="card-link"><ArrowUpRight size={17} /></a></motion.article>)}</div></div></section>
}
