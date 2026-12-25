'use client'

import type { MouseEvent } from 'react'
import Image from 'next/image'
import { BRAND } from '@/constant/brand'
import { cn } from '@/lib/utils'
import styles from './HeroSection.module.css'

/** Replays the braking tilt from the van's arrival. Ignored while the van is still moving. */
const brakeAgain = ({ currentTarget: van }: MouseEvent<HTMLDivElement>) => {
  const image = van.querySelector('img')
  if (!image || van.getAnimations({ subtree: true }).length) return

  image.style.animation = 'none'
  void image.offsetWidth // Lets the browser register the reset, so the animation starts over
  image.style.animation = ''
  image.style.animationDelay = '0s'
}

const HeroVan = () => (
  <div className={cn(styles.van, 'cursor-pointer select-none')} onClick={brakeAgain}>
    <Image
      src="/hero/delivery-van.webp"
      alt={`${BRAND.name} van`}
      width={1809}
      height={1155}
      sizes="(width < 768px) 85vw, 61vw"
      loading="eager"
      draggable={false}
      className="w-full"
    />
  </div>
)

export default HeroVan
