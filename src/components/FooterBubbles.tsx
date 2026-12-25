'use client'

import { Fragment, useEffect, useRef, type CSSProperties } from 'react'
import { BRAND } from '@/constant/brand'
import { cn } from '@/lib/utils'
import styles from './Footer.module.css'

const WORDS = BRAND.name.toUpperCase().split(' ')

// Letters that move on their own lose the font's pair spacing. Only this pair needs it back.
const KERNING: Record<string, string> = { WO: '-0.024em' }

const random = (min: number, max: number) => min + Math.random() * (max - min)

/** Fills the layer with bubbles that float up, pop, and start again. Returns the clean-up. */
function startBubbles(stage: HTMLElement, layer: HTMLElement) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const floating = new Set<HTMLElement>()
  let visible = false
  let width = 0

  const add = (x: number, y: number, size: number, path: { climb: number; time: number; delay: number; beat: number; drift: number; opacity: number }) => {
    const bubble = document.createElement('span')
    bubble.className = styles.bubble
    // Without motion they simply hang where they would have been
    const bottom = still ? (path.climb * -path.delay) / path.time + y : y - 0.3
    bubble.style.cssText = `left:calc(50% + ${x}em);bottom:${bottom}em;opacity:${path.opacity};--size:${size}em;--climb:${path.climb}em;--time:${path.time}s;--delay:${path.delay}s;--beat:${path.beat}s;--drift:${path.drift}em`
    // Only the climb ever ends. A cluster pops one after another, not all at once.
    bubble.addEventListener('animationend', () => {
      setTimeout(() => floating.has(bubble) && pop(bubble), random(0, 320))
    })
    layer.append(bubble)
    floating.add(bubble)
  }

  const setRunning = () => {
    floating.forEach((bubble) =>
      bubble.getAnimations().forEach((animation) => {
        if (visible && animation.playState === 'paused') animation.play()
        if (!visible && animation.playState === 'running') animation.pause()
      })
    )
  }

  const fill = () => {
    layer.replaceChildren()
    floating.clear()
    const em = parseFloat(getComputedStyle(stage).fontSize)
    const half = stage.clientWidth / em / 2
    const height = stage.clientHeight / em
    const count = Math.round(half * (height + 0.3) * 8)
    for (let i = 0; i < count; i++) {
      const climb = 0.3 + height * random(0.45, 0.97)
      const time = climb / random(0.065, 0.12)
      const path = {
        climb,
        time,
        delay: (-time * (i + Math.random())) / count,
        beat: random(2.4, 4.2),
        drift: random(0.02, 0.07),
        opacity: random(0.75, 1),
      }
      // Golden-ratio steps spread them evenly without a visible pattern
      const x = half * (((i * 0.618034) % 1) * 2 - 1)
      const size = 0.06 + 0.27 * Math.random() ** 2
      add(x, 0, size, path)
      if (i % 3 > 0) continue
      // Some travel as a cluster, pressed into each other
      const friends = 1 + Math.round(Math.random() * 2)
      let angle = random(0, 6)
      for (let k = 0; k < friends; k++) {
        const small = size * random(0.35, 0.8)
        const reach = ((size + small) / 2) * random(0.6, 0.85)
        add(x + Math.cos(angle) * reach, Math.sin(angle) * reach, small, path)
        angle += random(1.2, 2.4)
      }
    }
    setRunning()
  }

  const splash = (x: number, y: number, size: number) => {
    const count = Math.round(Math.min(11, 6 + size / 12))
    const turn = random(0, 6)
    for (let i = 0; i < count; i++) {
      const droplet = document.createElement('span')
      const angle = turn + (i / count) * Math.PI * 2 + random(-0.2, 0.2)
      const reach = size * random(0.62, 0.95)
      const at = (distance: number, fall = 0) =>
        `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance + fall}px)`
      droplet.className = styles.droplet
      droplet.style.cssText = `left:${x}px;top:${y}px;--size:${Math.max(2, size * random(0.05, 0.1))}px`
      layer.append(droplet)
      droplet.animate(
        [
          { transform: at(size * 0.45), opacity: 1 },
          { transform: at(reach), opacity: 1, offset: 0.5 },
          { transform: `${at(reach * 1.1, size * 0.22)} scale(0.3)`, opacity: 0 },
        ],
        { duration: random(300, 440), easing: 'cubic-bezier(0.1, 0.7, 0.4, 1)' }
      ).onfinish = () => droplet.remove()
    }
  }

  const pop = (bubble: HTMLElement) => {
    floating.delete(bubble)
    const box = bubble.getBoundingClientRect()
    const origin = layer.getBoundingClientRect()
    const climbing = bubble.getAnimations()
    climbing.forEach((animation) => animation.pause())
    const burst = still
      ? bubble.animate({ opacity: 0 }, 150)
      : bubble.animate({ scale: 1.28, opacity: 0 }, { duration: 130, easing: 'ease-out' })
    burst.onfinish = () => {
      bubble.style.visibility = 'hidden'
      // A new one sets off from the bottom a little later
      setTimeout(() => {
        if (!bubble.isConnected) return
        bubble.style.visibility = ''
        floating.add(bubble)
        climbing.forEach((animation) => {
          animation.effect?.updateTiming({ delay: 0 })
          animation.currentTime = 0
          animation.play()
        })
        setRunning()
      }, random(600, 2500))
    }
    if (!still) splash(box.x + box.width / 2 - origin.x, box.y + box.height / 2 - origin.y, box.width)
  }

  /** The bubble under the pointer. `slack` gives tiny ones a finger-sized target. */
  const bubbleAt = (event: PointerEvent, slack: number) => {
    let nearest: HTMLElement | undefined
    let best = slack
    floating.forEach((bubble) => {
      const box = bubble.getBoundingClientRect()
      const radius = box.width / 2
      const distance = Math.hypot(event.clientX - box.x - radius, event.clientY - box.y - radius) - radius
      if (distance < best) {
        best = distance
        nearest = bubble
      }
    })
    return nearest
  }

  const onDown = (event: PointerEvent) => {
    const bubble = bubbleAt(event, event.pointerType === 'touch' ? 14 : 5)
    if (bubble) pop(bubble)
  }
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'touch') stage.classList.toggle(styles.overBubble, !!bubbleAt(event, 5))
  }

  // Runs once right away, then whenever the width changes
  const resize = new ResizeObserver(() => {
    if (stage.clientWidth === width) return
    width = stage.clientWidth
    fill()
  })
  // Nothing drifts or pops while the footer is out of sight
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    setRunning()
  })
  resize.observe(stage)
  sight.observe(stage)
  stage.addEventListener('pointerdown', onDown)
  stage.addEventListener('pointermove', onMove)

  return () => {
    resize.disconnect()
    sight.disconnect()
    stage.removeEventListener('pointerdown', onDown)
    stage.removeEventListener('pointermove', onMove)
    floating.clear()
    layer.replaceChildren()
  }
}

