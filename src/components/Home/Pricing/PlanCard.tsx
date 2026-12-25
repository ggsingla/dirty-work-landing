import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type PlanCardProps = {
  name: string
  price: number
  terms: string
  breakdown: { label: string; price: number }[]
  perk: string
  action: string
  badge?: string
  /** The plan we'd rather sell: solid green. */
  featured?: boolean
}

/** Price beside the name on phones, under it from 640px up. */
const PlanCard = ({ name, price, terms, breakdown, perk, action, badge, featured }: PlanCardProps) => {
  return (
    <div
      className={cn(
        'relative flex flex-col rounded-[18px] p-[18px] sm:p-5 md:rounded-[22px]',
        featured ? 'bg-primary text-primary-foreground' : 'bg-secondary'
      )}
    >
      {badge && (
        <p className="absolute -top-3.5 right-[18px] rounded-full bg-highlight px-3 py-0.5 text-sm font-semibold text-highlight-foreground">
          {badge}
        </p>
      )}

      <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 sm:flex sm:flex-col sm:items-start">
        <h3 className="text-xl leading-tight font-semibold">{name}</h3>
        <p
          data-price
          className="row-span-2 font-heading text-[2.5rem] leading-none font-bold tabular-nums sm:mt-2 sm:mb-1.5 sm:text-5xl sm:leading-none"
        >
          ${price}
        </p>
        <p className={cn('text-[15px]', featured ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{terms}</p>
      </div>

      <dl
        className={cn(
          'mt-2.5 space-y-1 border-y py-2.5 text-[15px] tabular-nums',
          featured ? 'border-primary-foreground/25' : 'border-foreground/10'
        )}
      >
        {breakdown.map((row, index) => (
          <div key={index} className="flex justify-between gap-3">
            <dt>{row.label}</dt>
            <dd className="font-semibold">${row.price}</dd>
          </div>
        ))}
      </dl>

      <Button
        variant="outline"
        size="lg"
        className={cn(
          'mt-4 h-12 w-full rounded-xl px-3 text-base font-semibold',
          featured
            ? 'border-transparent text-foreground hover:bg-background/90 focus-visible:ring-2 focus-visible:ring-highlight'
            : 'bg-card'
        )}
      >
        {action}
      </Button>
      <p className={cn('mt-2 text-center text-[11px]', featured ? 'text-primary-foreground/75' : 'text-muted-foreground')}>
        {perk}
      </p>
    </div>
  )
}

export default PlanCard
