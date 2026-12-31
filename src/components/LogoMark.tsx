import { SteeringWheelGraphic } from './SteeringWheelArt'

type LogoMarkProps = {
  className?: string
}

/** Sports steering wheel mark — same art as hero background, scaled via className. */
export function LogoMark({ className = 'h-10 w-10' }: LogoMarkProps) {
  return <SteeringWheelGraphic className={className} svgProps={{ 'aria-hidden': true }} />
}