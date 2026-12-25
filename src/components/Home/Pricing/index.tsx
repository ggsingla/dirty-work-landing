'use client'

import { Check } from 'lucide-react'
import { useState } from 'react'
import { Slider } from '@/components/ui/slider'
import { BRAND } from '@/constant/brand'
import { calculateExtraCharge } from '@/lib/priceCalculatorUtils'
import PlanCard from './PlanCard'
import LaundryBasket from './PriceCalculator/LaundryBasket'

const BASE_PRICE = 35
const MEMBER_PRICE = 25
const INCLUDED_WEIGHT = 20
const MIN_WEIGHT = 5
const MAX_WEIGHT = 100
const WEIGHT_MARKS = [MIN_WEIGHT, INCLUDED_WEIGHT, 40, 60, 80, MAX_WEIGHT]

const EVERY_WASH = [
  'Same-day service',
  'Back in less than 4 hours',
  'Free pickup and delivery',
  `First ${INCLUDED_WEIGHT} lbs`
]

// The slider's 20px thumb stays inside the track, so marks shift by up to half its width to line up with it
const markPosition = (weight: number) => {
  const progress = (weight - MIN_WEIGHT) / (MAX_WEIGHT - MIN_WEIGHT)
  return `calc(${progress * 100}% + ${10 - progress * 20}px)`
}

const Pricing = () => {
  const [weight, setWeight] = useState(INCLUDED_WEIGHT)

  const extraWeight = Math.max(0, weight - INCLUDED_WEIGHT)
  const extraCharge = calculateExtraCharge(extraWeight)

  const breakdown = (basePrice: number) => [
    { label: `First ${INCLUDED_WEIGHT} lbs`, price: basePrice },
    // Always there, so the cards keep their height while sliding
    { label: extraWeight ? `${extraWeight} lbs extra` : 'Extra weight', price: extraCharge }
  ]

  return (
    <section id="pricing" className="container scroll-mt-10 py-12 md:scroll-mt-0 md:py-24">
      <div className="rounded-[28px] bg-card p-3 shadow-xl ring-1 shadow-foreground/5 ring-border/70 md:rounded-[36px] md:p-5">
        {/* The basket sits right above the slider on phones, so both stay in view while sliding */}
        <div className="grid lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-10">
          <div className="px-3 pt-5 lg:px-0 lg:pt-7">
            <h2 className="text-3xl leading-[1.1] font-bold text-balance md:text-4xl md:leading-[1.1] lg:text-[2.75rem]">
              Dirty laundry, <span className="whitespace-nowrap text-primary">clean pricing</span>
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">Slide to match your pile. We&apos;ll do the math too.</p>
          </div>

          <div className="mt-5 mb-6 flex items-end justify-center overflow-hidden rounded-[18px] bg-accent/60 md:rounded-[22px] lg:-order-1 lg:row-span-2 lg:my-0">
            <div className="flex w-[74%] max-w-[300px] justify-center lg:w-full lg:max-w-none">
              <LaundryBasket weight={weight} />
            </div>
          </div>

          <div className="flex flex-col lg:pt-7">
            <div className="px-3 lg:px-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-medium">Your pile</span>
                <output className="font-heading text-[2rem] leading-none font-bold text-primary tabular-nums lg:text-[2.5rem]">
                  {weight} lbs
                </output>
              </div>
              <Slider
                aria-label="Your pile, in pounds"
                value={[weight]}
                onValueChange={([value]) => setWeight(value)}
                min={MIN_WEIGHT}
                max={MAX_WEIGHT}
                step={5}
                className="mt-4 mb-3"
              />
              <div aria-hidden="true" className="relative h-9 text-xs text-muted-foreground">
                {WEIGHT_MARKS.map((mark) => (
                  <span
                    key={mark}
                    className="absolute flex -translate-x-1/2 flex-col items-center gap-1"
                    style={{ left: markPosition(mark) }}
                  >
                    <span>|</span>
                    {mark}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-x-3 gap-y-6 sm:grid-cols-2 lg:mt-auto lg:pt-9">
              <PlanCard
                name="One-off wash"
                price={BASE_PRICE + extraCharge}
                terms="per pickup"
                breakdown={breakdown(BASE_PRICE)}
                perk="No membership, no strings"
                action="Schedule a pickup"
              />
              <PlanCard
                featured
                name={BRAND.membership}
                price={MEMBER_PRICE + extraCharge}
                terms="per pickup + $9.99/month"
                breakdown={breakdown(MEMBER_PRICE)}
                perk="Priority support and pickup"
                action="Join the club"
                badge={`Save $${BASE_PRICE - MEMBER_PRICE} per pickup`}
              />
            </div>
          </div>
        </div>

        {/* As wide as the panel, so it shares its edges with the basket and the cards above */}
        <div className="mt-3 rounded-[18px] bg-accent/60 p-[18px] md:mt-5 md:rounded-[22px] md:px-6 md:py-5 min-[1100px]:flex min-[1100px]:items-center min-[1100px]:justify-between min-[1100px]:gap-8">
          <h3 className="text-lg font-semibold whitespace-nowrap">Every wash includes</h3>
          <ul className="mt-2.5 grid gap-x-5 gap-y-2 sm:grid-cols-2 lg:flex lg:justify-between lg:gap-4 min-[1100px]:mt-0 min-[1100px]:max-w-[800px] min-[1100px]:flex-1">
            {EVERY_WASH.map((item) => (
              <li key={item} className="flex items-center gap-2.5 leading-snug lg:whitespace-nowrap">
                <Check aria-hidden="true" className="size-[18px] shrink-0 text-primary" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Pricing
