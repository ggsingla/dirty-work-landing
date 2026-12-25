import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { BRAND } from '@/constant/brand'
import { cn } from '@/lib/utils'
import { ArrowRight, CalendarDays, CalendarPlus, Check, Star } from 'lucide-react'
import HeroVan from './HeroVan'

const benefits = [
  { text: 'First 20 lbs included', position: 'bottom-[23%] left-[-3%]' },
  { text: 'Doorstep pickup', position: 'bottom-[9%] left-[59%] [--float-time:6s]' },
  {
    text: 'No membership needed',
    position: 'right-[max(-9%,(var(--s)-100cqw)/2+1rem)] bottom-[82%] [--float-time:7s]',
  },
]

const HeroSection = () => {
  return (
    <section id="hero">
      <div className="group/hero relative flex flex-col overflow-hidden bg-linear-to-b/srgb from-primary from-97% to-background to-97% text-primary-foreground max-md:[--s:min(128vw,max(36rem,96vw))] md:h-[clamp(37rem,min(100svh-4rem,48vw+14rem),60rem)]">
        <div className="relative z-10 pt-6 md:pt-8 lg:pt-10">
          <div className="@container container">
            <h1 className="text-[length:min(18.8cqi,6rem)] leading-[0.9] font-extrabold tracking-[-0.035em] md:text-[length:10.3cqi] md:whitespace-nowrap">
              {BRAND.tagline}
            </h1>
          </div>
          <div className="container mt-6 flex flex-col gap-5 md:mt-8 lg:mt-10 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="space-y-1">
              <p className="font-heading text-2xl font-bold md:text-[1.75rem] lg:text-3xl">
                Laundry pickup and delivery
              </p>
              <p className="max-w-[36ch] text-lg text-pretty">
                We collect it, wash it, fold it and bring it back in less than 4 hours.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Button
                  size="lg"
                  data-pickup
                  className="group bg-background text-foreground shadow-lg hover:bg-card focus-visible:ring-3 focus-visible:ring-primary-foreground"
                >
                  Schedule a pickup
                  <span className="relative ml-2 h-4 w-4">
                    <CalendarDays className="absolute inset-0 h-4 w-4 transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0" />
                    <CalendarPlus
                      className={cn(
                        'absolute inset-0 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100',
                        'plus-strokes:origin-center plus-strokes:[transform-box:fill-box] motion-safe:plus-strokes:scale-0 motion-safe:plus-strokes:transition-transform',
                        'motion-safe:group-[:is(:hover,:focus-visible)]:plus-strokes:scale-100 motion-safe:group-[:is(:hover,:focus-visible)]:plus-strokes:delay-80 motion-safe:group-[:is(:hover,:focus-visible)]:plus-strokes:duration-350 motion-safe:group-[:is(:hover,:focus-visible)]:plus-strokes:ease-[cubic-bezier(0.3,1.9,0.5,1)]'
                      )}
                    />
                  </span>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="group border-primary-foreground/60 bg-transparent hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-primary-foreground"
                >
                  See what it costs
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
              <div className="flex items-center justify-center gap-1 md:justify-end">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden="true" className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-1 text-sm font-medium max-[359px]:text-xs">4.9/5 from 500+ laundry haters</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-8 h-[calc(var(--s)*0.52)] flex-none [container-type:size] md:mt-5 md:h-auto md:flex-1">
          <div className="absolute bottom-0 left-4 h-[calc(var(--s)*0.52)] w-(--s) md:left-1/2 md:-translate-x-1/2 md:[--s:min(92cqw,100cqh/0.52)]">
            <div className="absolute bottom-[calc(var(--s)*-0.75)] left-1/2 h-[calc(var(--s)*1.27)] w-[max(118cqw,var(--s)*1.5)] -translate-x-1/2 rounded-[50%/42%] bg-linear-to-b/srgb from-sky to-background to-36%" />
            <Image
              src="/hero/customer.webp"
              alt="Smiling customer waving beside a full laundry bag"
              width={792}
              height={884}
              sizes="(width < 768px) 53vw, 38vw"
              preload
              className="absolute bottom-[3%] left-0 z-3 w-[41%]"
            />
            <HeroVan />
            <Image
              src="/hero/towels.webp"
              alt=""
              width={340}
              height={215}
              sizes="(width < 768px) 23vw, 17vw"
              loading="eager"
              className="absolute bottom-[4%] left-[45%] z-4 w-[18%]"
            />
            <p className="absolute bottom-[73%] left-[28%] z-4 origin-bottom-left rounded-2xl bg-card px-4 py-2 font-heading text-base font-semibold whitespace-nowrap text-card-foreground shadow-lg after:absolute after:bottom-[-9px] after:left-3.5 after:border-10 after:border-b-0 after:border-l-0 after:border-transparent after:border-t-card motion-safe:animate-pop lg:text-xl">
              Take it away.
            </p>
            <ul className="hidden lg:block">
              {benefits.map(({ text, position }) => (
                <li
                  key={text}
                  className={cn(
                    'absolute z-5 flex items-center gap-2 rounded-full border border-card/70 bg-card/45 py-1.5 pr-4 pl-2 text-sm font-semibold whitespace-nowrap text-card-foreground shadow-lg backdrop-blur-md motion-safe:animate-float',
                    position
                  )}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
