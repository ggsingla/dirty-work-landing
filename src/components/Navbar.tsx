'use client'

import Link from 'next/link'
import Logo from '@/components/Logo'
import { BRAND } from '@/constant/brand'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useState, useEffect } from 'react'

const routes = [
  { name: 'How it works', href: '#how-it-works' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Business', href: '#business' },
  { name: 'FAQ', href: '#faq' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b ${scrolled
        ? 'border-border/40 bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60'
        : 'border-transparent bg-background'
        } transition-all duration-200`}
    >
      <nav className="container flex h-16 items-center">
        {/* Logo */}
        <Link href="/" className="mr-8 flex items-center gap-2">
          <Logo />
          <span className="font-heading text-xl font-extrabold">{BRAND.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:flex-1 md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            {routes.map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {route.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-sm font-medium">
              Sign in
            </Button>
            <Button className="text-sm font-medium group">
              Schedule a pickup
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex flex-1 items-center justify-end md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="shrink-0">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 pt-6">
                <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                  <Logo />
                  <span className="font-heading text-xl font-bold">{BRAND.name}</span>
                </Link>

                <div className="flex flex-col gap-4">
                  {routes.map((route) => (
                    <Link
                      key={route.name}
                      href={route.href}
                      className="text-lg font-medium text-foreground transition-colors hover:text-primary border-b border-border/10 pb-2"
                      onClick={() => setIsOpen(false)}
                    >
                      {route.name}
                    </Link>
                  ))}
                </div>

                <div className="flex flex-col gap-3 pt-4 mt-auto">
                  <Button variant="outline" className="w-full">
                    Sign in
                  </Button>
                  <Button className="w-full">
                    Schedule a pickup
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}

export default Navbar 