/** Lets the letters spring up the first time they come into view. Returns the clean-up. */
function raiseNameOnce(stage: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  stage.classList.add(styles.waiting)
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      stage.classList.add(styles.rising)
      stage.classList.remove(styles.waiting)
    },
    { threshold: 0.45 }
  )
  observer.observe(stage)
  return () => {
    observer.disconnect()
    stage.classList.remove(styles.waiting, styles.rising)
  }
}

const FooterBubbles = () => {
  const stageRef = useRef<HTMLDivElement>(null)
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const layer = layerRef.current
    if (!stage || !layer) return
    const stopName = raiseNameOnce(stage)
    const stopBubbles = startBubbles(stage, layer)
    return () => {
      stopName()
      stopBubbles()
    }
  }, [])

  return (
    <div ref={stageRef} className={cn(styles.stage, 'font-heading')} aria-hidden="true">
      <div className={styles.name}>
        {WORDS.map((word, w) => (
          <Fragment key={word}>
            <span className={styles.word}>
              {[...word].map((letter, i) => (
                <span
                  key={i}
                  className={styles.letter}
                  style={{ '--i': w * WORDS[0].length + i, marginLeft: KERNING[word[i - 1] + letter] } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>{' '}
          </Fragment>
        ))}
      </div>
      <div ref={layerRef} className={styles.bubbles} />
    </div>
  )
}

export default FooterBubbles
