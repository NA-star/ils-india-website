'use client'

import type { ReactNode } from 'react'
import {
  BadgeCheck,
  IndianRupee,
  QrCode as QrCodeIcon,
  RadioTower,
  Server,
  Volume2,
  type LucideIcon,
} from 'lucide-react'
import { SolutionFlow, type SolutionFlowStep } from '@/components/solution-flow'

type StepKey = 'scan' | 'pay' | 'txn' | 'server' | 'mqtt' | 'sound'

const STEPS: SolutionFlowStep[] = [
  {
    key: 'scan',
    label: 'Scan QR',
    meta: 'Customer',
    title: 'Customer scans the QR',
    description: 'At the counter, the customer opens any UPI app and scans the ILS QR code.',
  },
  {
    key: 'pay',
    label: 'UPI payment',
    meta: 'Pays ₹249',
    title: 'Customer pays ₹249',
    description: 'The amount is entered and the UPI PIN confirms the payment.',
  },
  {
    key: 'txn',
    label: 'Transaction',
    meta: 'Confirmed',
    title: 'Payment confirmed',
    description: 'The UPI transaction completes and the payment confirmation is generated.',
  },
  {
    key: 'server',
    label: 'ILS server',
    meta: 'Receives',
    title: 'ILS server receives the payment',
    description: 'The payment confirmation reaches the ILS server.',
  },
  {
    key: 'mqtt',
    label: 'MQTT',
    meta: 'Publishes',
    title: 'Confirmation published to MQTT',
    description: 'The server publishes the payment event to the MQTT broker.',
  },
  {
    key: 'sound',
    label: 'Sound box',
    meta: 'Announces',
    title: 'Sound box announces the payment',
    description: 'The connected cloud sound box receives the message and announces the payment aloud.',
  },
]

const ICONS: Record<string, LucideIcon> = {
  scan: QrCodeIcon,
  pay: IndianRupee,
  txn: BadgeCheck,
  server: Server,
  mqtt: RadioTower,
  sound: Volume2,
}

const QR_CELLS: Array<[number, number]> = (() => {
  const size = 21
  const finders: Array<[number, number]> = [
    [0, 0],
    [0, 14],
    [14, 0],
  ]
  const cells: Array<[number, number]> = []
  const inFinderZone = (row: number, col: number) =>
    finders.some(([fr, fc]) => row >= fr - 1 && row <= fr + 8 && col >= fc - 1 && col <= fc + 8)
  const isFinderModule = (row: number, col: number) =>
    finders.some(([fr, fc]) => {
      if (row < fr || row > fr + 6 || col < fc || col > fc + 6) return false
      const y = row - fr
      const x = col - fc
      return y === 0 || y === 6 || x === 0 || x === 6 || (y >= 2 && y <= 4 && x >= 2 && x <= 4)
    })
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (inFinderZone(row, col)) {
        if (isFinderModule(row, col)) cells.push([col, row])
        continue
      }
      const isTiming = row === 6 || col === 6
      const dark = isTiming ? (row + col) % 2 === 0 : (row * 29 + col * 53 + row * col * 7) % 11 < 5
      if (dark) cells.push([col, row])
    }
  }
  return cells
})()

