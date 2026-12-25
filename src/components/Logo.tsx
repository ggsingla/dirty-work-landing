import type { SVGProps } from 'react'
import { cn } from '@/lib/utils'

const Strokes = () => (
  <>
    <path
      d="M36 47C30 39 10 41 10 58C10 74 30 76 36 60V17V60C36 74 53 78 57 60L59 46L61 60C65 78 84 76 89 44"
      strokeWidth="10.500"
    />
    <path d="M22 72V89M74 72V83" strokeWidth="5.500" />
  </>
)

/** The "dw" on its own, in the current text color. */
export const LogoMark = ({ className, ...props }: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 7 100 90"
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Strokes />
  </svg>
)

/** Brand mark: "dw" finger-drawn in the grime. Keep in sync with src/app/icon.svg. */
const Logo = ({ className, inverted }: { className?: string; inverted?: boolean }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={cn('h-8 w-8 shrink-0', className)}>
    <rect width="100" height="100" rx="26" className={inverted ? 'fill-primary-foreground' : 'fill-primary'} />
    <g
      transform="translate(10.400 8.400) scale(.8)"
      className={inverted ? 'stroke-primary' : 'stroke-primary-foreground'}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Strokes />
    </g>
  </svg>
)

export default Logo
