'use client'

import { useCallback, useReducer } from 'react'
import { clients as defaultClients, SIMULATION_CLIENT_ID, SIMULATION_POST, type RadarClient } from '@/data/clients'

// ─── SVG geometry ─────────────────────────────────────────────────────────────
// viewBox 500×500 gives 75px clearance on every side for labels
const CX     = 250
const CY     = 250
const R_MAX  = 170
const RINGS  = [R_MAX * 0.33, R_MAX * 0.66, R_MAX]

const SECTORS: { id: string; label: string; midDeg: number }[] = [
  { id: 'orcamento',     label: 'Orçamento\ne dívidas',  midDeg: -60  },
  { id: 'reserva',       label: 'Reserva\ne metas',       midDeg: 0    },
  { id: 'investimentos', label: 'Investimentos',          midDeg: 60   },
  { id: 'aposentadoria', label: 'Aposentadoria',          midDeg: 120  },
  { id: 'protecao',      label: 'Proteção\ne seguros',    midDeg: 180  },
  { id: 'tributos',      label: 'Tributos\ne sucessão',   midDeg: 240  },
]

const DIVIDERS = [-90, -30, 30, 90, 150, 210]

const p2 = (n: number) => Math.round(n * 100) / 100

const sectorIndex: Record<string, number> = {}
SECTORS.forEach((s, i) => { sectorIndex[s.id] = i })

function clientJitter(id: number) { return (id * 13) % 21 - 10 }

function clientPoint(client: RadarClient) {
  const idx    = sectorIndex[client.sector] ?? 0
  const midDeg = SECTORS[idx].midDeg
  const angle  = (midDeg + clientJitter(client.id)) * (Math.PI / 180)
  const r      = client.urgency * R_MAX
  return { x: p2(CX + r * Math.cos(angle)), y: p2(CY + r * Math.sin(angle)) }
}

function urgencyColor(urgency: number) {
  if (urgency < 0.35) return '#d4553a'
  if (urgency < 0.70) return '#e0a030'
  return '#3fbf8f'
}

function urgencyLabel(urgency: number) {
  if (urgency < 0.35) return 'Agir hoje'
  if (urgency < 0.70) return 'Atenção esta semana'
  return 'Em dia'
}

function sectorLabelPos(midDeg: number) {
  const r = (midDeg * Math.PI) / 180
  return { x: p2(CX + (R_MAX + 44) * Math.cos(r)), y: p2(CY + (R_MAX + 44) * Math.sin(r)) }
}

function sectorLine(angleDeg: number) {
  const r = angleDeg * (Math.PI / 180)
  return { x2: p2(CX + R_MAX * Math.cos(r)), y2: p2(CY + R_MAX * Math.sin(r)) }
}

// Thin arc slice for smooth comet tail gradient
function thinSlicePath(r: number, startDeg: number, endDeg: number) {
  const a1 = startDeg * (Math.PI / 180)
  const a2 = endDeg   * (Math.PI / 180)
  const x1 = p2(CX + r * Math.cos(a1))
  const y1 = p2(CY + r * Math.sin(a1))
  const x2 = p2(CX + r * Math.cos(a2))
  const y2 = p2(CY + r * Math.sin(a2))
  return `M ${CX},${CY} L ${x1},${y1} A ${r},${r} 0 0,0 ${x2},${y2} Z`
}

// ─── State ────────────────────────────────────────────────────────────────────

type SimPhase = 'idle' | 'processing' | 'done'

interface RadarState {
  clientData:   RadarClient[]
  selected:     number | null
  activeFilter: string | null
  simPhase:     SimPhase
  simText:      string
}

type Action =
  | { type: 'SELECT';   id: number | null }
  | { type: 'FILTER';   sector: string | null }
  | { type: 'SIM_START' }
  | { type: 'SIM_TYPE'; text: string }
  | { type: 'SIM_DONE' }
  | { type: 'SIM_RESET' }