function QrCode() {
  return (
    <svg className="sb-qr" viewBox="-1 -1 23 23" shapeRendering="crispEdges" aria-hidden="true">
      {QR_CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  )
}

function PhoneFrame({ dark = false, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <span className={dark ? 'sb-phone sb-phone--dark' : 'sb-phone'}>
      <span className="sb-phone-screen">
        <span className="sb-status">
          <span>4:12</span>
          <i aria-hidden="true" />
        </span>
        {children}
      </span>
      <span className="sb-phone-notch" aria-hidden="true" />
    </span>
  )
}

function StepVisual({ stepKey }: { stepKey: StepKey }) {
  if (stepKey === 'scan') {
    return (
      <PhoneFrame dark>
        <span className="sb-camera">
          <span className="sb-camera-hint">Scan QR to pay</span>
          <span className="sb-qr-card">
            <QrCode />
            <span className="sb-scan-line" aria-hidden="true" />
          </span>
          <span className="sb-camera-foot">Any UPI app</span>
        </span>
      </PhoneFrame>
    )
  }

  if (stepKey === 'pay') {
    return (
      <PhoneFrame>
        <span className="sb-pay-screen">
          <span className="sb-payee">
            <span className="sb-payee-avatar" aria-hidden="true">
              IS
            </span>
            <span className="sb-payee-copy">
              <small>Paying</small>
              <strong>ILS Store</strong>
            </span>
          </span>
          <span className="sb-pay-amount">
            <small>₹</small>249
          </span>
          <span className="sb-pay-note">Counter payment · UPI</span>
          <span className="sb-pin" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="sb-pay-button">Pay ₹249</span>
        </span>
      </PhoneFrame>
    )
  }

  if (stepKey === 'txn') {
    return (
      <PhoneFrame>
        <span className="sb-txn-screen">
          <span className="sb-txn-check" aria-hidden="true">
            <i />
          </span>
          <strong>Payment successful</strong>
          <span className="sb-txn-amount">₹249</span>
          <span className="sb-txn-to">Paid to ILS Store</span>
          <span className="sb-txn-rows">
            <span>
              <small>UTR</small>
              <b>4029 1188 4521</b>
            </span>
            <span>
              <small>Time</small>
              <b>4:12 PM</b>
            </span>
          </span>
        </span>
      </PhoneFrame>
    )
  }

  if (stepKey === 'server') {
    return (
      <span className="sb-rack" aria-hidden="true">
        <span className="sb-rack-top">
          <i />
          <i />
          <i />
        </span>
        <span className="sb-rack-unit">
          <span className="sb-rack-vents" />
          <b />
        </span>
        <span className="sb-rack-unit">
          <span className="sb-rack-vents" />
          <b />
        </span>
        <span className="sb-rack-unit">
          <span className="sb-rack-vents" />
          <b />
        </span>
        <span className="sb-rack-brand">ILS SERVER</span>
      </span>
    )
  }

  if (stepKey === 'mqtt') {
    return (
      <span className="sb-broker" aria-hidden="true">
        <span className="sb-broker-head">
          <i />
          MQTT broker
        </span>
        <span className="sb-broker-topic">ils/upi/confirm</span>
        <span className="sb-broker-payload">{'{ "amount": 249, "status": "SUCCESS" }'}</span>
        <span className="sb-broker-foot">
          <span>QoS 1</span>
          <span>published</span>
        </span>
      </span>
    )
  }

  return (
    <span className="sb-sound">
      <span className="sb-bubble" aria-hidden="true">
        <small>UPI</small>
        <strong>₹249 received</strong>
      </span>
      <span className="sb-box" aria-hidden="true">
        <span className="sb-box-led" />
        <span className="sb-box-grille" />
        <span className="sb-box-brand">ILS</span>
      </span>
      <span className="sb-sound-waves" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </span>
  )
}

const VISUALS: Record<string, ReactNode> = {
  scan: <StepVisual stepKey="scan" />,
  pay: <StepVisual stepKey="pay" />,
  txn: <StepVisual stepKey="txn" />,
  server: <StepVisual stepKey="server" />,
  mqtt: <StepVisual stepKey="mqtt" />,
  sound: <StepVisual stepKey="sound" />,
}

export function SoundboxFlow() {
  return (
    <SolutionFlow
      steps={STEPS}
      icons={ICONS}
      visuals={VISUALS}
      liveLabel="Live payment flow"
      chipLabel="₹249 · UPI"
      progressLabel="Payment journey steps"
      listLabel="UPI payment to sound box steps"
    />
  )
}
