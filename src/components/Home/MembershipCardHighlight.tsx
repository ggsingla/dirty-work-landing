'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Mrs_Saint_Delafield } from 'next/font/google'
import Tilt from 'react-parallax-tilt'
import Logo, { LogoMark } from '@/components/Logo'
import { BRAND } from '@/constant/brand'
import { Check, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '../ui/button'
import MembershipStamp from './MembershipStamp'

const signature = Mrs_Saint_Delafield({ weight: '400', subsets: ['latin'], preload: false })

const memberBenefits = [
  { text: '$10 off every pickup', highlight: true },
  { text: 'First 20 lbs included, every time', short: 'First 20 lbs included' },
  { text: 'First dibs on pickup slots, plus priority support', short: 'First dibs on pickups' },
  { text: 'Members-only offers', desktopOnly: true },
  { text: 'Cancel anytime, no guilt trip', short: 'Cancel anytime' },
]

const CardFace = ({ back, hidden, children }: { back?: boolean; hidden: boolean; children: ReactNode }) => (
  <div
    aria-hidden={hidden}
    className={cn(
      'absolute inset-0 overflow-hidden rounded-xl bg-primary bg-linear-to-br from-primary-foreground/15 via-transparent to-foreground/30 text-primary-foreground backface-hidden',
      'shadow-[0_0_0_1px_hsl(var(--primary-foreground)/0.14),0_calc(1.5rem*var(--k,1))_calc(2.4rem*var(--k,1))_calc(-0.7rem*var(--k,1))_hsl(var(--foreground)/0.6)]',
      back && 'rotate-y-180'
    )}
  >
    {!back && (
      <LogoMark className="absolute -top-3 -right-8 h-64 w-72 -rotate-12 opacity-10 transition-transform duration-700 ease-out group-hover:scale-105" />
    )}
    {children}
    <div
      className={cn(
        'absolute inset-0 bg-[radial-gradient(circle_at_var(--glare-at)_var(--glare-y,0%),hsl(var(--primary-foreground)/0.34),transparent_62%)] opacity-0 transition-opacity duration-600 ease-[ease] group-hover:opacity-100',
        back ? '[--glare-at:calc(100%_-_var(--glare-x,50%))]' : '[--glare-at:var(--glare-x,50%)]'
      )}
    />
    <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-primary-foreground/20" />
  </div>
)

const MemberCard = () => {
  const [flipped, setFlipped] = useState(false)
  const [peek, setPeek] = useState<'waiting' | 'playing' | 'done'>('waiting')
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (peek !== 'waiting' || !cardRef.current) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setPeek('playing'), {
      threshold: 1,
    })
    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [peek])

  return (
    <div
      ref={cardRef}
      onPointerMove={({ currentTarget, clientX, clientY }) => {
        const { left, top, width, height } = currentTarget.getBoundingClientRect()
        currentTarget.style.setProperty('--glare-x', `${((clientX - left) / width) * 100}%`)
        currentTarget.style.setProperty('--glare-y', `${((clientY - top) / height) * 100}%`)
      }}
      className="group relative h-55 w-full"
    >
      <div
        className={cn(
          'absolute inset-0 transition-transform duration-700 ease-in-out transform-3d motion-reduce:animate-none motion-reduce:transition-none',
          peek === 'playing' && 'animate-peek'
        )}
        style={{ transform: `perspective(1200px) rotateY(${flipped ? 180 : 0}deg)` }}
      >
        <CardFace hidden={flipped}>
          <div className="relative flex h-full flex-col justify-between p-5 whitespace-nowrap sm:p-6">
            <div className="flex items-center gap-3">
              <Logo className="rounded-[26%] ring-2 ring-primary-foreground/20" />
              <span className="font-heading text-2xl font-bold tracking-wide">{BRAND.name}</span>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-xs uppercase tracking-wider opacity-70">Member</div>
                <div className="text-lg font-medium tracking-wide">Sam Sudsworth</div>
              </div>
              <div className="flex items-end justify-between gap-2 text-sm sm:text-base">
                <div>
                  <div className="text-xs uppercase tracking-wider opacity-70">Member Since</div>
                  <div>January 2024</div>
                </div>
                <div className="text-right">
                  <div className="text-xs uppercase tracking-wider opacity-70">Status</div>
                  <div className="font-semibold tracking-wide sm:text-lg">{BRAND.membership}</div>
                </div>
              </div>
            </div>
          </div>
        </CardFace>

        <CardFace back hidden={!flipped}>
          <div className="relative flex h-full flex-col justify-between pt-5 pb-5 whitespace-nowrap">
            <div className="h-10 bg-foreground" />
            <div className="px-5 sm:px-6">
              <div className="mb-1.5 text-xs opacity-70">Signed with clean hands</div>
              <div className="flex h-10 items-center justify-between rounded-[5px] bg-background bg-[repeating-linear-gradient(-45deg,transparent_0_5px,hsl(var(--primary)/0.1)_5px_6px)] text-foreground">
                <span
                  className={cn(
                    signature.className,
                    'translate-y-1.5 -rotate-3 pl-3 text-[calc(2.125rem*var(--k,1))] leading-none min-[375px]:text-[calc(2.5rem*var(--k,1))] sm:pl-4 sm:text-[calc(2.875rem*var(--k,1))]'
                  )}
                >
                  Sam Sudsworth
                </span>
                <span className="flex h-full items-center rounded-r-[5px] bg-background px-2.5 text-xs tabular-nums sm:px-3 sm:text-sm">
                  No. 0142
                </span>
              </div>
            </div>
            <div className="flex items-end justify-between gap-3 px-5 sm:px-6">
              <div className="text-xs min-[375px]:text-sm">
                <p className="font-semibold">Found this card?</p>
                <p className="opacity-80">Leave it by the door. We do pickups.</p>
              </div>
              <LogoMark className="h-8 w-9 shrink-0" />
            </div>
          </div>
        </CardFace>
      </div>

      <button
        type="button"
        aria-label="Flip the member card"
        aria-pressed={flipped}
        onClick={() => {
          setPeek('done')
          setFlipped(!flipped)
        }}
        className="absolute inset-0 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
      />
    </div>
  )
}

