/*
 * src/components/Footer.jsx
 * Footer contains quick links and a list of services (imported from `ServicesPage`).
 * Notes:
 * - The `services` array is imported for convenience; this couples the footer to that module.
 *   Consider exporting a shared data module if multiple components consume the same list.
 */
import React from 'react'
import smartloop from '../../assets/dev.image/smartlooplimited_logo.jpg'
import { services } from '../pages/ServicesPage'

export default function Footer(){
  return (
    <footer className="bg-charcoal text-white py-8">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="font-semibold text-lg text-accent">Winnys Meals</div>
          <div className="text-sm text-white/70 mt-2">© {new Date().getFullYear()} Winnys Meals</div>
          <div className="mt-4 flex items-center gap-2">
            <img src={smartloop} alt="smartloop" className="h-4 object-contain" />
            <div className="text-white/70 text-[10px]">Powered by smartloopLimited</div>
          </div>
        </div>

        <nav aria-label="Support">
          <h4 className="font-medium mb-2 text-accent">Support</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="#faqs" className="inline-block text-white/80 hover:underline transition-transform duration-300 hover:scale-105">FAQs</a></li>
            <li><a href="#terms" className="inline-block text-white/80 hover:underline transition-transform duration-300 hover:scale-105">Terms of Policy</a></li>
            <li><a href="#privacy" className="inline-block text-white/80 hover:underline transition-transform duration-300 hover:scale-105">Privacy Policy</a></li>
            <li><a href="#partner" className="inline-block text-white/80 hover:underline transition-transform duration-300 hover:scale-105">Become a Partner</a></li>
            <li><a href="#about" className="inline-block text-white/80 hover:underline transition-transform duration-300 hover:scale-105">About Us</a></li>
          </ul>
        </nav>

        <nav aria-label="Services">
          <h4 className="font-medium mb-2 text-accent">Services</h4>
          <ul className="space-y-1 text-sm">
            {services.map(s => (
              <li key={s.title}><a href={`#service-${s.title.replace(/\s+/g, '-').toLowerCase()}`} className="inline-block text-white/80 hover:underline transition-transform duration-300 hover:scale-105">{s.title}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
