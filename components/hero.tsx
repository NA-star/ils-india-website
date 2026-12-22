'use client'

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, Cloud, Database, ShieldCheck } from 'lucide-react'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const pointerX = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const pointerY = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const rotateX = useTransform(pointerY, [-1, 1], [2, -2])
  const rotateY = useTransform(pointerX, [-1, 1], [-3, 3])
  return (
    <section id="home" className="hero-surface overflow-hidden">
      <div className="page-shell grid min-h-[650px] items-center gap-10 py-16 lg:grid-cols-[1.04fr_.96fr] lg:py-20">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="relative z-10">
          <div className="eyebrow"><span className="eyebrow-dot" /> INDIA’S ENTERPRISE TECHNOLOGY PARTNER</div>
          <h1 className="mt-7 max-w-[680px] text-balance text-[clamp(3rem,6vw,5.45rem)] font-semibold leading-[1.03] tracking-[-.065em] text-navy">Built for the way <span className="relative inline-block">business <span className="headline-underline" /></span> moves.</h1>
          <p className="mt-6 max-w-[530px] text-pretty text-lg leading-8 text-slate-600">We design and engineer digital systems that bring your people, processes and possibilities together.</p>
          <div className="mt-9 flex flex-wrap items-center gap-3"><a href="#contact" className="button-amber">Let’s build what’s next <ArrowRight size={17} /></a><a href="#solutions" className="button-outline">Explore our capabilities <ArrowDown size={16} /></a></div>
          <div className="mt-12 flex items-center gap-3 text-sm text-slate-500"><div className="avatar-stack" aria-hidden="true"><span>IS</span><span>IT</span><span>UX</span></div><span><strong className="font-semibold text-slate-700">One accountable team.</strong> From first sketch to day two.</span></div>
        </motion.div>
        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .12 }} style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }} onPointerMove={(event) => { if (reduceMotion) return; const bounds = event.currentTarget.getBoundingClientRect(); pointerX.set((event.clientX - bounds.left) / bounds.width * 2 - 1); pointerY.set((event.clientY - bounds.top) / bounds.height * 2 - 1) }} onPointerLeave={() => { pointerX.set(0); pointerY.set(0) }} className="system-visual" aria-label="Illustration of connected enterprise systems" role="img">
          <div className="visual-topline"><span><i /> LIVE SYSTEMS VIEW</span><span>ILS / 01</span></div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="platform-shadow" />
          <div className="platform-base"><div className="platform-grid" /></div>
          <div className="platform-mid"><div className="platform-grid" /></div>
          <div className="platform-top"><div className="platform-grid" /></div>
          <div className="system-node node-core"><Boxes size={22} /><span>Unified<br />platform</span></div>
          <div className="system-node node-cloud"><Cloud size={19} /><span>Cloud<br />services</span></div>
          <div className="system-node node-data"><Database size={18} /><span>Connected<br />data</span></div>
          <div className="system-node node-security"><ShieldCheck size={18} /><span>Secure by<br />design</span></div>
          <div className="connector connector-one" /><div className="connector connector-two" /><div className="connector connector-three" />
          <div className="visual-caption"><span>One architecture.</span><span>Endless potential.</span><ArrowUpRight size={17} /></div>
        </motion.div>
      </div>
      <div className="page-shell hero-bottom flex items-center justify-between gap-5"><span>Technology should move your business forward.</span><span className="hidden sm:block">We make sure it does.</span><a href="#capabilities" aria-label="Scroll to capabilities"><ArrowDown size={16} /></a></div>
    </section>
  )
}
