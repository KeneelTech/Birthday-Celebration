"use client"

import { useState } from "react"
import Image from "next/image"
import { ConfettiBurst } from "./confetti-burst"

// CHANGE THIS IMAGE PATH TO YOUR BIRTHDAY PERSON'S PHOTO
// Put your image in the /public folder and update the path below
const BIRTHDAY_PERSON_IMAGE = "/birthday-person.jpg"
const BIRTHDAY_PERSON_NAME = "Joe-Wayne"

export function BirthdayHero() {
  const [confettiTrigger, setConfettiTrigger] = useState(false)
  const [clickCount, setClickCount] = useState(0)

  const handleImageClick = () => {
    setClickCount((prev) => prev + 1)
    setConfettiTrigger(true)
    setTimeout(() => setConfettiTrigger(false), 100)
  }

  return (
    <section className="relative flex flex-col items-center justify-center py-16 px-4">
      <ConfettiBurst trigger={confettiTrigger} />
      
      {/* Animated "30" badge */}
      <div className="relative mb-8">
        <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur-xl opacity-50 animate-pulse" />
        <div className="relative bg-gradient-to-br from-primary to-accent text-primary-foreground text-7xl md:text-9xl font-bold rounded-full w-40 h-40 md:w-56 md:h-56 flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
          30
        </div>
      </div>

      {/* Birthday person image */}
      <div
        className="relative group cursor-pointer mb-8"
        onClick={handleImageClick}
        title="Click me for confetti!"
      >
        <div className="absolute -inset-2 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity animate-spin-slow" />
        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-card shadow-2xl">
          <Image
            src={BIRTHDAY_PERSON_IMAGE}
            alt={`${BIRTHDAY_PERSON_NAME}'s birthday photo`}
            fill
            //className="object-cover"
            priority
          />
        </div>
        {clickCount > 0 && (
          <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold animate-bounce">
            {clickCount}
          </div>
        )}
      </div>

      {/* Birthday message */}
      <h1 className="text-4xl md:text-6xl font-bold text-center mb-4 text-balance">
        <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Happy 30th Birthday
        </span>
      </h1>
      <h2 className="text-2xl md:text-4xl font-semibold text-foreground/80 mb-6 text-center">
        {BIRTHDAY_PERSON_NAME}!
      </h2>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </section>
  )
}
