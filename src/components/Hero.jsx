/*
 * src/components/Hero.jsx
 * Hero / hero-carousel using `framer-motion`. Simple timed slide rotation.
 * Notes:
 * - `startTimer` / `stopTimer` use `setTimeout` and are restarted on `index` change; be mindful of rapid updates.
 * - Heavy animations can affect performance on low-end devices; consider reduced-motion preferences.
 */
import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import egusiImg from '../../assets/images/02_egusi_soup.webp'
import jollofImg from '../../assets/images/07_party_jollof.webp'
import pepperImg from '../../assets/images/pepper-soup.jpg'

const slides = [
  {
    id: 1,
    bg: egusiImg,
    main: 'FRESHLY PREPARED AND ENJOYABLE',
    sub: 'Taste the heart of tradition with our Royal Egusi.'
  },
  {
    id: 2,
    bg: jollofImg,
    main: 'FRESHLY PREPARED AND ENJOYABLE',
    sub: 'The Abuja favorite, delivered hot to your door.'
  },
  {
    id: 3,
    bg: pepperImg,
    main: 'FRESHLY PREPARED AND ENJOYABLE',
    sub: 'Warm, comforting pepper soup to soothe the soul.'
  }
]

export default function Hero({ onOrderClick }){
  const [index, setIndex] = useState(0)
  const timer = useRef(null)

  useEffect(()=>{
    startTimer()
    return stopTimer
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  function startTimer(){
    stopTimer()
    timer.current = setTimeout(()=>{
      setIndex(i => (i + 1) % slides.length)
    }, 15000)
  }

  function stopTimer(){
    if(timer.current) clearTimeout(timer.current)
  }

  function goTo(i){
    setIndex(i)
  }

  return (
    <section id="hero" className="relative min-h-[80vh] sm:min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence initial={false} mode="wait">
          {slides.map((s, i)=> i === index && (
            <motion.div
              key={s.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="absolute inset-0 bg-center bg-cover"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.35)), url(${s.bg})`
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      <div className="relative z-10 w-full px-6 sm:px-12 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-tight font-sans">
            {slides[0].main}
          </h1>

          <motion.p
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-white/90"
          >{slides[index].sub}</motion.p>

          <div className="mt-8 flex justify-center gap-3">
            <a href="#services" className="inline-block bg-white text-charcoal font-semibold px-6 py-3 rounded shadow transition-transform duration-300 hover:scale-105">VIEW OUR MENU</a>
            <button type="button" onClick={onOrderClick} className="inline-block bg-accent text-white font-semibold px-6 py-3 rounded shadow transition-transform duration-300 hover:scale-105">ORDER NOW</button>
          </div>
        </div>
      </div>

      {/* Progress bar and dots removed as requested */}
    </section>
  )
}
