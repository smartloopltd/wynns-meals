/*
 * src/components/FloatingWhatsApp.jsx
 * Small persistent CTA linking to the business WhatsApp. Uses `WHATSAPP_NUMBER` from `src/config.js`.
 * Notes:
 * - Phone number is centralized for easier updates; avoid scattering contact info across components.
 */
import React from 'react'
import { WHATSAPP_NUMBER } from '../config'

export default function FloatingWhatsApp(){
  const phone = WHATSAPP_NUMBER
  const msg = encodeURIComponent('Hello, I would like to book/order. Please assist.')
  return (
    <a href={`https://wa.me/${phone}?text=${msg}`} target="_blank" rel="noreferrer" aria-label="chat-whatsapp" className="fixed right-4 bottom-6 z-50 flex items-end gap-3">
      <div className="hidden sm:flex items-center bg-white/90 rounded-full px-3 py-2 shadow-lg">
        <span className="text-sm font-medium text-charcoal">Chat / Book</span>
      </div>
      <div className="relative">
        <div className="absolute -inset-2 rounded-full bg-saotinGreen/30 animate-pulse blur-md" aria-hidden="true" />
        <div className="w-16 h-16 rounded-full bg-saotinGreen flex items-center justify-center shadow-lg transform transition-transform hover:scale-105">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M20.52 3.48A11.9 11.9 0 0 0 12.01.5C6.02.5 1.49 4.92 1.49 10c0 1.74.47 3.43 1.36 4.93L.5 23.5l8.8-2.29a11.48 11.48 0 0 0 6.7 1.96h.02c5.99 0 10.52-4.42 10.52-9.5 0-2.54-.98-4.96-2.99-6.9zM12.01 20.5c-1.92 0-3.81-.48-5.45-1.39l-.39-.22-5.24 1.36 1.39-4.13-.25-.41A8.98 8.98 0 0 1 3 10c0-4.42 4.02-8 9.01-8 4.99 0 8.99 3.58 8.99 8s-4 8.5-9 8.5z"/></svg>
        </div>
      </div>
    </a>
  )
}
