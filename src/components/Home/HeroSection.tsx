import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { BRAND } from '@/constant/brand'
import { cn } from '@/lib/utils'
import { ArrowRight, CalendarDays, CalendarPlus, Check, Star } from 'lucide-react'
import styles from './HeroSection.module.css'
import HeroVan from './HeroVan'

const benefits = [
  'First 20 lbs included',
  'Doorstep pickup',
  'No membership needed',
]

const HeroSection = () => {
  return (
    <section id="hero">
      <div className={cn(styles.hero, 'relative overflow-hidden text-primary-foreground')}>
        <div className="relative z-10 pt-6 md:pt-8 lg:pt-10">
          <div className={cn(styles.headlineBox, 'container')}>
            <h1
              className={cn(styles.headline, 'font-extrabold leading-[0.9] tracking-[-0.035em] md:whitespace-nowrap')}
            >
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
                  className={cn(
                    styles.pickup,
                    'group bg-background text-foreground shadow-lg hover:bg-card focus-visible:ring-3 focus-visible:ring-primary-foreground'
                  )}
                >
                  Schedule a pickup
                  <span className="relative ml-2 h-4 w-4">
                    <CalendarDays className="absolute inset-0 h-4 w-4 transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0" />
                    <CalendarPlus
                      className={cn(
                        styles.plusIcon,
                        'absolute inset-0 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100'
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

        <div className={styles.stage}>
          <div className={styles.scene}>
            <div className={styles.sky} />
            <Image
              src="/hero/customer.webp"
              alt="Smiling customer waving beside a full laundry bag"
              width={792}
              height={884}
              sizes="(width < 768px) 53vw, 38vw"
              preload
              className={styles.customer}
            />
            <HeroVan />
            <Image
              src="/hero/towels.webp"
              alt=""
              width={340}
              height={215}
              sizes="(width < 768px) 23vw, 17vw"
              loading="eager"
              className={styles.towels}
            />
            <p
              className={cn(
                styles.bubble,
                'rounded-2xl bg-card px-4 py-2 font-heading text-base font-semibold whitespace-nowrap text-card-foreground shadow-lg lg:text-xl'
              )}
            >
              Take it away.
            </p>
            <ul className={cn(styles.benefits, 'hidden lg:block')}>
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2 rounded-full border border-card/70 bg-card/45 py-1.5 pr-4 pl-2 text-sm font-semibold whitespace-nowrap text-card-foreground shadow-lg backdrop-blur-md"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {benefit}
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
