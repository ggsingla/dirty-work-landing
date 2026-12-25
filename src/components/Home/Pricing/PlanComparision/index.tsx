import RegularPlanCard from './RegularPlanCard'
import MembershipPlanCard from './MembershipPlanCard'

const PlanComparision = () => {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 pt-6 md:grid-cols-2 md:gap-8 md:pt-8">
      <RegularPlanCard />
      <MembershipPlanCard />
    </div>
  )
}

export default PlanComparision