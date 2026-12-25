'use client'

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dumbbell, Sparkles, HandCoins, ArrowRight, CheckCircle, Shirt, Leaf } from "lucide-react"

const BUSINESS_TYPES = [
  {
    icon: Dumbbell,
    title: "Gyms & Studios",
    description: "Sweaty towels out, fresh towels in, ready for the next class."
  },
  {
    icon: Sparkles,
    title: "Spas & Salons",
    description: "Robes and linens soft enough to keep your clients horizontal."
  },
  {
    icon: Shirt,
    title: "Cafés & Restaurants",
    description: "Aprons, napkins and uniforms, minus last night's marinara."
  },
  {
    icon: Leaf,
    title: "Wellness Centers",
    description: "Gentle, eco-friendly cleaning for therapy linens and covers."
  }
]

const BUSINESS_BENEFITS = [
  {
    text: "Daily pickup & delivery",
    highlight: "So you never run out of clean towels"
  },
  {
    text: "Flexible billing options",
    highlight: "Pay per item or weight"
  },
  {
    text: "Same-day service",
    highlight: "Back in less than 4 hours"
  },
  {
    text: "Eco-friendly cleaning",
    highlight: "Safe for sensitive skin"
  }
]

const BusinessPlan = () => {
  return (
    <section className="container scroll-mt-10 py-12 md:scroll-mt-0 md:py-24 space-y-8 md:space-y-12" id="business">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Your mess is <span className="text-primary">our business</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Towels, robes, aprons, uniforms. If your team goes through a pile of it, we&apos;ll keep it clean and coming.
        </p>
      </div>

      {/* Business Types Grid */}
      <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
        {BUSINESS_TYPES.map((type, index) => {
          const Icon = type.icon
          return (
            <Card key={index} className="p-4 md:p-6 space-y-2 md:space-y-3 group hover:shadow-lg transition-all">
              <div className="h-10 w-10 md:h-12 md:w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
              </div>
              <h3 className="font-semibold leading-snug">{type.title}</h3>
              <p className="text-sm text-muted-foreground">{type.description}</p>
            </Card>
          )
        })}
      </div>

      {/* CTA Section */}
      <Card className="relative overflow-hidden border-primary/20">
        <div className="absolute inset-0 bg-linear-to-r from-primary/10 to-transparent" />
        <div className="relative p-8 lg:p-12 grid lg:grid-cols-[1fr_300px] gap-8 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">We&apos;ll take a load off</h3>
              <p className="text-muted-foreground">
                Tell us what you get through in a week and we&apos;ll build a plan around your schedule and budget.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {BUSINESS_BENEFITS.map((benefit, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center gap-2 font-medium">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    {benefit.text}
                  </div>
                  <p className="text-sm text-muted-foreground pl-7">
                    {benefit.highlight}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-sm text-primary">
              <HandCoins className="h-4 w-4" />
              From $99 a week for small businesses
            </div>
          </div>

          <div className="space-y-6 text-center lg:text-left">
            <div className="space-y-2">
              <div className="inline-block rounded-full bg-highlight px-3 py-1 text-sm font-semibold text-highlight-foreground">Limited-time offer</div>
              <p className="font-heading text-4xl font-bold">2 weeks free</p>
              <p className="text-sm text-muted-foreground">For new business partners</p>
            </div>
            <div className="space-y-3">
              <Button size="lg" className="w-full gap-2 group">
                Get a quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <p className="text-xs text-muted-foreground">
                No long-term contracts
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  )
}

export default BusinessPlan 