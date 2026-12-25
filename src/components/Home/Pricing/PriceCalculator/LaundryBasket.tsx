import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type Piece = { image: string; x: number; y: number; width: number; turn: number; overRim?: boolean }

const PIECES: Piece[] = [
  { image: 'tee-coral', x: 290, y: 147, width: 194, turn: 9 },
  { image: 'tee-teal', x: 174, y: 153, width: 194, turn: -10 },
  { image: 'socks', x: 244, y: 151, width: 97, turn: 58 },
  { image: 'towel-a', x: 282, y: 167, width: 184, turn: 0 },
  { image: 'tee-peri', x: 170, y: 164, width: 187, turn: -10 },
  { image: 'bunch-coral', x: 299, y: 147, width: 194, turn: -6 },
  { image: 'towel-b', x: 221, y: 144, width: 189, turn: 2 },
  { image: 'tee-cream', x: 312, y: 124, width: 187, turn: 10 },
  { image: 'tee-butter', x: 153, y: 124, width: 184, turn: -14 },
  { image: 'shirt-pink', x: 234, y: 117, width: 215, turn: 0 },
  { image: 'tee-peach', x: 322, y: 84, width: 187, turn: 13 },
  { image: 'towel-a-pink', x: 207, y: 86, width: 173, turn: -3 },
  { image: 'bunch-lilac', x: 267, y: 75, width: 210, turn: 4 },
  { image: 'tee-teal', x: 143, y: 65, width: 181, turn: -18 },
  { image: 'jeans', x: 248, y: 53, width: 194, turn: 3 },
  { image: 'socks', x: 374, y: 201, width: 90, turn: -6, overRim: true },
  { image: 'tee-coral', x: 317, y: 34, width: 181, turn: 14 },
  { image: 'towel-b-peach', x: 216, y: 26, width: 178, turn: -4 },
  { image: 'tee-peri', x: 170, y: 5, width: 173, turn: -14 },
  { image: 'shirt-sky', x: 267, y: -3, width: 194, turn: 6 },
  { image: 'bunch-butter', x: 235, y: -20, width: 173, turn: -4 },
  { image: 'tee-lilac', x: 244, y: -55, width: 178, turn: -5 },
]

const SCENE_WIDTH = 461
const SCENE_HEIGHT = 580
const PILE_TOP = 148
const POUNDS_PER_PIECE = 5
const FIRST_LOAD = 3
const STAGGER_MS = 55

const BASKET = 'absolute top-[calc(170/580*100%)] left-[7%] h-auto w-[86%]'
const DROPPED = cn(
  'opacity-100 motion-safe:starting:opacity-0',
  'motion-safe:starting:transform-[translate(-50%,-50%)_translateY(-125cqw)_rotate(calc(var(--turn)-28deg))]',
  'motion-safe:[transition:transform_0.62s_var(--delay)_linear(0,0.06_12%,0.24_24%,0.55_36%,1_49%,1.035_57%,1.04_62%,1.01_74%,0.992_84%,1),opacity_0.08s_var(--delay)]'
)
const LIFTED = cn(
  'opacity-0 motion-safe:transform-[translate(-50%,-50%)_translateY(-125cqw)_rotate(calc(var(--turn)-28deg))]',
  'motion-safe:[transition:transform_0.32s_var(--delay)_cubic-bezier(0.5,0,0.8,0.4),opacity_0.12s_calc(var(--delay)+0.2s)]'
)

const LaundryBasket = ({ weight }: { weight: number }) => {
  const count = weight / POUNDS_PER_PIECE + FIRST_LOAD - 1
  const [change, setChange] = useState({ from: 0, to: count })
  if (change.to !== count) setChange({ from: change.to, to: count })

  const delay = (index: number) => {
    const order = index < change.to ? index - change.from : change.from - 1 - index
    return Math.max(0, order) * STAGGER_MS
  }

  const renderPieces = (overRim: boolean) =>
    PIECES.map(
      (piece, index) =>
        Boolean(piece.overRim) === overRim && (
          <Image
            key={index}
            src={`/basket/${piece.image}.webp`}
            alt=""
            width={400}
            height={250}
            loading="eager"
            className={cn(
              'absolute h-auto transform-[translate(-50%,-50%)_rotate(var(--turn))] drop-shadow-[0_0.8cqw_0.9cqw_hsl(var(--foreground)/0.28)]',
              index < count ? DROPPED : LIFTED
            )}
            style={
              {
                top: `${((piece.y + PILE_TOP) / SCENE_HEIGHT) * 100}%`,
                left: `${(piece.x / SCENE_WIDTH) * 100}%`,
                width: `${(piece.width / SCENE_WIDTH) * 100}%`,
                '--turn': `${piece.turn}deg`,
                '--delay': `${delay(index)}ms`,
              } as CSSProperties
            }
          />
        )
    )

  return (
    <div role="img" aria-label={`Laundry basket holding about ${weight} lbs`} className="@container relative aspect-[461/580] w-full max-w-120">
      <Image src="/basket/basket-back.webp" alt="" width={922} height={944} loading="eager" className={BASKET} />
      <div className="absolute inset-0 [clip-path:polygon(-30%_-60%,130%_-60%,130%_53.8%,87%_53.8%,80.9%_55.2%,44.9%_59.8%,35.4%_58.9%,19%_53.4%,12.2%_50.6%,-30%_50.6%)]">{renderPieces(false)}</div>
      <Image src="/basket/basket-front.webp" alt="" width={922} height={944} loading="eager" className={BASKET} />
      <div className="absolute inset-0">{renderPieces(true)}</div>
    </div>
  )
}

export default LaundryBasket
