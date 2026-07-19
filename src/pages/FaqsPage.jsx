import React from 'react'

export default function FaqsPage(){
  return (
    <main className="min-h-screen bg-white text-charcoal font-sans">
      <section className="py-20 bg-[#FEFBF7]">
        <div className="max-w-5xl mx-auto px-6 sm:px-12">
          <div className="rounded-[2rem] border border-gray-100 bg-white p-10 shadow-sm">
            <p className="text-sm uppercase tracking-[0.35em] text-accent font-semibold">FAQ</p>
            <h1 className="mt-4 text-4xl font-extrabold text-charcoal">Frequently Asked Questions</h1>
            <div className="mt-10 space-y-8">
              <div>
                <h2 className="text-xl font-semibold text-charcoal">How do I place an order?</h2>
                <p className="mt-3 text-gray-600 leading-7">Use the Order button in the header, or click any ‘Order Now’ button on our site to start a WhatsApp order with your meal preferences.</p>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-charcoal">Do you deliver across Abuja?</h2>
                <p className="mt-3 text-gray-600 leading-7">Yes. We deliver within Abuja and nearby communities with fast, contactless service.</p>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-charcoal">Can I book catering for an event?</h2>
                <p className="mt-3 text-gray-600 leading-7">Absolutely. Tell us your event date, guest count, and menu preference in the order form or via WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
