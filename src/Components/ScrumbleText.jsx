import React, { useEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const ScrumbleText = ({text}) => {
  const textRef = useRef(null)
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()'

  useGSAP(() => {
    const scrambleText = () => {
      const element = textRef.current
      if (!element) return

      const originalText = text
      let iterations = 0
      const maxIterations = 5

      const interval = setInterval(() => {
        element.textContent = originalText
          .split('')
          .map((letter, index) => {
            if (index < iterations) {
              return originalText[index]
            }
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join('')

        if (iterations >= maxIterations) {
          clearInterval(interval)
          element.textContent = originalText 
        }

        iterations += 1
      }, 50)
    }

    scrambleText()
  }, [text])

  return (
    <div ref={textRef} className="font-['mono']">
      {text}
    </div>
  )
}

export default ScrumbleText