'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CoffeeIcon, DumbbellIcon, FlowerIcon, HandHeartIcon } from './BusinessIcons'

const BUSINESS_TYPES = [
  {
    id: 'cafes',
    icon: CoffeeIcon,
    title: 'Cafés & restaurants',
    description: "Aprons, napkins and uniforms, minus last night's marinara.",
    image: '/business/cafe.webp',
    alt: 'A barista in an apron pouring coffee',
    position: 'object-[57%_31%]'
  },
  {
    id: 'spas',
    icon: FlowerIcon,
    title: 'Spas & salons',
    description: 'Robes and linens soft enough to keep your clients horizontal.',
    image: '/business/spa.webp',
    alt: 'A spa guest in a white robe and towel, sipping tea',
    position: 'object-[57%_12%]'
  },
  {
    id: 'gyms',
    icon: DumbbellIcon,
    title: 'Gyms & studios',
    description: 'Sweaty towels out, fresh towels in, ready for the next class.',
    image: '/business/gym.webp',
    alt: 'A woman loading a weight plate onto a barbell',
    position: 'object-[60%_22%]'
  },
  {
    id: 'wellness',
    icon: HandHeartIcon,
    title: 'Wellness centers',
    description: 'Gentle, eco-friendly cleaning for therapy linens and covers.',
    image: '/business/wellness.webp',
    alt: 'A stack of clean green towels on a wooden stool',
    position: 'object-[57%_12%]'
  }
]

const BusinessPlan = () => {
  const [selected, setSelected] = useState(BUSINESS_TYPES[0].id)
  // The types take turns until someone picks one, and only while the section is on screen
  const [isAutoplaying, setIsAutoplaying] = useState(true)
  const [isInView, setIsInView] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(panel)
    return () => observer.disconnect()
  }, [])

  const showNext = () => {
    const index = BUSINESS_TYPES.findIndex((type) => type.id === selected)
    setSelected(BUSINESS_TYPES[(index + 1) % BUSINESS_TYPES.length].id)
  }

  return (
    <section id="business" className="container scroll-mt-10 py-12 md:scroll-mt-0 md:py-24">
      <div
        ref={panelRef}
        className="grid gap-2 rounded-[28px] bg-card p-3 shadow-xl ring-1 shadow-foreground/5 ring-border/70 md:rounded-[36px] md:p-5 lg:grid-cols-2 lg:gap-0"
      >
        {/* Every photo is stacked here, so switching between them is a crossfade */}
        <div className="relative aspect-4/3 overflow-hidden rounded-[18px] bg-muted md:aspect-16/10 md:rounded-[22px] lg:order-2 lg:aspect-auto lg:min-h-[600px]">
          {BUSINESS_TYPES.map((type) => (
            <Image
              key={type.id}
              src={type.image}
              alt={type.alt}
              fill
              sizes="(width < 1024px) 100vw, 600px"
              aria-hidden={type.id !== selected}
              className={cn(
                'object-cover transition-opacity duration-500 motion-reduce:transition-none',
                type.position,
                type.id !== selected && 'opacity-0'
              )}
            />
          ))}
        </div>

        <div className="flex flex-col justify-center px-3 pt-5 pb-4 md:p-7 lg:py-9 lg:pr-14 lg:pl-10">
          <h2 className="text-3xl font-bold text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Your mess is <span className="text-primary">our business</span>
          </h2>
          <p className="mt-3 text-lg text-muted-foreground lg:mt-4">
            If your team goes through a pile of it, we&apos;ll keep it clean and coming.
          </p>

          <ul className="group/list mt-5 mb-6 lg:mt-7 lg:mb-8">
            {BUSINESS_TYPES.map((type) => {
              const Icon = type.icon
              const isSelected = type.id === selected
              return (
                <li key={type.id} className="relative border-b border-border/80">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      aria-controls={`business-${type.id}`}
                      onClick={() => {
                        setSelected(type.id)
                        setIsAutoplaying(false)
                      }}
                      className={cn(
                        'group flex w-full cursor-pointer items-center gap-3.5 rounded-lg py-3 text-left text-lg font-semibold transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden lg:text-xl',
                        isSelected ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      <span
                        className={cn(
                          'grid size-11 shrink-0 place-items-center rounded-xl bg-(--cut) transition-colors',
                          isSelected
                            ? 'text-primary-foreground [--cut:var(--color-primary)]'
                            : 'text-primary [--cut:color-mix(in_srgb,var(--color-primary)_10%,var(--color-card))] group-hover:[--cut:color-mix(in_srgb,var(--color-primary)_18%,var(--color-card))]'
                        )}
                      >
                        <Icon className="size-6" />
                      </span>
                      {type.title}
                    </button>
                  </h3>
                  <div
                    id={`business-${type.id}`}
                    className={cn(
                      'grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none',
                      isSelected ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="min-h-[calc(3lh+1rem)] pb-4 pl-[58px] text-balance text-foreground/80 min-[360px]:min-h-[calc(2lh+1rem)] md:min-h-0 lg:min-h-[calc(2lh+1rem)]">{type.description}</p>
                    </div>
                  </div>
                  {/* Fills up while this type is showing, then hands over to the next. Pointing at the list pauses it. */}
                  {isSelected && isAutoplaying && (
                    <span
                      aria-hidden="true"
                      onAnimationEnd={showNext}
                      className={cn(
                        'absolute inset-x-0 -bottom-px h-0.5 origin-left animate-fill rounded-full bg-primary group-hover/list:[animation-play-state:paused] group-has-focus-visible/list:[animation-play-state:paused] motion-reduce:hidden',
                        !isInView && '[animation-play-state:paused]'
                      )}
                    />
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:justify-start">
            <Button asChild size="lg" className="h-12 w-full rounded-xl text-base sm:w-auto">
              <a href="#business-offer">Join as a business</a>
            </Button>
            <p className="text-sm text-muted-foreground">From $99 a week. No long-term contracts.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BusinessPlan
