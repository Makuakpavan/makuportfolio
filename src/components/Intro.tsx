import { useState } from 'react'
import { useReducedMotion } from '../hooks'

export function Intro() {
  const calm = useReducedMotion()
  const [visible, setVisible] = useState(true)

  if (calm || !visible) return null

  return (
    <div
      className="intro-overlay"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false)
      }}
    >
      <div className="intro-mark">
        <span className="intro-monogram">M</span>
        <span className="intro-name">MAKU AKPAVAN</span>
        <span className="intro-caption">Independent developer · Jos, Nigeria</span>
        <span className="intro-progress" />
      </div>
    </div>
  )
}
