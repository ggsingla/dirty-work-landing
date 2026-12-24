import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import PlanComparision from './PlanComparision'
import PriceCalculator from './PriceCalculator'

const Pricing = () => {

  return (
    <section id="pricing" className='relative py-24 overflow-hidden'>

      <div className='container relative z-10'>
        <div className='text-center space-y-4 mb-16'>
          <h2 className='text-4xl font-bold sm:text-5xl'>
            Dirty laundry, <span className="text-primary">clean pricing</span>
          </h2>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            Pay per pickup, or join the club and pay $10 less every time.
          </p>
        </div>

        <Tabs defaultValue="comparison" className="w-full mb-12">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="comparison">Compare plans</TabsTrigger>
            <TabsTrigger value="calculator">Price calculator</TabsTrigger>
          </TabsList>

          <TabsContent value="comparison">
            <PlanComparision />
          </TabsContent>
          <TabsContent value="calculator">
            <PriceCalculator />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}

export default Pricing
