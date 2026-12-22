'use client'

import type { ReactNode } from 'react'
import {
  Cpu,
  Layers3,
  Power,
  RadioTower,
  SlidersHorizontal,
  Wifi,
  type LucideIcon,
} from 'lucide-react'
import { SolutionFlow, type SolutionFlowStep } from '@/components/solution-flow'

const STEPS: SolutionFlowStep[] = [
  {
    key: 'device',
    label: 'Field device',
    meta: 'Switches on',
    title: 'A device powers on at the counter',
    description: 'A POS terminal or cloud sound box is switched on where it operates, at a shop counter or field location.',
  },
  {
    key: 'sim',
    label: 'Managed SIM',
    meta: 'Identifies',
    title: 'The managed SIM identifies the device',
    description: 'The SIM provided and managed by ILS identifies the device to the mobile network.',
  },
  {
    key: 'networks',
    label: 'Telecom networks',
    meta: 'Attaches',
    title: 'Network is matched to the site',
    description:
      'Access is coordinated across multiple telecom networks, so the device attaches to the network available at its location.',
  },
  {
    key: 'session',
    label: 'Data session',
    meta: 'Connects',
    title: 'A machine-to-machine session opens',
    description: 'A mobile data session links the device to the payment or management systems it needs.',
  },
  {
    key: 'fleet',
    label: 'Connected fleet',
    meta: 'POS & sound boxes',
    title: 'Devices across sites stay connected',
    description: 'POS terminals and cloud sound boxes across locations hold their connection over mobile data.',
  },
  {
    key: 'managed',
    label: 'Managed service',
    meta: 'ILS',
    title: 'SIMs and networks managed together',
    description: 'ILS keeps managed SIMs, telecom network arrangements, and service plans organised as the deployment changes.',
  },
]

const ICONS: Record<string, LucideIcon> = {
  device: Power,
  sim: Cpu,
  networks: RadioTower,
  session: Wifi,
  fleet: Layers3,
  managed: SlidersHorizontal,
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
  device: (
    <span className="fv-device">
      <span className="fv-device-ring" aria-hidden="true" />
      <span className="fv-pos" aria-hidden="true">
        <span className="fv-pos-screen">
          <small>Field device</small>
          <strong>POS</strong>
          <span className="fv-pos-status">
            <i />
            Online
          </span>
        </span>
        {KEYPAD}
        <span className="fv-pos-brand">ILS DEVICE</span>
      </span>
    </span>
  ),
  sim: (
    <span className="fv-sim">
      <span className="fv-sim-ping" aria-hidden="true" />
      <span className="fv-sim-card" aria-hidden="true">
        <span className="fv-sim-chip" />
        <strong>ILS</strong>
        <small>M2M SIM</small>
      </span>
    </span>
  ),
  networks: (
    <span className="fv-towers">
      <span className="fv-towers-row" aria-hidden="true">
        <span className="fv-minitower fv-minitower--a">
          <span className="fv-tower-waves">
            <i />
            <i />
          </span>
          <span className="fv-minitower-tip" />
          <span className="fv-minitower-mast" />
        </span>
        <span className="fv-minitower fv-minitower--b">
          <span className="fv-tower-waves">
            <i />
            <i />
            <i />
          </span>
          <span className="fv-minitower-tip" />
          <span className="fv-minitower-mast" />
        </span>
        <span className="fv-minitower fv-minitower--c">
          <span className="fv-tower-waves">
            <i />
            <i />
          </span>
          <span className="fv-minitower-tip" />
          <span className="fv-minitower-mast" />
        </span>
      </span>
      <span className="fv-tag">
        <i aria-hidden="true" />
        Multiple networks
      </span>
    </span>
  ),
  session: (
    <span className="fv-session">
      <span className="fv-panel-head">
        <i aria-hidden="true" />
        M2M data session
      </span>
      <span className="fv-session-path" aria-hidden="true">
        <span className="fv-session-chip">Device</span>
        <span className="fv-session-wire">
          <span />
        </span>
        <span className="fv-session-chip fv-session-chip--gold">Cloud</span>
      </span>
      <span className="fv-session-foot">
        <span>Encrypted</span>
        <span>Mobile data</span>
      </span>
    </span>
  ),
  fleet: (
    <span className="fv-fleet">
      <span className="fv-fleet-item">
        <span className="fv-signal" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="fv-pos fv-pos--mini" aria-hidden="true">
          <span className="fv-pos-screen">
            <strong>POS</strong>
          </span>
          <span className="fv-pos-keys">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="fv-pos-dot" />
        </span>
        <small>POS terminals</small>
      </span>
      <span className="fv-fleet-item">
        <span className="fv-signal" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="fv-minibox" aria-hidden="true">
          <span className="fv-minibox-grille" />
          <span className="fv-minibox-led" />
        </span>
        <small>Sound boxes</small>
      </span>
    </span>
  ),
  managed: (
    <span className="fv-manage">
      <span className="fv-panel-head">
        <i aria-hidden="true" />
        ILS M2M control
      </span>
      <span className="fv-manage-row">
        <i aria-hidden="true" />
        <b>Managed SIMs</b>
        <em>Active</em>
      </span>
      <span className="fv-manage-row">
        <i aria-hidden="true" />
        <b>Telecom networks</b>
        <em>Coordinated</em>
      </span>
      <span className="fv-manage-row">
        <i aria-hidden="true" />
        <b>Service plans</b>
        <em>Scoped</em>
      </span>
    </span>
  ),
}

export function SimIotFlow() {
  return (
    <SolutionFlow
      steps={STEPS}
      icons={ICONS}
      visuals={VISUALS}
      liveLabel="Live connectivity flow"
      chipLabel="POS · Sound box · SIM"
      progressLabel="IoT connectivity journey steps"
      listLabel="Field device connectivity steps"
    />
  )
}
