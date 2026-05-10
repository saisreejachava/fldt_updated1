import type { ReactNode } from 'react'
import '../../styles/footer-animatic.css'

type Bld = { x: number; w: number; h: number; step?: boolean }

const SKYLINE: Bld[] = [
  { x: 16, w: 34, h: 52 },
  { x: 52, w: 42, h: 86 },
  { x: 96, w: 36, h: 62 },
  { x: 134, w: 48, h: 102, step: true },
  { x: 184, w: 32, h: 56 },
  { x: 218, w: 46, h: 94 },
  { x: 266, w: 38, h: 70 },
  { x: 306, w: 52, h: 108, step: true },
  { x: 360, w: 34, h: 58 },
  { x: 396, w: 44, h: 88 },
  { x: 442, w: 40, h: 74 },
  { x: 484, w: 36, h: 60 },
  { x: 522, w: 50, h: 96 },
  { x: 574, w: 32, h: 54 },
  { x: 608, w: 40, h: 78 },
  { x: 650, w: 38, h: 66 },
]

const HORIZON = 168
const YEAR = new Date().getFullYear()

/** topY = y-coordinate of the top edge of the lit window block */
function windowsForBuilding(x: number, w: number, h: number, bi: number, topY?: number) {
  const pad = 3
  const cellW = 5
  const cellH = 5
  const gap = 1.5
  const cols = Math.max(1, Math.floor((w - pad * 2) / (cellW + gap)))
  const rows = Math.max(1, Math.floor((h - pad * 2) / (cellH + gap)))
  const blockTop = topY ?? HORIZON - h
  const nodes: ReactNode[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + pad + c * (cellW + gap)
      const wy = blockTop + pad + r * (cellH + gap)
      const hash = (r * cols + c + bi * 7) % 11
      if (hash === 0 || hash === 5) {
        nodes.push(
          <rect
            key={`d-${r}-${c}`}
            x={wx}
            y={wy}
            width={cellW}
            height={cellH}
            rx={0.5}
            fill="#03060f"
            opacity={0.92}
          />,
        )
        continue
      }
      const mod = (r + c + bi * 3) % 8
      const warm = hash % 4 === 1 ? '#fff7d6' : hash % 4 === 2 ? '#ffe066' : '#c9b896'
      nodes.push(
        <rect
          key={`l-${r}-${c}`}
          className={`footer-animatic__win footer-animatic__win--${mod}`}
          x={wx}
          y={wy}
          width={cellW}
          height={cellH}
          rx={0.5}
          fill={warm}
        />,
      )
    }
  }
  return <g>{nodes}</g>
}

function SkylineBuilding(b: Bld & { bi: number }) {
  const { x, w, h, step, bi } = b
  const baseY = HORIZON - h
  return (
    <g>
      <rect
        x={x}
        y={baseY}
        width={w}
        height={h}
        fill="#080d18"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth={0.4}
      />
      {step ? (
        <rect
          x={x + w * 0.15}
          y={baseY - 14}
          width={w * 0.45}
          height={14}
          fill="#0a1020"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={0.35}
        />
      ) : null}
      {windowsForBuilding(x, w, h, bi)}
      {step
        ? windowsForBuilding(x + w * 0.15, w * 0.45, 12, bi + 20, baseY - 14)
        : null}
    </g>
  )
}

/** Isometric wireframe cube centered at (cx, cy); s = scale */
function WireCube({
  cx,
  cy,
  s,
  className,
  strokeMain,
  strokeAlt,
}: {
  cx: number
  cy: number
  s: number
  className?: string
  strokeMain: string
  strokeAlt: string
}) {
  const dx = 22 * s
  const dy = 12 * s
  const h = 38 * s
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <g className={className}>
        <path
          fill="none"
          stroke={strokeMain}
          strokeWidth={1.1 * s}
          opacity={0.9}
          d={`M 0 ${-dy} L ${dx} ${-2 * dy} L ${2 * dx} ${-dy} L ${dx} 0 Z`}
        />
        <path
          fill="rgba(0,240,255,0.04)"
          stroke={strokeMain}
          strokeWidth={0.95 * s}
          opacity={0.85}
          d={`M ${dx} ${-2 * dy} L ${dx} ${-2 * dy - h} L ${2 * dx} ${-dy - h} L ${2 * dx} ${-dy}`}
        />
        <path
          fill="none"
          stroke={strokeAlt}
          strokeWidth={0.85 * s}
          opacity={0.75}
          d={`M 0 ${-dy} L 0 ${-dy - h} L ${dx} ${-2 * dy - h} L ${dx} ${-2 * dy}`}
        />
        <path
          fill="none"
          stroke={strokeMain}
          strokeWidth={0.8 * s}
          opacity={0.55}
          d={`M 0 ${-dy - h} L ${dx} ${-2 * dy - h} L ${2 * dx} ${-dy - h}`}
        />
      </g>
    </g>
  )
}

