/*
 * src/App.jsx
 * Main application component (simple hash-based routing).
 * - Manages `selectedPlate` to prefill `OrderModal` when a product is chosen.
 * - `openOrder(plate)` accepts an optional plate (string or object).
 * - `handlePlaceOrder(payload)` expects { order, whatsappMessage } and uses `safeOpen`.
 * Notes:
 * - `ProductSampler` currently passes `item.label` (string); prefer passing full item objects for robust matching.
 * - Routing is intentionally minimal; consider `react-router` for more complex routes and history handling.
 */
import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import InvoicePage from './pages/InvoicePage'
import ContactPage from './pages/ContactPage'
import FaqsPage from './pages/FaqsPage'
import TermsPage from './pages/TermsPage'
import PrivacyPage from './pages/PrivacyPage'
import PartnerPage from './pages/PartnerPage'
import DeliveryExperience from './components/DeliveryExperience'
import Testimonials from './components/Testimonials'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import ProductSampler from './components/ProductSampler'
import OrderModal from './components/OrderModal'
import { WHATSAPP_NUMBER } from './config'
import { safeOpen } from './utils/dom'

export default function App(){
  const [route, setRoute] = useState(window.location.hash || '#')
  const [orderOpen, setOrderOpen] = useState(false)
  const [selectedPlate, setSelectedPlate] = useState(null)

  const isServiceRoute = route.startsWith('#service-')

  const openOrder = (plate) => { setSelectedPlate(plate || null); setOrderOpen(true) }
  const closeOrder = () => { setOrderOpen(false); setSelectedPlate(null) }

  const handlePlaceOrder = (payload) => {
    // payload shape: { order, whatsappMessage }
    const msg = payload?.whatsappMessage || ''
    if (msg) {
      safeOpen(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank')
    }
    setOrderOpen(false)
    setSelectedPlate(null)
  }

  React.useEffect(()=>{
    const onHash = ()=> setRoute(window.location.hash || '#')
    window.addEventListener('hashchange', onHash)
    return ()=> window.removeEventListener('hashchange', onHash)
  }, [])

  
  // Simple hash-based routing: '#about' -> AboutPage, otherwise render home
  if (route === '#about'){
    return (
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
        <Header onOrderClick={openOrder} />
        <AboutPage />
        <Footer />
        <FloatingWhatsApp />
        <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
      </div>
    )
  }

  if (route === '#services' || isServiceRoute){
    return (
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
        <Header onOrderClick={openOrder} />
        <ServicesPage activeServiceHash={isServiceRoute ? route : undefined} />
        <Footer />
        <FloatingWhatsApp />
        <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
      </div>
    )
  }

  if (route === '#invoice'){
    return (
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
        <Header onOrderClick={openOrder} />
        <InvoicePage />
        <Footer />
        <FloatingWhatsApp />
        <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
      </div>
    )
  }

  if (route === '#contact'){
    return (
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
        <Header onOrderClick={openOrder} />
        <ContactPage />
        <Footer />
        <FloatingWhatsApp />
        <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
      </div>
    )
  }

  if (route === '#faqs'){
    return (
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
        <Header onOrderClick={openOrder} />
        <FaqsPage />
        <Footer />
        <FloatingWhatsApp />
        <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
      </div>
    )
  }

  if (route === '#terms'){
    return (
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
        <Header onOrderClick={openOrder} />
        <TermsPage />
        <Footer />
        <FloatingWhatsApp />
        <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
      </div>
    )
  }

  if (route === '#privacy'){
    return (
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
        <Header onOrderClick={openOrder} />
        <PrivacyPage />
        <Footer />
        <FloatingWhatsApp />
        <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
      </div>
    )
  }

  if (route === '#partner'){
    return (
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
        <Header onOrderClick={openOrder} />
        <PartnerPage />
        <Footer />
        <FloatingWhatsApp />
        <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
      <Header onOrderClick={openOrder} />
      <main className="flex-1">
        <Hero onOrderClick={openOrder} />
        <ProductSampler onOrderClick={openOrder} />
        <About />
        <DeliveryExperience />
        <Testimonials />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <OrderModal open={orderOpen} onClose={closeOrder} onPlaceOrder={handlePlaceOrder} initialPlate={selectedPlate} />
    </div>
  )
}
