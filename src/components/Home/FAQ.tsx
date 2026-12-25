import { Mail, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { BRAND } from '@/constant/brand'
import faqItems from '@/constant/faq.json'
import { cn } from '@/lib/utils'

const CONTACTS = [
  { label: 'Call or text', detail: BRAND.phoneDisplay, href: `tel:${BRAND.phone}`, icon: MessageCircle },
  { label: 'Email', detail: BRAND.email, href: `mailto:${BRAND.email}`, icon: Mail }
]

const CARD = 'rounded-[28px] shadow-xl ring-1 shadow-foreground/5 ring-border/70 md:rounded-[36px]'

const FAQ = () => (
  <section id="faq" className="container scroll-mt-10 py-12 md:scroll-mt-0 md:py-24">
    <div className="grid gap-3 md:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start">
      {/* On desktop the height matches the questions card while its first answer is open */}
      <div
        className={cn(
          CARD,
          'relative overflow-hidden bg-sky px-6 pt-8 md:grid md:grid-cols-[1fr_300px] md:gap-x-6 md:px-10 md:pt-10 lg:block lg:min-h-[596px]'
        )}
      >
        <div className="md:self-center md:pb-10 lg:pb-0">
          <h2 className="text-3xl leading-[1.1] font-bold md:text-4xl md:leading-[1.1] lg:text-[2.75rem]">
            Let&apos;s <span className="text-primary">air it out</span>
          </h2>
          <p className="mt-3 text-lg text-balance text-muted-foreground">
            What people ask before handing over their laundry.
          </p>

          <p className="mt-5 font-medium">Something else? No question is too dirty.</p>
          <ul className="mt-3.5 space-y-2.5">
            {CONTACTS.map(({ label, detail, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  className="group inline-flex items-center gap-3 rounded-full leading-tight font-semibold outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-card text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[13px] font-normal text-muted-foreground">{label}</span>
                    {detail}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* The picture is a little taller than its box, so it runs off the bottom edge of the card */}
        <div className="relative mt-2 -mr-2 ml-auto aspect-[488/560] w-[220px] md:mt-5 md:mr-0 md:w-[264px] lg:absolute lg:right-7 lg:bottom-0 lg:mt-0 lg:w-60 min-[1180px]:right-9 min-[1180px]:w-[276px]">
          <Image
            src="/faq/customer.webp"
            alt="A smiling customer in a yellow T-shirt, waving"
            width={488}
            height={566}
            sizes="276px"
            className="w-full"
          />
          {/* Sits above his hand, level with his face. Only wraps on the narrowest phones */}
          <p className="absolute top-[19%] right-[calc(57%+9px)] rounded-2xl border border-card/80 bg-linear-to-br from-card/60 to-card/35 px-3.5 py-2 font-heading leading-tight font-semibold whitespace-nowrap shadow-lg shadow-foreground/10 backdrop-blur-md after:absolute after:top-1/2 after:-right-2.5 after:-translate-y-1/2 after:border-y-8 after:border-l-[9px] after:border-y-transparent after:border-l-card/70 min-[1180px]:top-[23%] min-[1180px]:px-4 min-[1180px]:text-lg min-[1180px]:leading-tight">
            Asking for <br className="min-[360px]:hidden" />a friend.
          </p>
        </div>
      </div>

      <Accordion
        type="single"
        collapsible
        defaultValue={faqItems[0].question}
        className={cn(CARD, 'bg-card px-6 py-3 md:px-9 md:py-4 lg:py-5')}
      >
        {faqItems.map(({ question, answer }) => (
          <AccordionItem key={question} value={question} className="border-border/80 last:border-b-0">
            <AccordionTrigger className="py-[15px] font-heading text-lg leading-[1.3] font-semibold lg:py-4 lg:text-xl lg:leading-[1.3]">
              {question}
            </AccordionTrigger>
            <AccordionContent className="pr-11 pb-[18px] text-base text-pretty text-muted-foreground lg:text-[17px] lg:leading-normal">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
)

export default FAQ