function reducer(state: RadarState, action: Action): RadarState {
  switch (action.type) {
    case 'SELECT':    return { ...state, selected: action.id }
    case 'FILTER':    return { ...state, activeFilter: action.sector }
    case 'SIM_START': return { ...state, simPhase: 'processing', simText: '' }
    case 'SIM_TYPE':  return { ...state, simText: action.text }
    case 'SIM_DONE': {
      const updated = state.clientData.map((c) =>
        c.id === SIMULATION_CLIENT_ID
          ? { ...c, urgency: SIMULATION_POST.urgency, reason: SIMULATION_POST.reason, action: SIMULATION_POST.action }
          : c
      )
      return { ...state, simPhase: 'done', clientData: updated, selected: SIMULATION_CLIENT_ID }
    }
    case 'SIM_RESET':
      return { ...state, simPhase: 'idle', simText: '', clientData: defaultClients, selected: null }
    default: return state
  }
}

const TRANSCRIPTION_LINES = [
  'Processando transcrição…',
  'Carlos D.: "Meu salário foi reduzido este mês…"',
  'Carlos D.: "Estou com parcelas em atraso."',
  'Identificando necessidades…',
  'Atualizando posição no radar.',
]

// ─── Component ────────────────────────────────────────────────────────────────

interface ClientRadarProps {
  mode: 'compact' | 'full'
}

