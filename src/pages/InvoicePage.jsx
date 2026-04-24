/*
 * src/pages/InvoicePage.jsx
 * Page that renders a demo `Invoice` instance and provides a local `handleConfirm`.
 * Notes: This page uses a hard-coded `order` object for demo/testing; replace with real data in production.
 */
import React from 'react'
import Invoice from '../components/Invoice'

const order = {
  id: 'SOF-20260423-01',
  date: '2026-04-23',
  customer: {
    name: 'Alamah Bright',
    phone: '09055316760',
    address: 'Calabar'
  },
  items: [
    { name: 'White Soup / Fufu / Chicken', qty: 1, unit: 3500 }
  ],
  extras: [
    { name: 'Pounded Yam (swallow)', qty: 3, unit: 400 },
    { name: 'Goat meat (protein)', qty: 2, unit: 800 }
  ]
}

export default function InvoicePage(){
  const handleConfirm = (data)=>{
    // Invoice confirmed — integrate with backend or CMS as needed
    alert('Order confirmed — mark as paid or schedule delivery in your system.')
  }

  return (
    <div className="min-h-screen bg-white text-charcoal font-sans py-10">
      <div className="max-w-4xl mx-auto px-6">
        <Invoice order={order} onConfirm={handleConfirm} />
      </div>
    </div>
  )
}
