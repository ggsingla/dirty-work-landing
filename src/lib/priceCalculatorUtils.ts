const calculateExtraCharge = (extraWeight: number) => {
  const tier1 = Math.min(20, extraWeight)
  const tier2 = Math.min(20, Math.max(0, extraWeight - 20))
  const tier3 = Math.max(0, extraWeight - 40)
  return tier1 * 1 + tier2 * 1.5 + tier3 * 2
}

export { calculateExtraCharge }