export function ClientRadar({ mode }: ClientRadarProps) {
  const [state, dispatch] = useReducer(reducer, {
    clientData:   defaultClients,
    selected:     null,
    activeFilter: null,
    simPhase:     'idle',
    simText:      '',
  })

  const { clientData, selected, activeFilter, simPhase, simText } = state

  const startSim = useCallback(async () => {
    dispatch({ type: 'SIM_START' })
    let full = ''
    for (const line of TRANSCRIPTION_LINES) {
      full += (full ? '\n' : '') + line
      dispatch({ type: 'SIM_TYPE', text: full })
      await new Promise((r) => setTimeout(r, 420))
    }
    await new Promise((r) => setTimeout(r, 300))
    dispatch({ type: 'SIM_DONE' })
  }, [])

  const handlePointKey = (e: React.KeyboardEvent, id: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      dispatch({ type: 'SELECT', id: selected === id ? null : id })
    }
  }

  const selectedClient = clientData.find((c) => c.id === selected) ?? null
  const sortedClients  = [...clientData].sort((a, b) => a.urgency - b.urgency)
  const isCompact      = mode === 'compact'

  // ─── SVG ──────────────────────────────────────────────────────────────────

  const radarSvg = (
    <svg
      viewBox="0 0 500 500"
      width="100%"
      height="100%"
      role={isCompact ? 'img' : 'application'}
      aria-label={
        isCompact
          ? 'Radar ilustrativo de clientes'
          : 'Radar interativo de clientes. Use Tab para navegar pelos pontos e Enter para ver detalhes.'
      }
      style={{ display: 'block' }}
    >
      <defs>
        {/* Dark radial background */}
        <radialGradient id="radar-bg-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#152f28" />
          <stop offset="100%" stopColor="#07160f" />
        </radialGradient>

        {/* Subtle glow for rings and sweep line */}
        <filter id="radar-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Stronger glow for client dots */}
        <filter id="dot-glow" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Background circle ── */}
      <circle cx={CX} cy={CY} r={CX - 8} fill="url(#radar-bg-grad)" />

      {/* ── Sector dividers ── */}
      {DIVIDERS.map((deg) => {
        const { x2, y2 } = sectorLine(deg)
        return (
          <line
            key={deg}
            x1={CX} y1={CY} x2={x2} y2={y2}
            stroke="#3fbf8f" strokeWidth="0.75" strokeOpacity="0.18"
          />
        )
      })}

      {/* ── Concentric rings ── */}
      {RINGS.map((r, i) => (
        <circle
          key={r}
          cx={CX} cy={CY} r={r}
          fill="none"
          stroke="#3fbf8f"
          strokeWidth={i === RINGS.length - 1 ? 1.5 : 1}
          strokeOpacity={i === RINGS.length - 1 ? 0.4 : 0.25}
          filter="url(#radar-glow)"
        />
      ))}

      {/* ── Sector labels — full mode only ── */}
      {!isCompact && SECTORS.map((s) => {
        const pos   = sectorLabelPos(s.midDeg)
        const lines = s.label.split('\n')
        return (
          <text
            key={s.id}
            x={pos.x} y={pos.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="10.5"
            fill="#f6f2e9"
            fillOpacity="0.5"
            className="pointer-events-none select-none"
          >
            {lines.map((l, i) => (
              <tspan key={i} x={pos.x} dy={i === 0 ? 0 : 14}>
                {l}
              </tspan>
            ))}
          </text>
        )
      })}

      {/* ── Sweep animation ── */}
      <g className="radar-sweep-group" aria-hidden="true">
        {/* Comet tail — 20 thin slices for smooth gradient */}
        {Array.from({ length: 20 }, (_, i) => {
          const step    = 90 / 20
          const start   = -i * step
          const end     = -(i + 1) * step
          const opacity = Math.round(0.18 * (1 - i / 20) * 1000) / 1000
          return <path key={i} d={thinSlicePath(R_MAX, start, end)} fill="#3fbf8f" fillOpacity={opacity} />
        })}
        {/* Sweep line */}
        <line
          x1={CX} y1={CY}
          x2={CX + R_MAX} y2={CY}
          stroke="#3fbf8f" strokeWidth="1.5" strokeOpacity="0.9"
          filter="url(#radar-glow)"
        />
        {/* Bright dot at the tip */}
        <circle
          cx={CX + R_MAX} cy={CY} r="3"
          fill="#3fbf8f" fillOpacity="0.95"
          filter="url(#radar-glow)"
        />
      </g>

      {/* ── Client points ── */}
      {clientData.map((client) => {
        const pos      = clientPoint(client)
        const color    = urgencyColor(client.urgency)
        const dimmed   = activeFilter !== null && activeFilter !== client.sector
        const isSel    = selected === client.id
        const isUrgent = client.urgency < 0.35

        return (
          <g
            key={client.id}
            transform={`translate(${pos.x}, ${pos.y})`}
            style={{
              transition: 'transform 1s ease',
              opacity:    dimmed ? 0.12 : 1,
              cursor:     isCompact ? 'default' : 'pointer',
            }}
            tabIndex={isCompact ? undefined : 0}
            role={isCompact ? undefined : 'button'}
            aria-label={isCompact ? undefined : `${client.name} — ${urgencyLabel(client.urgency)}`}
            aria-pressed={isCompact ? undefined : isSel}
            onClick={isCompact ? undefined : () =>
              dispatch({ type: 'SELECT', id: selected === client.id ? null : client.id })
            }
            onKeyDown={isCompact ? undefined : (e) => handlePointKey(e, client.id)}
          >
            {/* Outer aura — expands when selected */}
            <circle
              r={isSel && !isCompact ? 15 : 10}
              fill={color}
              fillOpacity={isSel && !isCompact ? 0.3 : 0.14}
              filter="url(#dot-glow)"
            />
            {/* Mid ring */}
            <circle r={5.5} fill={color} fillOpacity="0.55" />
            {/* Bright core */}
            <circle
              r={3}
              fill={color}
              className={isUrgent && !isCompact ? 'radar-pulse' : ''}
            />
          </g>
        )
      })}

      {/* ── SR-only list ── */}
      {!isCompact && (
        <foreignObject x="0" y="0" width="1" height="1" style={{ overflow: 'hidden' }}>
          <ul aria-label="Lista de clientes ordenados por urgência">
            {sortedClients.map((c) => (
              <li key={c.id}>{c.name}: {urgencyLabel(c.urgency)}. {c.reason}</li>
            ))}
          </ul>
        </foreignObject>
      )}
    </svg>
  )

  // ─── Compact mode ─────────────────────────────────────────────────────────

  if (isCompact) {
    return (
      <div className="w-full max-w-[260px] aspect-square">
        {radarSvg}
      </div>
    )
  }

  // ─── Full mode ────────────────────────────────────────────────────────────

  return (
    <div className="w-full">
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center" role="group" aria-label="Filtrar por setor">
        <button
          onClick={() => dispatch({ type: 'FILTER', sector: null })}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green ${
            activeFilter === null
              ? 'bg-radar-green text-forest'
              : 'bg-sand text-ink hover:bg-sand/80'
          }`}
        >
          Todos
        </button>
        {SECTORS.map((s) => (
          <button
            key={s.id}
            onClick={() =>
              dispatch({ type: 'FILTER', sector: activeFilter === s.id ? null : s.id })
            }
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green ${
              activeFilter === s.id
                ? 'bg-radar-green text-forest'
                : 'bg-sand text-ink hover:bg-sand/80'
            }`}
          >
            {s.label.replace('\n', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Radar SVG */}
        <div className="w-full">
          <p className="text-xs text-ink/40 mb-2 text-center">
            Demonstração com dados fictícios
          </p>
          <div className="aspect-square w-full">
            {radarSvg}
          </div>
        </div>

        {/* Detail panel */}
        <div className="min-w-0 flex flex-col gap-5 lg:pt-8">
          {/* Legend */}
          <div className="flex flex-wrap gap-5 text-xs text-ink/70">
            {[
              { color: '#d4553a', label: 'Agir hoje' },
              { color: '#e0a030', label: 'Atenção esta semana' },
              { color: '#3fbf8f', label: 'Em dia' },
            ].map(({ color, label }) => (
              <span key={label} className="flex items-center gap-2">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: color }}
                  aria-hidden="true"
                />
                {label}
              </span>
            ))}
          </div>

          {/* Client card */}
          {selectedClient ? (
            <div
              key={selectedClient.id}
              className="animate-in bg-white rounded-2xl p-6 border border-sand shadow-sm"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <p className="font-medium text-ink text-base">{selectedClient.name}</p>
                  <p className="text-xs text-ink/50 mt-0.5">
                    {SECTORS.find((s) => s.id === selectedClient.sector)?.label.replace('\n', ' ')}
                  </p>
                </div>
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0"
                  style={{
                    background: urgencyColor(selectedClient.urgency) + '22',
                    color:      urgencyColor(selectedClient.urgency),
                  }}
                >
                  {urgencyLabel(selectedClient.urgency)}
                </span>
              </div>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs font-medium text-ink/40 uppercase tracking-widest mb-1.5">
                    Por que está aqui
                  </p>
                  <p className="text-ink/80 leading-relaxed">{selectedClient.reason}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink/40 uppercase tracking-widest mb-1.5">
                    Próxima ação sugerida
                  </p>
                  <p className="text-ink/80 leading-relaxed">{selectedClient.action}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-sand/40 rounded-2xl p-6 border border-sand text-sm text-ink/40 text-center leading-relaxed">
              Clique em um ponto para ver<br />os detalhes do cliente
            </div>
          )}

          {/* Simulation */}
          {simPhase === 'idle' && (
            <button
              onClick={startSim}
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-green-mid text-offwhite rounded-xl hover:bg-green-mid/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green"
            >
              Simular uma reunião
            </button>
          )}

          {simPhase === 'processing' && (
            <div className="bg-forest/5 border border-forest/10 rounded-xl p-4 text-xs font-mono text-ink/70 whitespace-pre-line leading-relaxed">
              {simText}
              <span className="animate-pulse">▋</span>
            </div>
          )}

          {simPhase === 'done' && (
            <button
              onClick={() => dispatch({ type: 'SIM_RESET' })}
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium border border-ink/20 text-ink/70 rounded-xl hover:bg-ink/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green"
            >
              Reiniciar demo
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
