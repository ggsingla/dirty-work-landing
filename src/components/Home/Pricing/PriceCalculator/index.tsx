'use client'

import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { useState } from 'react'
import { BRAND } from '@/constant/brand'
import { calculateExtraCharge } from '@/lib/priceCalculatorUtils'
import LaundryBasket from './LaundryBasket'

const BASE_PRICE = 35
const MEMBER_PRICE = 25
const MIN_WEIGHT = 5
const MAX_WEIGHT = 100
const WEIGHT_MARKS = [MIN_WEIGHT, 20, 40, 60, 80, MAX_WEIGHT]

// The slider's 20px thumb stays inside the track, so marks shift by up to half its width to line up with it
const markPosition = (weight: number) => {
  const progress = (weight - MIN_WEIGHT) / (MAX_WEIGHT - MIN_WEIGHT)
  return `calc(${progress * 100}% + ${10 - progress * 20}px)`
}

const pileRemark = (weight: number) => {
  if (weight < 10) return 'Barely a pile'
  if (weight <= 20) return 'A normal week'
  if (weight <= 40) return 'Two normal weeks'
  if (weight <= 60) return 'Been busy?'
  if (weight <= 80) return 'We see you'
  return 'No judgment'
}

const PriceCalculator = () => {

  const [selectedWeight, setSelectedWeight] = useState(20)

  const extraCharge = calculateExtraCharge(Math.max(0, selectedWeight - 20))
  const regularPrice = BASE_PRICE + extraCharge
  const memberPrice = MEMBER_PRICE + extraCharge
  return (
    <Card className="mt-8 border-muted-foreground/20">
      <CardContent className="p-4 sm:p-8">
        {/* The basket sits right above the slider on phones, so both stay in view while sliding */}
        <div className="grid gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8">
          <div className="order-1 flex justify-center self-center overflow-hidden rounded-xl bg-accent/40 px-4 lg:order-none lg:row-span-2">
            <LaundryBasket weight={selectedWeight} />
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-3">How big is the pile?</h3>
            <p className="text-muted-foreground">
              Pickups start at {MIN_WEIGHT} lbs, and the first 20 are included. The next 20 are $1 per lb, the 20 after that $1.50, and anything more is $2.
            </p>
          </div>

          <div className="order-2 space-y-6 lg:order-none lg:space-y-8">
            {/* Weight Display */}
            <Card className="bg-primary/5 border-primary">
              <CardContent className="text-center p-4 sm:p-8">
                <div className="font-heading text-4xl sm:text-5xl font-bold text-primary">{selectedWeight} lbs</div>
                <p className="mt-2 font-medium">{pileRemark(selectedWeight)}</p>
                <p className="text-sm text-muted-foreground">
                  {selectedWeight <= 20
                    ? 'All included in the base price'
                    : `${selectedWeight - 20} lbs over the included 20`}
                </p>
              </CardContent>
            </Card>

            {/* Weight Selector */}
            <div className="space-y-4">
              <label className="block font-medium">Slide to match your pile:</label>
              <div className="space-y-3">
                <Slider
                  value={[selectedWeight]}
                  onValueChange={(value) => setSelectedWeight(value[0])}
                  min={MIN_WEIGHT}
                  max={MAX_WEIGHT}
                  step={5}
                  className="w-full"
                />
                <div className="relative h-9 text-xs text-muted-foreground">
                  {WEIGHT_MARKS.map((weight) => (
                    <span
                      key={weight}
                      className="absolute flex -translate-x-1/2 flex-col items-center gap-1"
                      style={{ left: markPosition(weight) }}
                    >
                      <span aria-hidden="true">|</span>
                      {weight}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Card className="hover:border-muted-foreground/30 transition-colors">
                <CardContent className="p-6 text-center flex flex-col gap-3 h-full">
                  <h4 className="font-medium">One-off wash</h4>
                  <div className="font-heading text-3xl font-bold">
                    ${regularPrice.toFixed(2)}
                  </div>
                  <p className="text-sm text-muted-foreground mt-auto">
                    No membership needed
                  </p>
                  <Button variant="outline" className="w-full group">
                    Schedule a pickup
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-primary bg-primary/5 hover:bg-primary/10 transition-colors">
                <CardContent className="p-6 text-center space-y-3">
                  <h4 className="font-medium">{BRAND.membership}</h4>
                  <div className="font-heading text-3xl font-bold text-primary">
                    ${memberPrice.toFixed(2)}
                  </div>
                  <p className="text-sm text-muted-foreground">+ $9.99/month</p>
                  <p className="text-sm font-medium text-primary">
                    Save $10 per pickup
                  </p>
                  <Button className="w-full group">
                    Join the club
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default PriceCalculator