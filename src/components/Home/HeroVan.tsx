'use client'

import type { MouseEvent } from 'react'
import Image from 'next/image'
import { BRAND } from '@/constant/brand'

const brakeAgain = ({ currentTarget: van }: MouseEvent<HTMLDivElement>) => {
  const image = van.querySelector('img')
  if (!image || van.getAnimations({ subtree: true }).length) return

  image.style.animation = 'none'
  void image.offsetWidth // Forces a reflow so the animation restarts
  image.style.animation = ''
  image.style.animationDelay = '0s'
}

const HeroVan = () => (
  <div
    className="absolute bottom-[9%] left-[37%] z-2 w-[66%] cursor-pointer select-none [-webkit-tap-highlight-color:transparent] motion-safe:animate-drive"
    onClick={brakeAgain}
  >
    <Image
      src="/hero/delivery-van.webp"
      alt={`${BRAND.name} van`}
      width={1809}
      height={1155}
      sizes="(width < 768px) 85vw, 61vw"
      loading="eager"
      draggable={false}
      className="w-full origin-bottom motion-safe:animate-brake motion-safe:group-has-[[data-pickup]:hover]/hero:animate-rumble"
    />
  </div>
)

export default HeroVan
