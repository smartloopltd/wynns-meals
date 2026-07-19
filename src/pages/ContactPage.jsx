import React from 'react'

export default function ContactPage(){
  return (
    <main className="min-h-screen bg-white text-charcoal font-sans">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8F5EE] via-white to-[#F2A900]/10 py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-accent font-semibold">Get in touch</p>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-charcoal">
                Get in and eat with us
              </h1>
              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-8 text-gray-700">
                Have a question, catering request, or just want to say hello? Fill out the form below and our team will get back to you shortly.
              </p>

              <div className="mt-10 space-y-4 text-sm sm:text-base text-gray-700">
                <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100 transition-transform duration-300 hover:scale-105">
                  <p className="font-semibold text-charcoal">Location</p>
                  <p className="mt-2 text-gray-600">25 Flavor Lane, Garki II, Abuja, Nigeria</p>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100 transition-transform duration-300 hover:scale-105">
                  <p className="font-semibold text-charcoal">Phone</p>
                  <p className="mt-2 text-gray-600">+234 800 123 4567</p>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100 transition-transform duration-300 hover:scale-105">
                  <p className="font-semibold text-charcoal">Email</p>
                  <p className="mt-2 text-gray-600">hello@winnysmeals.ng</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-white/80 bg-white transition-transform duration-300 hover:scale-105">
              <iframe
                title="Winnys Meals location map"
                src="https://maps.google.com/maps?q=Abuja%20Nigeria&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-96 sm:h-[420px] border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-start">
          <div className="rounded-[2rem] border border-gray-100 bg-[#FEFBF7] p-8 shadow-sm transition-transform duration-300 hover:scale-105">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">Send us a message</h2>
            <p className="mt-3 text-gray-600 max-w-2xl">
              Share your order details, event plans, or delivery questions and we’ll be in touch with a fresh, delicious solution.
            </p>

            <form onSubmit={e => e.preventDefault()} className="mt-8 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-charcoal">Name</span>
                  <input type="text" placeholder="Your name" className="mt-2 w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-charcoal">Email</span>
                  <input type="email" placeholder="you@example.com" className="mt-2 w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" />
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-charcoal">Message</span>
                <textarea rows="6" placeholder="Tell us what you need..." className="mt-2 w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" />
              </label>

              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-accent/50">
                Submit Request
              </button>
            </form>
          </div>

          <div className="rounded-[2rem] border border-gray-100 bg-charcoal/5 p-10 shadow-sm transition-transform duration-300 hover:scale-105">
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-accent font-semibold">Contact details</p>
                <h3 className="mt-3 text-2xl font-bold text-charcoal">We’re here for you</h3>
                <p className="mt-3 text-gray-700 leading-7">
                  Whether you’re ordering for pickup, delivery, or catering, our kitchen team is ready to make your mealtime effortless.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-5 shadow-sm border border-gray-100">
                  <p className="text-sm font-semibold text-charcoal">Address</p>
                  <p className="mt-2 text-gray-600">25 Flavor Lane, Garki II, Abuja</p>
                </div>
                <div className="rounded-3xl bg-white p-5 shadow-sm border border-gray-100">
                  <p className="text-sm font-semibold text-charcoal">Phone</p>
                  <p className="mt-2 text-gray-600">+234 800 123 4567</p>
                </div>
                <div className="rounded-3xl bg-white p-5 shadow-sm border border-gray-100 sm:col-span-2">
                  <p className="text-sm font-semibold text-charcoal">Email</p>
                  <p className="mt-2 text-gray-600">hello@winnysmeals.ng</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
