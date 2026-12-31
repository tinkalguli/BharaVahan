import { SteeringWheelGraphic } from './SteeringWheelArt'

export function HeroWheelBackdrop() {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-20 z-0 h-[min(760px,92vh)] w-[min(760px,120vw)] -translate-x-1/2 opacity-[0.09] dark:opacity-[0.12]"
      aria-hidden
    >
      <SteeringWheelGraphic className="h-full w-full" variant="watermark" />
    </div>
  )
}