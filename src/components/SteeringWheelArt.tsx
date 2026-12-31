import type { SVGAttributes } from 'react'
import { useId } from 'react'

export const STEERING_WHEEL_VIEWBOX = '0 0 512 512'

const CX = 256
const CY = 256

type SteeringWheelGraphicProps = {
  className?: string
  /** Slightly softer contrast for large hero watermark */
  variant?: 'default' | 'watermark'
  svgProps?: SVGAttributes<SVGSVGElement>
}

function SteeringWheelLayers({ id }: { id: string }) {
  const rimGrad = `${id}-rim-grad`
  const spokeGrad = `${id}-spoke-grad`
  const hubGrad = `${id}-hub-grad`
  const hornGrad = `${id}-horn-grad`

  const spoke = (fill: string) => (
    <path
      d="M -20 68 L 20 68 L 32 188 L -32 188 Z"
      fill={fill}
      stroke="#0a0a0a"
      strokeWidth="4"
      strokeLinejoin="round"
    />
  )

  return (
    <>
      <defs>
        <linearGradient id={rimGrad} x1="256" y1="24" x2="256" y2="488" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4b4b4f" />
          <stop offset="22%" stopColor="#2a2a2e" />
          <stop offset="55%" stopColor="#1a1a1d" />
          <stop offset="100%" stopColor="#0f0f11" />
        </linearGradient>
        <linearGradient id={spokeGrad} x1="0" y1="68" x2="0" y2="188" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="45%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#5b21b6" />
        </linearGradient>
        <radialGradient id={hubGrad} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(256 250) scale(58)">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4c1d95" />
        </radialGradient>
        <radialGradient id={hornGrad} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(256 254) scale(22)">
          <stop offset="0%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#3b0764" />
        </radialGradient>
      </defs>

      {/* Leather rim — outer band */}
      <path
        d={`M${CX} 18a238 238 0 1 1-.02 0v52a186 186 0 1 0 .02 0V18z`}
        fill={`url(#${rimGrad})`}
        stroke="#0a0a0a"
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Spokes — 3-arm layout (recognizable at small sizes) */}
      <g transform={`translate(${CX} ${CY})`}>
        <g transform="rotate(90)">
          {spoke('#1c1c1f')}
          <path d="M -8 78 L 8 78 L 12 120 L -12 120 Z" fill="#d4d4d8" opacity="0.55" />
        </g>
        <g transform="rotate(210)">
          {spoke(`url(#${spokeGrad})`)}
          <path d="M -8 78 L 8 78 L 12 120 L -12 120 Z" fill="#ddd6fe" opacity="0.55" />
        </g>
        <g transform="rotate(330)">
          {spoke(`url(#${spokeGrad})`)}
          <path d="M -8 78 L 8 78 L 12 120 L -12 120 Z" fill="#ddd6fe" opacity="0.55" />
        </g>
      </g>

      {/* Thumb pads where spokes meet rim */}
      <g transform={`translate(${CX} ${CY})`}>
        <g transform="rotate(210) translate(0 198)">
          <rect x="-22" y="-18" width="44" height="36" rx="10" fill="#7c3aed" stroke="#0a0a0a" strokeWidth="3" />
        </g>
        <g transform="rotate(330) translate(0 198)">
          <rect x="-22" y="-18" width="44" height="36" rx="10" fill="#7c3aed" stroke="#0a0a0a" strokeWidth="3" />
        </g>
        <g transform="rotate(90) translate(0 198)">
          <rect x="-26" y="-16" width="52" height="32" rx="10" fill="#27272a" stroke="#0a0a0a" strokeWidth="3" />
        </g>
      </g>

      {/* Airbag / horn hub */}
      <circle cx={CX} cy={CY} r="66" fill={`url(#${hubGrad})`} stroke="#0a0a0a" strokeWidth="5" />
      <circle cx={CX} cy={CY} r="50" fill="#18181b" stroke="#3f3f46" strokeWidth="3" />
      <circle cx={CX} cy={CY} r="34" fill="#0a0a0a" stroke="#27272a" strokeWidth="2" />
      <circle cx={CX} cy={CY} r="22" fill={`url(#${hornGrad})`} stroke="#0a0a0a" strokeWidth="3" />
      <ellipse cx={CX} cy={CY + 8} rx="12" ry="6" fill="#000" opacity="0.35" />

      {/* Center bolts */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <circle
          key={deg}
          cx={CX + 42 * Math.cos((deg * Math.PI) / 180)}
          cy={CY + 42 * Math.sin((deg * Math.PI) / 180)}
          r="4"
          fill="#3f3f46"
          stroke="#0a0a0a"
          strokeWidth="1.5"
        />
      ))}
    </>
  )
}

/** Realistic 3-spoke wheel — logo, favicon, and hero watermark. */
export function SteeringWheelGraphic({
  className,
  variant = 'default',
  svgProps,
}: SteeringWheelGraphicProps) {
  const reactId = useId().replace(/:/g, '')
  const wm = variant === 'watermark'

  return (
    <svg
      className={className}
      viewBox={STEERING_WHEEL_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      style={wm ? { filter: 'saturate(0.85) contrast(0.95)' } : undefined}
      {...svgProps}
    >
      <SteeringWheelLayers id={reactId} />
    </svg>
  )
}