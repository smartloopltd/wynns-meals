/*
 * src/components/DeliveryExperience.jsx
 * Presentational component showing delivery imagery and messaging.
 * Notes: purely visual; ensure images are optimized for web delivery (compressed & responsive).
 */
import React from 'react'
import deliveryOne from '../../assets/images/door-delivery001.jpg'
import deliveryTwo from '../../assets/images/door-delivery002.jpg'

export default function DeliveryExperience(){
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="overflow-hidden">
            <div className="w-full h-80 sm:h-[520px] relative group">
              <img src={deliveryOne} alt="Saotin Food Factory - Fast delivery across Abuja" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 flex items-end sm:items-center justify-center p-6">
                <h3 className="font-serif text-white text-xl sm:text-3xl drop-shadow-lg">Fast & Reliable</h3>
              </div>
            </div>
          </div>

          <div className="overflow-hidden border-l md:border-l-2 border-white">
            <div className="w-full h-80 sm:h-[520px] relative group">
              <img src={deliveryTwo} alt="Saotin Food Factory - Delivery to your doorstep in Abuja" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 flex items-end sm:items-center justify-center p-6">
                <h3 className="font-serif text-white text-xl sm:text-3xl drop-shadow-lg">Right to your Doorstep</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
