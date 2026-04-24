/*
 * src/components/About.jsx
 * Small informational section used on the home page.
 * Notes: purely presentational; keep copy separate from layout when translation or content updates are needed.
 */
import React from 'react'

export default function About(){
  return (
    <section className="py-16 px-6 sm:px-12 bg-white text-charcoal">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-serif text-lg sm:text-xl leading-relaxed">
          Looking for food delivery in Abuja? Saotin Food Factory offers 24-hour delivery, bringing flavor-packed meals to your doorstep.
        </p>
      </div>
    </section>
  )
}
