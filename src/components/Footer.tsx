'use client'

import Link from 'next/link'
import { MapPin } from 'lucide-react'
import FooterBubbles from '@/components/FooterBubbles'
import Logo from '@/components/Logo'
import { BRAND } from '@/constant/brand'
import { cn } from '@/lib/utils'
import styles from './Footer.module.css'

const COLUMNS: { title: string; wide?: boolean; items: { name: string; href?: string }[] }[] = [
  {
    title: 'The service',
    items: [
      { name: 'How it works', href: '#how-it-works' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Programs',
    // Two short links: on phones they run across, below the two longer columns
    wide: true,
    items: [
      { name: BRAND.membership, href: '#membership' },
      { name: 'For business', href: '#business' },
    ],
  },
  {
    title: 'Legal',
    // Placeholders: this is a concept site, so these pages don't exist yet
    items: [{ name: 'Privacy policy' }, { name: 'Terms of service' }, { name: 'Pricing policy' }],
  },
]

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container pt-9 md:pt-12 lg:pt-14">
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-[minmax(0,1fr)_repeat(3,auto)] md:gap-x-[clamp(36px,5vw,72px)]">
          <div className="max-md:col-span-2">
            <Link href="/" className="flex w-fit items-center gap-2.5 rounded-md outline-offset-3 focus-visible:outline-2">
              <Logo inverted className="h-10 w-10" />
              <span className="font-heading text-xl leading-none font-bold">{BRAND.name}</span>
            </Link>
            <p className="mt-2.5 text-pretty text-background/80 md:mt-3.5 md:max-w-[19em]">
              {BRAND.tagline} You get your clothes back in less than 4 hours.
            </p>
          </div>

          {COLUMNS.map(({ title, wide, items }) => (
            <div key={title} className={cn(wide && 'max-md:order-1 max-md:col-span-2')}>
              <h3 className="mb-1 leading-[1.3] font-semibold">{title}</h3>
              <ul className={cn('text-[15px] leading-[22px] text-background/80', wide && 'max-md:grid max-md:grid-cols-2 max-md:gap-x-4')}>
                {items.map(({ name, href }) => (
                  <li key={name}>
                    <a
                      href={href ?? '#'}
                      onClick={href ? undefined : (event) => event.preventDefault()}
                      className="inline-block rounded-md py-[3px] underline decoration-transparent underline-offset-4 outline-offset-3 transition-colors hover:text-background hover:decoration-current focus-visible:outline-2"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-between gap-4 border-t border-background/20 pt-3 text-[13px] leading-[22px] md:mt-7">
          <p className="text-background/60">© {new Date().getFullYear()} {BRAND.name}</p>
          <p className="flex items-center gap-1.5 text-background/80">
            <MapPin className="size-[15px]" aria-hidden="true" />
            <span>Austin</span>
            <span className="ml-1 border-l border-background/40 pl-2.5 leading-[14px]">Houston</span>
          </p>
        </div>
      </div>

      <FooterBubbles />
    </footer>
  )
}

export default Footer
