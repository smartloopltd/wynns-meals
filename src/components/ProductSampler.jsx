/*
 * src/components/ProductSampler.jsx
 * Horizontal scrolling product sampler (image cards). Uses IntersectionObserver to reveal content.
 * Notes:
 * - `onOrderClick` currently receives `item.label` (string). Passing the full `item` object is recommended
 *   so callers can access `id` / `image` / `label` reliably for prefill or analytics.
 */
import React, { useEffect, useRef, useState } from 'react'

import img01 from '../../assets/images/01_ofe_nsala.webp'
import img02 from '../../assets/images/02_egusi_soup.webp'
import img03 from '../../assets/images/03_banga_soup.webp'
import img04 from '../../assets/images/04_ofe_owerri.webp'
import img05 from '../../assets/images/05_fisherman_soup.webp'
import img06 from '../../assets/images/06_vegetable_soup.webp'
import img07 from '../../assets/images/07_party_jollof.webp'
import imgWhiteRice from '../../assets/images/white-rice-and-sauce.jpg'
import imgPepper from '../../assets/images/pepper-soup.jpg'
import imgBeans from '../../assets/images/beans-and-plantain.jpg'

export default function ProductSampler({ onOrderClick }){
  // Row definitions (exact order required)
  const premiumSoups = [
    { id: 'r1-1', image: img01, label: 'WHITE SOUP'},
    { id: 'r1-2', image: img02, label: 'EGUSI SOUP & GOAT MEAT'},
    { id: 'r1-3', image: img03, label: 'BANGA SOUP'},
    { id: 'r1-4', image: img04, label: 'OFE OWERRI'},
    { id: 'r1-5', image: img05, label: 'FISHERMAN SOUP'}
  ]

  const mainsAndSides = [
    { id: 'r2-1', image: img06, label: 'VEGETABLE SOUP'},
    { id: 'r2-2', image: img07, label: 'PARTY JOLLOF RICE'},
    { id: 'r2-3', image: imgWhiteRice, label: 'WHITE RICE & SAUCE'},
    { id: 'r2-4', image: imgPepper, label: 'PEPPER SOUP'},
    { id: 'r2-5', image: imgBeans, label: 'BEANS & PLANTAIN'}
  ]

  const containerRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(()=>{
    if (!containerRef.current) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setVisible(true) })
    }, { threshold: 0.15 })
    obs.observe(containerRef.current)
    return ()=> obs.disconnect()
  },[])

  const Card = ({item}) => (
    <div className="flex-shrink-0 w-48 snap-start product-card">
        <div className="relative rounded-lg overflow-hidden shadow-lg bg-gray-50">
        <div className="w-48 h-48 bg-gray-100">
          <img src={item.image} alt={`Winnys Meals - ${item.label}`} className="w-full h-full object-cover" loading="lazy" />
        </div>
      </div>
      <div className="mt-3 text-center text-sm font-semibold uppercase text-charcoal">{item.label}</div>
      <div className="mt-2 flex justify-center">
        <button type="button" className="bg-[#F2A900] text-white px-4 py-1 rounded text-sm" onClick={()=> onOrderClick?.(item.label)}>ORDER</button>
      </div>
    </div>
  )

  return (
    <section className="py-16 px-6 sm:px-12 bg-white" aria-label="menu-sampler">
      <div className="max-w-6xl mx-auto" ref={containerRef}>
        <h2 className="text-center font-serif text-2xl text-charcoal mb-6">Your Local Favorites, Reimagined. Order now for authentic taste.</h2>

        <div className={`transition-transform transition-opacity duration-700 ${visible? 'opacity-100 translate-y-0':'opacity-0 translate-y-6'}`}>
          {/* Row 1: Premium Soups */}
          <div className="overflow-x-auto py-4 snap-x scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            <div className="flex gap-4 items-start px-2">
              {premiumSoups.map(item => <Card key={item.id} item={item} />)}
            </div>
          </div>

          {/* Row 2: Mains & Sides */}
          <div className="overflow-x-auto py-4 snap-x scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            <div className="flex gap-4 items-start px-2">
              {mainsAndSides.map(item => <Card key={item.id} item={item} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
