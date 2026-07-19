/*
 * src/pages/ServicesPage.jsx
 * Exports `services` data used across components and renders the services page.
 * Notes:
 * - The `services` array is consumed by `Header` and `Footer` for search and links; consider a central data module for reuse.
 */
import React from 'react'
import contractImg from '../../assets/services_image/contract_cooking.jpg'
import eventImg from '../../assets/services_image/event_catering.jpg'
import bulkImg from '../../assets/services_image/bulk_soup_hub.jpg'
import chefImg from '../../assets/services_image/private_chef_services.jpg'
import consultImg from '../../assets/services_image/kitchen_consulting.jpg'

export const services = [
  {
    title: 'Contract Cooking',
    img: contractImg,
    copy: 'Reliable daily or weekly meal supplies for offices, schools, and organizations across Abuja. We streamline your food logistics with fresh, professional nutrition.'
  },
  {
    title: 'Event Catering',
    img: eventImg,
    copy: 'Comprehensive food management for weddings, birthdays, and corporate gatherings. We handle the kitchen entirely so you can focus on your guests.'
  },
  {
    title: 'Bulk Soup Hub',
    img: bulkImg,
    copy: 'Premium 5 liter and 10 liter soup and stew bowls for busy families and professionals. Authentic flavors, perfectly portioned and ready for your freezer.'
  },
  {
    title: 'Private Chef Services',
    img: chefImg,
    copy: 'Personalized, high end dining experiences delivered in the comfort of your private residence. Professional culinary mastery tailored to your specific taste.'
  },
  {
    title: 'Kitchen Consulting',
    img: consultImg,
    copy: 'Technical expertise in menu planning and kitchen workflow for new food vendors. We optimize your setup for maximum operational efficiency.'
  }
]

export default function ServicesPage({ activeServiceHash }){
  React.useEffect(()=>{
    if (activeServiceHash && activeServiceHash.startsWith('#service-')){
      const target = document.querySelector(activeServiceHash)
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [activeServiceHash])

  return (
    <div className="min-h-screen bg-white text-charcoal font-sans">
      <main className="py-16 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-accent"></h1>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A]">Authentic meals, delivered with care.</p>
          </header>

          <section id="menu" className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 scroll-mt-24">
            {services.map((s)=> (
              <article id={`service-${s.title.replace(/\s+/g, '-').toLowerCase()}`} key={s.title} className="service-card border border-gray-100 rounded shadow-sm bg-white" style={{borderRadius: '0.5rem'}}>
                <div className="w-full h-48 sm:h-56 lg:h-44 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover block"
                    style={ (s.title === 'Private Chef Services' || s.title === 'Kitchen Consulting') ? { objectPosition: '50% 20%' } : undefined }
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-accent font-semibold text-lg">{s.title}</h3>
                  <p className="mt-2 text-[#1A1A1A] text-sm leading-relaxed">{s.copy}</p>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  )
}
