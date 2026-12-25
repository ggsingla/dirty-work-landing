'use client'

import Link from 'next/link'
import Logo from '@/components/Logo'
import { BRAND } from '@/constant/brand'

const COLUMNS: { title: string; items: { name: string; href?: string }[] }[] = [
  {
    title: 'The service',
    items: [
      { name: 'How it works', href: '#how-it-works' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Good company',
    items: [
      { name: BRAND.membership, href: '#membership' },
      { name: 'For business', href: '#business' },
    ],
  },
  {
    title: 'Say hello',
    items: [
      { name: 'Email us', href: `mailto:${BRAND.email}` },
      { name: 'Call or text', href: `tel:${BRAND.phone}` },
    ],
  },
  {
    title: 'Where we wash',
    items: [{ name: 'Austin' }, { name: 'Houston' }],
  },
]

// Placeholders: this is a concept site, so the legal pages themselves don't exist yet
const LEGAL = ['Privacy Policy', 'Terms of Service', 'Pricing Policy']

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="container py-10 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          {/* Brand Section */}
          <div className="col-span-2 space-y-3 md:col-span-4 lg:col-span-1 lg:space-y-6">
            <Link href="/" className="flex w-fit items-center gap-2">
              <Logo className="h-10 w-10" />
              <span className="font-heading text-xl font-bold">{BRAND.name}</span>
            </Link>
            <p className="text-muted-foreground">
              {BRAND.tagline} You get your evening back, and your clothes in less than 4 hours.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title} className="space-y-2 lg:space-y-4">
              <h3 className="text-base font-semibold lg:text-lg">{column.title}</h3>
              <ul className="text-muted-foreground lg:space-y-1">
                {column.items.map((item) => (
                  <li key={item.name}>
                    {item.href ? (
                      <a href={item.href} className="inline-block py-1 hover:text-primary transition-colors">
                        {item.name}
                      </a>
                    ) : (
                      <span className="inline-block py-1">{item.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between lg:mt-16">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 sm:order-last">
            {LEGAL.map((name) => (
              <li key={name}>
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="inline-block py-1 hover:text-primary transition-colors"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} {BRAND.name}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
