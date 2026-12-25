import type { ReactNode, SVGProps } from 'react'

/**
 * Filled versions of Lucide's coffee, flower-2, dumbbell and hand-heart.
 * Shapes take the text color. Gaps inside them are drawn in `--cut`, which should match what is behind the icon.
 */
const FilledIcon = ({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    overflow="visible"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
)

export const CoffeeIcon = (props: SVGProps<SVGSVGElement>) => (
  <FilledIcon {...props}>
    <path fill="none" d="M6 2v2M10 2v2M14 2v2M17 9h1a4 4 0 0 1 0 8h-1.5" />
    <path d="M4 8h12a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1" />
  </FilledIcon>
)

export const FlowerIcon = (props: SVGProps<SVGSVGElement>) => (
  <FilledIcon {...props}>
    <path fill="none" d="M12 13v9" />
    <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5" />
    <path d="M12 5a3 3 0 1 1 3 3 3 3 0 1 1-3 3 3 3 0 1 1-3-3 3 3 0 1 1 3-3" />
    <circle cx="12" cy="8" r="2" fill="var(--cut)" stroke="none" />
  </FilledIcon>
)

export const DumbbellIcon = (props: SVGProps<SVGSVGElement>) => (
  <FilledIcon {...props}>
    <g transform="rotate(-45 12 12)" stroke="none">
      <rect x="-1" y="10.9" width="3" height="2.2" rx="1" />
      <rect x="1" y="7.3" width="3.2" height="9.4" rx="1.5" />
      <rect x="5.2" y="4.8" width="4" height="14.4" rx="1.7" />
      <rect x="8" y="10.7" width="8" height="2.6" />
      <rect x="14.8" y="4.8" width="4" height="14.4" rx="1.7" />
      <rect x="19.8" y="7.3" width="3.2" height="9.4" rx="1.5" />
      <rect x="22" y="10.9" width="3" height="2.2" rx="1" />
    </g>
  </FilledIcon>
)

export const HandHeartIcon = (props: SVGProps<SVGSVGElement>) => (
  <FilledIcon {...props}>
    <path d="M3 16l6.6-5.4c.3-.4.8-.6 1.4-.6h2a2 2 0 0 1 1.5 3.2l4.55-3.71a1 1 0 0 1 2.35 2.71l-4.6 4.4c-.7.8-1.7 1.2-2.8 1.2h-4c-.6 0-1.1.2-1.4.6L7 20z" />
    <path fill="none" d="m2 15 6 6" />
    <path
      stroke="var(--cut)"
      strokeWidth="4.5"
      d="M16 11.2l3.5-3.25C20.196 7.3 21 6.35 21 5.25a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.25c0 1.2.802 2.248 1.5 2.946z"
    />
    <path d="M16 10.7l3.5-3.25C20.196 6.8 21 6 21 5a2.5 2.5 0 0 0-4.797-1.387.276.276 0 0 1-.406 0A2.5 2.5 0 0 0 11 5c0 1.1.802 1.9 1.5 2.6z" />
  </FilledIcon>
)
