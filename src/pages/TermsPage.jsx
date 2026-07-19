import React from 'react'

export default function TermsPage(){
  return (
    <main className="min-h-screen bg-white text-charcoal font-sans">
      <section className="py-20 bg-[#FEFBF7]">
        <div className="max-w-5xl mx-auto px-6 sm:px-12">
          <div className="rounded-[2rem] border border-gray-100 bg-white p-10 shadow-sm">
            <p className="text-sm uppercase tracking-[0.35em] text-accent font-semibold">Policy</p>
            <h1 className="mt-4 text-4xl font-extrabold text-charcoal">Terms of Policy</h1>
            <div className="mt-10 space-y-6 text-gray-700 leading-7">
              <p>By using Winnys Meals, you agree to our policy terms, including how we handle orders, privacy, and service expectations.</p>
              <p>All orders are subject to availability and delivery area coverage. We reserve the right to update policy details at any time.</p>
              <p>Please contact hello@winnysmeals.ng for support if you have concerns about your order or delivery.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
