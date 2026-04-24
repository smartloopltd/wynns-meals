/*
 * src/components/Testimonials.jsx
 * Simple auto-advancing testimonials slider.
 * Notes:
 * - Uses `setInterval` to auto-advance; ensure the interval is cleared on unmount (already handled).
 * - Avatar adjustments are applied via inline styles for fine-grained control per image.
 */
import React, {useState, useEffect} from 'react'
import chidima from '../../assets/testimonials_image/Chidima_Nnamani.jpg'
import aisha from '../../assets/testimonials_image/Aisha_Bello.jpg'
import audu from '../../assets/testimonials_image/Audu_Martins.jpg'
import ekene from '../../assets/testimonials_image/Ekene_Festus.jpg'
import ayomide from '../../assets/testimonials_image/Ayomide_Kosoko.jpg'
import wale from '../../assets/testimonials_image/Wale_Richard.jpg'

const data = [
  {
    name: 'Chidima Nnamani',
    title: 'Nutrition & Quality Analyst',
    address: 'Near Lt Gen Ln Yusuf Rd, Kurudu Barracks, FCT.',
    quote: 'Consistently high quality and attention to nutrition — highly recommended.',
    avatar: chidima
  },
  {
    name: 'Aisha Bello',
    title: 'Operations Coordinator',
    address: '335 Lt Col Ai Ibiyeye Cl, Kurudu Barracks, FCT.',
    quote: 'Efficient operations and delicious meals every time.',
    avatar: aisha
  },
  {
    name: 'Audu Martins',
    title: 'Logistics & Supply Supervisor',
    address: '13-9 Major General SO Otubu Rd, Kurudu Barracks, FCT.',
    quote: 'Reliable service and timely deliveries — great partner.',
    avatar: audu
  },
  {
    name: 'Ekene Festus',
    title: 'Technical Services Manager',
    address: '2-14 Cdre Wk Ogunbiyi Cl, Kurudu Barracks, FCT.',
    quote: 'Excellent technical consistency in food prep and packaging.',
    avatar: ekene
  },
  {
    name: 'Ayomide Kosoko',
    title: 'Brand Strategy Specialist',
    address: 'M.B Bawa Close, Kurudu Barracks, FCT.',
    quote: 'Brand-worthy taste and presentation every order.',
    avatar: ayomide
  },
  {
    name: 'Wale Richard',
    title: 'Hospitality Operations Lead',
    address: '13 Major General JTU Aguiyi-Ironsi Rd, Kurudu Barracks, FCT.',
    quote: 'Professional hospitality standards and delicious food.',
    avatar: wale
  }
]

export default function Testimonials(){
  const [idx,setIdx] = useState(0)
  useEffect(()=>{
    const t = setInterval(()=> setIdx(i=> (i+1)%data.length), 5000)
    return ()=> clearInterval(t)
  },[])

  return (
    <section className="py-16 px-6 sm:px-12 bg-black text-white">
      <div className="max-w-2xl mx-auto text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/20">
            {
              (() => {
                // Per-image adjustments: objectPosition and optional scale to 'zoom out'
                const posMap = {
                  'Ekene Festus': '50% 55%',
                }
                const scaleMap = {
                  // scale < 1 reduces zoom (zooms out)
                  'Ekene Festus': 0.82
                }

                const objPos = posMap[data[idx].name] || '50% 50%'
                const scale = scaleMap[data[idx].name] ?? 1

                return (
                  <img
                      src={data[idx].avatar}
                      alt={`Saotin Food Factory - Testimonial from ${data[idx].name}`}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: objPos, transform: `scale(${scale})`, transformOrigin: 'center' }}
                    />
                )
              })()
            }
          </div>
          <blockquote className="text-lg sm:text-xl font-medium">"{data[idx].quote}"</blockquote>
          <div className="text-sm font-semibold">{data[idx].name}</div>
          <div className="text-sm text-white/70">{data[idx].title}</div>
          <div className="text-sm text-white/70">{data[idx].address}</div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {data.map((_,i)=> (
            <button key={i} type="button" aria-label={`slide-${i}`} onClick={()=>setIdx(i)} className={`w-3 h-3 rounded-full ${i===idx? 'bg-white':'bg-white/30'}`}></button>
          ))}
        </div>
      </div>
    </section>
  )
}
