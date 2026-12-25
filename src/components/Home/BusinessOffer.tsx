import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const BENEFITS = [
  { title: 'Daily pickup & delivery', detail: 'So you never run out of clean towels' },
  { title: 'Flexible billing', detail: 'Pay per item or by weight' },
  { title: 'Same-day service', detail: 'Back in less than 4 hours' },
  { title: 'Eco-friendly cleaning', detail: 'Safe for sensitive skin' }
]

/** The call to action that closes the business card. */
const BusinessOffer = () => {
  return (
    <div className="mt-3 grid gap-6 rounded-[18px] bg-primary px-5 py-6 text-primary-foreground md:mt-5 md:grid-cols-[1fr_auto] md:items-center md:rounded-[22px] md:p-8 xl:grid-cols-[auto_1fr_auto] xl:gap-12 lg:px-10">
      <div>
        <p className="w-fit rounded-full bg-highlight px-3 py-1 text-sm font-semibold text-highlight-foreground">
          Limited-time offer
        </p>
        <h3 className="mt-3 text-4xl font-bold">2 weeks free</h3>
        <p className="mt-1 text-primary-foreground/80">For new business partners</p>
      </div>

      <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2 sm:gap-y-4 md:order-last md:col-span-2 xl:order-none xl:col-span-1">
        {BENEFITS.map((benefit) => (
          <li key={benefit.title} className="flex gap-2.5">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0" strokeWidth={3} />
            <div>
              <p className="font-medium">{benefit.title}</p>
              <p className="hidden text-sm text-primary-foreground/80 sm:block">{benefit.detail}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="space-y-3 text-center">
        <Button
          size="lg"
          className="group h-12 w-full rounded-xl bg-background px-8 text-base text-foreground hover:bg-background/90"
        >
          Get a quote
          <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </Button>
        <p className="text-sm text-primary-foreground/80">
          From $99 a week. <span className="md:block">No long-term contracts.</span>
        </p>
      </div>
    </div>
  )
}

export default BusinessOffer
