import { LogoMark } from '@/components/Logo'

const POSTMARK_WAVES = [56, 68, 80, 92]

/** The postage stamp and postmark in the corner of the membership letter. */
const MembershipStamp = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 256 156" aria-hidden="true" className={className}>
    <defs>
      {/* Bites round holes out of the paper's edge */}
      <mask id="stamp-perforation">
        <rect
          x="140"
          y="8"
          width="110"
          height="140"
          fill="#fff"
          stroke="#000"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeDasharray="0 10"
        />
      </mask>
      <path id="postmark-top" d="M22.5 76a37.5 37.5 0 0 1 75 0" />
      <path id="postmark-bottom" d="M18 76a42 42 0 0 0 84 0" />
    </defs>

    <g className="drop-shadow-[0_2px_3px_hsl(var(--foreground)/0.3)]">
      <rect x="140" y="8" width="110" height="140" className="fill-background" mask="url(#stamp-perforation)" />
    </g>
    <rect x="149" y="17" width="92" height="122" rx="3" className="fill-sky" />
    <image href="/hero/towels.webp" x="157" y="42" width="76" height="62" />
    <g transform="translate(155 21) scale(.22)" className="text-primary">
      <LogoMark width="100" height="90" />
    </g>
    <g className="fill-primary font-heading font-bold" textAnchor="middle" fontSize="13">
      <text x="195" y="120">
        First-class
      </text>
      <text x="195" y="133">
        wash
      </text>
    </g>

    <g opacity=".5">
      <g className="stroke-foreground" fill="none" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="60" cy="76" r="48" />
        <circle cx="60" cy="76" r="31" />
        {POSTMARK_WAVES.map((y) => (
          <path key={y} d={`M108 ${y}q11-9 22 0t22 0 22 0 22 0 22 0 22 0`} />
        ))}
      </g>
      <g className="fill-foreground font-bold" textAnchor="middle" fontSize="12.5">
        <text fontSize="10.5" letterSpacing=".4">
          <textPath href="#postmark-top" startOffset="50%">
            Austin &amp; Houston
          </textPath>
        </text>
        <text fontSize="10.5" letterSpacing=".4">
          <textPath href="#postmark-bottom" startOffset="50%">
            Texas
          </textPath>
        </text>
        <text x="60" y="74">
          Picked
        </text>
        <text x="60" y="87">
          up
        </text>
      </g>
    </g>
  </svg>
)

export default MembershipStamp