const MembershipCardHighlight = () => {
  return (
    <section
      id="membership"
      className="relative isolate mt-[clamp(84px,9vw,130px)] scroll-mt-[calc(4rem+clamp(56px,6vw,88px)+1.5rem)] overflow-x-clip before:absolute before:inset-x-[-9%] before:inset-y-0 before:-z-1 before:rounded-[50%_50%_0_0/clamp(44px,9vw,150px)_clamp(44px,9vw,150px)_0_0] before:bg-envelope"
    >
      <div className="relative top-[clamp(-88px,-6vw,-56px)] z-1 mx-auto mb-[clamp(-150px,-9vw,-60px)] w-[min(100%-32px,640px)] rounded-t-[6px] bg-card px-5 pt-6 pb-[58px] text-card-foreground shadow-[0_0_0_1px_hsl(var(--border)),0_24px_50px_-10px_hsl(var(--foreground)/0.45)] sm:px-11 sm:pt-8 sm:pb-18 lg:w-[min(100%-48px,1060px)] lg:px-14 lg:pt-11 lg:pb-[162px] min-[75rem]:w-[min(100%-32px,1060px)]">
        <MembershipStamp className="absolute top-2 right-2.5 w-[98px] rotate-2 overflow-visible min-[21.875rem]:top-2.5 min-[21.875rem]:w-29 sm:top-6 sm:right-7 sm:w-54 lg:top-[34px] lg:right-11 lg:w-71" />

        <h2 className="mb-4 max-w-[5.6em] text-[length:clamp(40px,5.7vw,76px)] leading-[0.96] font-extrabold tracking-[-0.035em] min-[28.75rem]:max-w-[7.6em] sm:mt-3 sm:mb-6 sm:max-w-[8em]">
          Join the {BRAND.membership}
        </h2>
        <div className="space-y-2 text-lg text-pretty lg:max-w-[410px] min-[1200px]:max-w-[460px]">
          <p className="max-lg:hidden">Dear laundry hater,</p>
          <p className="max-lg:hidden">
            Here&apos;s your card. Flip it over, wave it about, show it to people who still do their own washing.
          </p>
          <p className="max-w-[24em] text-balance lg:hidden">
            You get a card. Your laundry gets cheaper. One small monthly fee, no catch.
          </p>
        </div>

        <div className="mx-[-26px] mt-[18px] mb-[16px] member-card-scale sm:mx-auto sm:mt-[22px] sm:mb-[20px] sm:w-[23.75rem] sm:rotate-2 lg:absolute lg:top-[270px] lg:right-0 lg:m-0 lg:w-[calc(23.75rem*var(--k))] lg:rotate-4 lg:[--k:1.0625] min-[75rem]:top-[252px] min-[75rem]:right-[-68px] min-[75rem]:[--k:1.375]">
          <Tilt
            className="mx-auto w-95 max-w-full"
            tiltMaxAngleX={12}
            tiltMaxAngleY={12}
            perspective={2000}
            scale={1.04}
            transitionSpeed={2000}
          >
            <MemberCard />
          </Tilt>
          <p className="mt-[14px] text-center text-[15px] text-muted-foreground lg:mt-[22px]">Go on, flip it over.</p>
        </div>

        <div className="lg:mt-[18px] lg:max-w-[410px] min-[1200px]:max-w-[460px]">
          <p className="text-lg max-lg:hidden">It gets you:</p>
          <ul className="mb-3.5 min-[460px]:max-lg:grid min-[460px]:max-lg:grid-cols-2 min-[460px]:max-lg:gap-x-4 lg:mt-2 lg:mb-[22px]">
            {memberBenefits.map(({ text, short, highlight, desktopOnly }) => (
              <li
                key={text}
                className={cn(
                  'flex gap-3 py-1.5 text-lg leading-[1.4] text-balance min-[460px]:max-sm:gap-[9px] min-[460px]:max-sm:text-base sm:py-2',
                  desktopOnly && 'max-lg:hidden'
                )}
              >
                <span className="mt-px flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                  <Check aria-hidden="true" className="h-[13px] w-[13px]" strokeWidth={3.2} />
                </span>
                <span className={cn(short && 'max-lg:hidden')}>
                  {highlight ? (
                    <mark className="-mx-[0.22em] rounded-[3px] bg-highlight px-[0.22em] font-semibold text-highlight-foreground">
                      {text}
                    </mark>
                  ) : (
                    text
                  )}
                </span>
                {short && <span className="lg:hidden">{short}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative z-2 bg-primary pb-[clamp(48px,5vw,72px)] text-primary-foreground">
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-[calc(100%-3px)] left-[-8px] h-[clamp(44px,8vw,120px)] w-[calc(100%+16px)] fill-primary drop-shadow-[0_-5px_7px_hsl(var(--foreground)/0.22)] [clip-path:inset(-30px_0_0_0)]"
        >
          <path d="M0 0 L430 82 Q500 96 570 82 L1000 0 V100 H0Z" />
        </svg>
        <div className="container grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 pt-[22px] sm:flex sm:justify-center sm:gap-7 sm:pt-[clamp(28px,3vw,44px)] lg:gap-[clamp(24px,3.4vw,48px)]">
          <div className="flex gap-0.5 whitespace-nowrap max-[399px]:flex-col min-[400px]:items-baseline min-[400px]:gap-2">
            <span className="font-heading text-[44px] leading-none font-extrabold tracking-[-0.03em] tabular-nums sm:text-[56px]">$9.99</span>
            <span className="sm:text-lg">a month</span>
          </div>
          <p className="leading-[1.45] text-pretty max-sm:col-span-2 max-sm:row-start-2 sm:max-w-[27ch] sm:text-lg sm:leading-[1.45] lg:max-w-[35ch]">
            Pickups drop from $35 to <span className="font-bold text-highlight">$25</span>, so it pays for itself with
            your first bag each month.
          </p>
          <Button
            size="lg"
            className="group h-12 bg-background px-[22px] text-base font-semibold text-foreground shadow-lg hover:bg-card focus-visible:ring-3 focus-visible:ring-primary-foreground sm:px-[30px]"
          >
            Join the club
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default MembershipCardHighlight
