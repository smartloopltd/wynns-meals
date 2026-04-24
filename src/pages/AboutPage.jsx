/*
 * src/pages/AboutPage.jsx
 * Full 'About' page content. Keeps the page as a standalone route in the simple hash-router.
 * Notes: large copy blocks are placed in JSX directly; consider externalizing to markdown or CMS for maintainability.
 */
import React from 'react'

export default function AboutPage(){
  return (
    <div className="min-h-screen flex flex-col font-sans text-charcoal bg-white">
      <main className="flex-1 py-20 px-6 sm:px-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-6">Saotin Food Factory — Where Tradition Meets Care</h1>

          <div className="prose prose-lg text-gray-800">
            <p>
              We are a culinary hub in Kurudu, FCT Abuja, focused on bringing authentic Nigerian dishes to more plates without losing the soul of home cooking. Our kitchen was born from a simple idea: great food starts with respect for ingredients and the people who eat it. That belief guides everything we do.
            </p>

            <p>
              Our signature, the Royal Egusi, is prepared with time-honoured techniques and the highest standards of hygiene. We combine traditional recipes with professional-scale practices to ensure consistent flavour, texture and safety — whether you order for one or cater for a family gathering in Post Housing Estate and beyond.
            </p>

            <p>
              Beyond flavour, we are committed to feeding our community. We source responsibly, maintain strict cleanliness in our kitchens, and work to make wholesome, familiar meals accessible to neighbours across Kurudu and neighbouring areas.
            </p>

            <h3 className="mt-6">Our Mission</h3>
            <p>
              To bridge the gap between traditional home-cooked taste and professional food production, delivering safe, authentic Nigerian cuisine that feels like home — every time.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