/**
 * Night skyline + coastal water (left) and digital-twin wireframe corridor (right).
 * Motion is scoped to this footer band only.
 */
export function FooterAnimatic() {
  const tallestFull = SKYLINE.reduce(
    (a, b) => (b.h + (b.step ? 14 : 0) > a.h + (a.step ? 14 : 0) ? b : a),
    SKYLINE[0],
  )
  const tH = tallestFull.h + (tallestFull.step ? 14 : 0)
  const beaconX = tallestFull.x + tallestFull.w / 2
  const beaconY = HORIZON - tH - 4

  const stars = Array.from({ length: 48 }, (_, i) => ({
    x: 12 + (i * 73) % 640,
    y: 8 + (i * 47 + 13 * (i % 5)) % 95,
    r: 0.6 + (i % 3) * 0.35,
    d: i % 9,
  }))

  return (
    <div className="footer-animatic" aria-hidden>
      <svg
        className="footer-animatic__svg"
        viewBox="0 0 1200 320"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="fa-night-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050510" />
            <stop offset="55%" stopColor="#12102a" />
            <stop offset="100%" stopColor="#1a1538" />
          </linearGradient>
          <radialGradient id="fa-moon" cx="82%" cy="38%" r="35%">
            <stop offset="0%" stopColor="#f4a742" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#c084fc" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fa-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070f22" />
            <stop offset="100%" stopColor="#040812" />
          </linearGradient>
          <linearGradient id="fa-twin-panel" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#060d1a" stopOpacity="0.25" />
            <stop offset="35%" stopColor="#070d18" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#050a14" stopOpacity="0.92" />
          </linearGradient>
          <filter id="fa-cyan-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="1200" height="320" fill="url(#fa-night-sky)" />
        <rect width="1200" height="318" fill="url(#fa-moon)" />

        {stars.map((s, i) => (
          <circle
            key={`st-${i}`}
            className={`footer-animatic__star footer-animatic__star--${s.d}`}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#f0f4ff"
            opacity={0.5 + (i % 4) * 0.12}
          />
        ))}

        {/* Digital twin zone (right) — under skyline in z */}
        <rect x="560" y="0" width="660" height="320" fill="url(#fa-twin-panel)" />

        {/* Perspective grid */}
        <g
          className="footer-animatic__persp-grid"
          fill="none"
          stroke="#00f0ff"
          strokeWidth="0.55"
          opacity="0.35"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={`pv-${i}`}
              x1={720 + i * 52}
              y1="320"
              x2={920 + i * 28}
              y2="115"
            />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line
              key={`ph-${i}`}
              x1="620"
              y1={160 + i * 28}
              x2="1180"
              y2={140 + i * 26}
            />
          ))}
        </g>

        <g
          className="footer-animatic__hex"
          fill="none"
          stroke="#00f0ff"
          strokeWidth="0.85"
          opacity="0.55"
          transform="translate(620, 128)"
        >
          <path d="M 20 36 L 36 28 L 52 36 L 52 52 L 36 60 L 20 52 Z" />
          <path d="M 56 40 L 72 32 L 88 40 L 88 56 L 72 64 L 56 56 Z" />
          <path d="M 38 66 L 54 58 L 70 66 L 70 82 L 54 90 L 38 82 Z" />
        </g>

        <path
          className="footer-animatic__data-arc"
          fill="none"
          stroke="#00f0ff"
          strokeWidth="1.15"
          strokeDasharray="8 12"
          strokeLinecap="round"
          opacity="0.42"
          d="M 620 92 Q 840 42 1040 78 T 1180 48"
        />

        <g filter="url(#fa-cyan-glow)">
          <WireCube
            className="footer-animatic__cube footer-animatic__cube--a"
            cx={758}
            cy={248}
            s={0.65}
            strokeMain="#22d3ee"
            strokeAlt="#fb923c"
          />
          <WireCube
            className="footer-animatic__cube footer-animatic__cube--b"
            cx={902}
            cy={232}
            s={0.85}
            strokeMain="#fb923c"
            strokeAlt="#22d3ee"
          />
          <WireCube
            className="footer-animatic__cube footer-animatic__cube--c"
            cx={1068}
            cy={212}
            s={1.05}
            strokeMain="#a78bfa"
            strokeAlt="#22d3ee"
          />
        </g>

        <circle
          className="footer-animatic__node footer-animatic__inner-node"
          cx="848"
          cy="196"
          r="4"
          fill="#fb923c"
        />
        <circle className="footer-animatic__node footer-animatic__node--d" cx="972" cy="168" r="3.5" fill="#22d3ee" />
        <circle className="footer-animatic__node footer-animatic__node--t" cx="1090" cy="148" r="3" fill="#a78bfa" />

        {/* Skyline */}
        <rect
          x="0"
          y={HORIZON}
          width="740"
          height={320 - HORIZON}
          fill="url(#fa-water)"
        />
        <line
          x1="0"
          y1={HORIZON}
          x2="740"
          y2={HORIZON}
          stroke="rgba(0,240,255,0.15)"
          strokeWidth="1"
        />

        {SKYLINE.map((b, i) => (
          <SkylineBuilding key={`b-${b.x}`} {...b} bi={i} />
        ))}

        <circle className="footer-animatic__beacon" cx={beaconX} cy={beaconY} r="3" fill="#ef4444" />

        {/* Water band detail + boats */}
        <g opacity="0.35" stroke="rgba(0,240,255,0.25)" strokeWidth="0.6" fill="none">
          <path d="M 0 228 Q 180 224 360 228 T 720 228" />
          <path d="M 0 248 Q 200 244 400 248 T 720 246" />
        </g>

        <g className="footer-animatic__boat footer-animatic__boat--a" transform="translate(0,0)">
          <path d="M 40 242 L 52 238 L 64 242 L 62 248 L 42 248 Z" fill="#0c1424" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />
          <circle cx="56" cy="241" r="1.6" fill="#22c55e" />
          <circle cx="47" cy="241" r="1.6" fill="#ef4444" />
        </g>
        <g className="footer-animatic__boat footer-animatic__boat--b">
          <path d="M 280 254 L 298 248 L 318 254 L 314 262 L 284 262 Z" fill="#0c1424" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />
          <circle cx="308" cy="252" r="1.8" fill="#22c55e" />
          <circle cx="292" cy="252" r="1.8" fill="#ef4444" />
        </g>
        <g className="footer-animatic__boat footer-animatic__boat--c">
          <path d="M 520 236 L 532 232 L 546 236 L 544 242 L 522 242 Z" fill="#0c1424" stroke="rgba(255,255,255,0.07)" strokeWidth="0.35" />
          <circle cx="540" cy="239" r="1.4" fill="#22c55e" />
          <circle cx="528" cy="239" r="1.4" fill="#ef4444" />
        </g>

        <text
          transform={`translate(1182, ${HORIZON + 36}) rotate(-90)`}
          textAnchor="start"
          fill="rgba(255,255,255,0.45)"
          fontSize="11"
          fontWeight="600"
          letterSpacing="0.42em"
          fontFamily="Inter, system-ui, sans-serif"
        >
          {`FLORIDA DIGITAL TWIN · ${YEAR}`}
        </text>

        <text
          x="24"
          y="312"
          fill="rgba(255,255,255,0.28)"
          fontSize="9"
          letterSpacing="0.32em"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
        >
          LIVE SKY · AUTO-CYCLING
        </text>

        <text
          x="720"
          y="308"
          textAnchor="middle"
          fill="rgba(255,255,255,0.22)"
          fontSize="8"
          letterSpacing="0.2em"
          fontFamily="Inter, system-ui, sans-serif"
        >
          DATA MESH · GEOSPATIAL TWIN
        </text>
      </svg>
    </div>
  )
}
