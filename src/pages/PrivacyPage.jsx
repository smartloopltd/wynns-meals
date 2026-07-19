import React from 'react'

export default function PrivacyPage(){
  return (
    <main className="min-h-screen bg-white text-charcoal font-sans">
      <section className="py-20 bg-[#FEFBF7]">
        <div className="max-w-5xl mx-auto px-6 sm:px-12">
          <div className="rounded-[2rem] border border-gray-100 bg-white p-10 shadow-sm">
            <p className="text-sm uppercase tracking-[0.35em] text-accent font-semibold">Privacy</p>
            <h1 className="mt-4 text-4xl font-extrabold text-charcoal">Privacy Policy</h1>
            <div className="mt-10 space-y-6 text-gray-700 leading-7">
              <p>We respect your privacy. Any information you send through this site is used only to process your orders and communicate with you.</p>
              <p>We do not sell your personal data. Your contact details are stored securely and only used for order fulfillment and support.</p>
              <p>If you have questions about privacy, email hello@winnysmeals.ng.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
