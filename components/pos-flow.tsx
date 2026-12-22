'use client'

import type { ReactNode } from 'react'
import {
  BadgeCheck,
  CreditCard,
  Landmark,
  MonitorSmartphone,
  RadioTower,
  Route,
  type LucideIcon,
} from 'lucide-react'
import { SolutionFlow, type SolutionFlowStep } from '@/components/solution-flow'

const STEPS: SolutionFlowStep[] = [
  {
    key: 'tap',
    label: 'Card tap',
    meta: 'Customer',
    title: 'Customer taps the card',
    description: 'At the counter, the customer taps or inserts their card at a multi-brand POS terminal.',
  },
  {
    key: 'terminal',
    label: 'POS terminal',
    meta: 'Builds request',
    title: 'Terminal prepares the request',
    description: 'The terminal reads the card and builds a secure transaction request for the amount due.',
  },
  {
    key: 'network',
    label: 'GPRS / IP',
    meta: 'Transmits',
    title: 'Request travels over the network',
    description: 'The request is sent over the GPRS or IP network available at that location.',
  },
  {
    key: 'gateway',
    label: 'ILS gateway',
    meta: 'Routes',
    title: 'Managed gateway routes the traffic',
    description: 'The ILS managed gateway receives the request and routes it to the relevant payment system.',
  },
  {
    key: 'bank',
    label: 'Payment system',
    meta: 'Authorises',
    title: 'Payment system authorises the payment',
    description: 'The relevant payment system verifies the transaction and approves it.',
  },
  {
    key: 'approved',
    label: 'Approved',
    meta: 'At the counter',
    title: 'Approval returns to the terminal',
    description: 'The response travels back through the gateway and the terminal confirms the payment at the counter.',
  },
]

const ICONS: Record<string, LucideIcon> = {
  tap: CreditCard,
  terminal: MonitorSmartphone,
  network: RadioTower,
  gateway: Route,
  bank: Landmark,
  approved: BadgeCheck,
}

const KEYPAD = (
  <span className="fv-pos-keys" aria-hidden="true">
    {Array.from({ length: 8 }, (_, index) => (
      <i key={index} />
    ))}
    <i className="is-gold" />
  </span>
)

const VISUALS: Record<string, ReactNode> = {
  tap: (
    <span className="fv-tap">
      <span className="fv-tap-ripple" aria-hidden="true" />
      <span className="fv-card" aria-hidden="true">
        <span className="fv-card-chip" />
        <span className="fv-card-brand">ILS PAY</span>
        <span className="fv-card-num">•••• 4029</span>
      </span>
      <span className="fv-tap-waves" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </span>
  ),
  terminal: (
    <span className="fv-pos" aria-hidden="true">
      <span className="fv-pos-screen">
        <small>Amount</small>
        <strong>₹249</strong>
        <span className="fv-pos-bar">
          <i />
        </span>
      </span>
      {KEYPAD}
      <span className="fv-pos-brand">ILS POS</span>
    </span>
  ),
  network: (
    <span className="fv-tower">
      <span className="fv-tower-body" aria-hidden="true">
        <span className="fv-tower-waves">
          <i />
          <i />
          <i />
        </span>
        <span className="fv-tower-mast" />
        <span className="fv-tower-strut fv-tower-strut--l" />
        <span className="fv-tower-strut fv-tower-strut--r" />
        <span className="fv-tower-bar fv-tower-bar--1" />
        <span className="fv-tower-bar fv-tower-bar--2" />
        <span className="fv-tower-bar fv-tower-bar--3" />
        <span className="fv-tower-tip" />
      </span>
      <span className="fv-tag">
        <i aria-hidden="true" />
        GPRS · IP
      </span>
    </span>
  ),
  gateway: (
    <span className="fv-gateway">
      <span className="fv-panel-head">
        <i aria-hidden="true" />
        ILS gateway
      </span>
      <span className="fv-gateway-row">
        <b>Multi-brand POS</b>
        <em>GPRS · IP in</em>
      </span>
      <span className="fv-gateway-bus" aria-hidden="true">
        <span />
      </span>
      <span className="fv-gateway-row fv-gateway-row--out">
        <b>Payment systems</b>
        <em>Routed out</em>
      </span>
    </span>
  ),
  bank: (
    <span className="fv-bank" aria-hidden="true">
      <span className="fv-bank-roof" />
      <span className="fv-bank-cols">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="fv-bank-base" />
      <span className="fv-bank-coin">₹</span>
    </span>
  ),
  approved: (
    <span className="fv-receipt">
      <span className="fv-receipt-check" aria-hidden="true">
        <i />
      </span>
      <strong>Payment approved</strong>
      <span className="fv-receipt-amount">₹249</span>
      <span className="fv-receipt-rows" aria-hidden="true">
        <span>
          <small>Status</small>
          <b>Success</b>
        </span>
        <span>
          <small>Route</small>
          <b>ILS gateway</b>
        </span>
      </span>
      <span className="fv-receipt-tear" aria-hidden="true" />
    </span>
  ),
}

export function PosFlow() {
  return (
    <SolutionFlow
      steps={STEPS}
      icons={ICONS}
      visuals={VISUALS}
      liveLabel="Live transaction flow"
      chipLabel="₹249 · Card"
      progressLabel="POS transaction journey steps"
      listLabel="Card payment to payment system steps"
    />
  )
}
