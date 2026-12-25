'use client'

import { useState, type ReactNode } from 'react'
import { Mrs_Saint_Delafield } from 'next/font/google'
import Tilt from 'react-parallax-tilt'
import Logo, { LogoMark } from '@/components/Logo'
import { BRAND } from '@/constant/brand'
import { Check, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '../ui/button'

const signature = Mrs_Saint_Delafield({ weight: '400', subsets: ['latin'], preload: false })

const memberBenefits = [
  '$10 off every pickup',
  'First 20 lbs included, every time',
  'First dibs on pickup slots, plus priority support',
  'Members-only offers',
  'Cancel anytime, no guilt trip',
]

const CardFace = ({ back, hidden, children }: { back?: boolean; hidden: boolean; children: ReactNode }) => (
  <div
    aria-hidden={hidden}
    className={cn(
      'absolute inset-0 overflow-hidden rounded-xl bg-primary bg-linear-to-br from-primary-foreground/15 via-transparent to-foreground/30 text-primary-foreground shadow-2xl backface-hidden',
      back && 'rotate-y-180'
    )}
  >
    {!back && (
      <LogoMark className="absolute -top-3 -right-8 h-64 w-72 -rotate-12 opacity-10 transition-transform duration-700 ease-out group-hover:scale-105" />
    )}
    {children}
    <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-primary-foreground/20" />
  </div>
)

const MemberCard = () => {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="group relative h-[220px] w-full">
      <div
        className="absolute inset-0 transition-transform duration-700 ease-in-out transform-3d motion-reduce:transition-none"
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
                    'translate-y-1.5 -rotate-3 pl-3 text-[2.125rem] leading-none min-[375px]:text-[2.5rem] sm:pl-4 sm:text-[2.875rem]'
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
        onClick={() => setFlipped(!flipped)}
        className="absolute inset-0 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      />
    </div>
  )
}

const MembershipCardHighlight = () => {
  return (
    <section id="membership" className="container scroll-mt-10 py-12 md:scroll-mt-0 md:py-24">
      <div className="grid grid-cols-1 gap-10 md:gap-16 lg:grid-cols-2 lg:items-center">
        {/* Benefits Side */}
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">
              Join the <span className="text-primary">{BRAND.membership}</span>
            </h2>
          </div>

          <div className="space-y-4 md:space-y-6">
            {memberBenefits.map((benefit, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-lg">{benefit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-4xl font-bold text-primary">$9.99</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Pickups drop from $35 to $25, so membership pays for itself with your first bag each month.
            </p>
          </div>

          <Button size="lg" className="group">
            Join the club
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Card Side */}
        <div className="flex-1 flex flex-col gap-6 justify-center items-center sm:py-12 sm:bg-accent/40 sm:rounded-2xl h-full">
          <Tilt
            className="w-[380px] max-w-full"
            glareEnable={true}
            glareMaxOpacity={0.4}
            glareBorderRadius="10px"
            glareColor="#ffffff"
            glarePosition="all"
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={2000}
            scale={1.05}
            transitionSpeed={2000}
          >
            <MemberCard />
          </Tilt>
          <p className="text-sm text-muted-foreground">Go on, flip it over.</p>
        </div>
      </div>
    </section>
  )
}

export default MembershipCardHighlight