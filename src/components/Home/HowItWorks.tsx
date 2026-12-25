'use client'

import Image from 'next/image'
import { Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const steps = [
  {
    title: 'Book it',
    description: 'Pick a time that suits you. It takes less time than finding a matching sock.',
    image: '/steps/schedule.webp',
    alt: 'Schedule your laundry pickup'
  },
  {
    title: 'Bag it',
    description: 'Leave your bag by the door. We won\'t ask what happened to that shirt.',
    image: '/steps/pickup.webp',
    alt: 'Laundry pickup service'
  },
  {
    title: 'We do the dirty work',
    description: 'Everything gets washed, dried and folded. Yes, even the fitted sheet.',
    image: '/steps/wash.webp',
    alt: 'Professional laundry care'
  },
  {
    title: 'Get it back',
    description: 'Clean clothes, back at your door. Putting them away is on you.',
    image: '/hero/delivery-van.webp',
    alt: 'Dirty Work delivery van',
    label: 'Less than 4 hours'
  }
]


const HowItWorks = () => {
  return (
    <section id="how-it-works" className="container scroll-mt-10 py-12 md:scroll-mt-0 md:py-24 space-y-10 md:space-y-12">
      {/* Section Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold sm:text-4xl">
          How it <span className="text-primary">works</span>
        </h2>
        <p className="text-muted-foreground text-lg text-balance max-w-2xl mx-auto">
          Four steps. You&apos;re only needed for the first two.
        </p>
      </div>

      {/* Steps Grid */}
      <div
        className="grid grid-cols-2 gap-x-3 gap-y-9 md:gap-x-6 lg:grid-cols-4"
      >
        {steps.map((step, index) => (
          <div key={step.title}>
            <Card className="relative group hover:shadow-lg transition-all duration-300 border-2 border-border/50 pt-8 h-full md:min-h-[400px] flex flex-col">
              <CardContent className="flex-1 flex flex-col px-3 pb-4 md:px-6 md:pb-6">
                {/* Step Number */}
                <div className="absolute -top-5 md:-top-6 left-1/2 -translate-x-1/2">
                  <div className="relative">
                    {/* Background Circle */}
                    <div className="absolute inset-0 rounded-full bg-primary blur-[2px] scale-110 opacity-50" />
                    {/* Main Circle */}
                    <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary ring-4 ring-background flex items-center justify-center">
                      <span className="text-lg md:text-xl font-bold text-primary-foreground">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Image Container - Fixed Height */}
                <div className="h-28 sm:h-40 md:h-48 relative mb-3 md:mb-6">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 1023px) 50vw, 25vw"
                    className={cn(
                      'object-contain group-hover:scale-105 transition-transform duration-300',
                      step.label && 'object-bottom pt-4 sm:pt-8 md:pt-10'
                    )}
                  />
                  {/* Floats above the picture and points down at it */}
                  {step.label && (
                    <div className="absolute inset-x-0 top-0 flex justify-center md:top-2">
                      <p className="relative flex items-center gap-1 rounded-full bg-card py-1 pr-2.5 pl-1.5 font-heading text-xs font-bold whitespace-nowrap text-primary shadow-md ring-1 ring-border after:absolute after:-bottom-1 after:left-1/2 after:size-2 after:-translate-x-1/2 after:rotate-45 after:border-r after:border-b after:border-border after:bg-card motion-safe:animate-bob md:gap-1.5 md:py-1.5 md:pr-3.5 md:pl-2.5 md:text-base">
                        <Clock aria-hidden="true" className="size-3.5 md:size-[18px]" strokeWidth={2.5} />
                        {step.label}
                      </p>
                    </div>
                  )}
                </div>

                {/* Content - Will take remaining space */}
                <div className="flex-1 flex flex-col md:justify-between text-center space-y-1.5 md:space-y-4">
                  <h3 className="text-base leading-snug md:text-xl font-semibold text-balance">{step.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="text-center text-muted-foreground/80 text-sm">
        <p>Every pickup and delivery is handled by our own vetted team.</p>
      </div>
    </section >
  )
}

export default HowItWorks 