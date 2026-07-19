/*
 * src/components/OrderModal.jsx
 * Modal UI for building plates, adding extras, and collecting customer info.
 * Behaviour highlights:
 * - Supports `initialPlate` to prefill builder (accepts string label or simple object).
 * - Calls `onPlaceOrder({ order, whatsappMessage })` when placing an order; parent may open WhatsApp.
 * - Uses local validation (simple checks). Consider server-side validation for production.
 * Notes:
 * - Pricing constants are defined here for now; moving pricing to a central config or API makes updates safer.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { WHATSAPP_NUMBER } from '../config'
import { safeOpen } from '../utils/dom'

// Pricing constants
const BASE_PRICE = 3500
const EXTRA_SWALLOW_PRICE = 400
const EXTRA_PROTEIN_PRICE = 800

// Data sets
const SOUPS = [
  'White Soup',
  'Egusi Soup',
  'Banga Soup',
  'Ofe Owerri',
  'Fisherman Soup',
  'Vegetable Soup',
  'Party Jollof Rice',
  'White Rice & Sauce',
  'Beans & Plantain',
  'Pepper Soup',
]

// Meals that are standalone (no swallow required)
const STANDALONE_MEALS = ['Party Jollof Rice', 'White Rice & Sauce', 'Beans & Plantain', 'Pepper Soup']

const SWALLOWS = ['Eba', 'Fufu', 'Amala', 'Semovita', 'Pounded Yam']

const PROTEINS = ['Chicken', 'Turkey', 'Goat meat', 'Beef', 'Fish']

export default function OrderModal({ open, onClose, onPlaceOrder, initialPlate }) {
  // Builder (linear)
  const [soup, setSoup] = useState('')
  const [swallow, setSwallow] = useState('')
  const [protein, setProtein] = useState('')

  // Cart
  const [cart, setCart] = useState([]) // {soup, swallow, protein}

  // Extras
  const [extraSwallows, setExtraSwallows] = useState(() => SWALLOWS.reduce((a, s) => ({ ...a, [s]: 0 }), {}))
  const [extraProteins, setExtraProteins] = useState(() => PROTEINS.reduce((a, p) => ({ ...a, [p]: 0 }), {}))

  // Customer
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  // Reset builder when modal opens and prefill from `initialPlate` when provided
  useEffect(() => {
    if (!open) return
    if (initialPlate) {
      const label = typeof initialPlate === 'object' ? (initialPlate.label || '') : String(initialPlate)
      const norm = label.toLowerCase()
      const matchedSoup = SOUPS.find(s => norm.includes(s.toLowerCase())) || SOUPS.find(s => s.toLowerCase().includes(norm))
      const matchedProtein = PROTEINS.find(p => norm.includes(p.toLowerCase()))
      setSoup(matchedSoup || '')
      setProtein(matchedProtein || '')
      setSwallow('')
      return
    }

    setSoup('')
    setSwallow('')
    setProtein('')
  }, [open, initialPlate])

  // detect small mobile (<=431px) for custom dropdown behavior
  // Extras helpers
  const incExtraSwallow = (k) => setExtraSwallows(s => ({ ...s, [k]: s[k] + 1 }))
  const decExtraSwallow = (k) => setExtraSwallows(s => ({ ...s, [k]: Math.max(0, s[k] - 1) }))

  const incExtraProtein = (k) => setExtraProteins(s => ({ ...s, [k]: s[k] + 1 }))
  const decExtraProtein = (k) => setExtraProteins(s => ({ ...s, [k]: Math.max(0, s[k] - 1) }))

  // Derived flags for builder logic
  const requiresSwallow = !!soup && !STANDALONE_MEALS.includes(soup)
  const showProtein = requiresSwallow ? !!swallow : !!soup
  const swallowOk = requiresSwallow ? !!swallow : true
  const canAddPlate = !!soup && swallowOk && !!protein

  // Cart operations
  const addPlate = () => {
    const swallowOk = requiresSwallow ? !!swallow : true
    if (!soup || !swallowOk || !protein) return
    setCart(c => [...c, { soup, swallow, protein }])
    setSoup('')
    setSwallow('')
    setProtein('')
  }
  const removePlate = (i) => setCart(c => c.filter((_, idx) => idx !== i))

  // Totals
  const totalExtraSwallows = useMemo(() => Object.values(extraSwallows).reduce((a, b) => a + b, 0), [extraSwallows])
  const totalExtraProteins = useMemo(() => Object.values(extraProteins).reduce((a, b) => a + b, 0), [extraProteins])

  const platesTotal = cart.length * BASE_PRICE
  const extrasTotal = totalExtraSwallows * EXTRA_SWALLOW_PRICE + totalExtraProteins * EXTRA_PROTEIN_PRICE
  const grandTotal = platesTotal + extrasTotal

  // Validation: customer form
  const customerValid = name.trim().length > 0 && phone.trim().length >= 10 && address.trim().length > 0

  // WhatsApp message
  const generateWhatsAppMessage = () => {
    const lines = []
    lines.push('Winnys Meals - New Order')
    lines.push('')
    lines.push('Customer:')
    lines.push(`Name: ${name.trim()}`)
    lines.push(`Phone: ${phone.trim()}`)
    lines.push(`Address: ${address.trim()}`)
    lines.push('')
    lines.push('Plates:')
    if (cart.length === 0) lines.push('- (none)')
    cart.forEach((p, i) => lines.push(`${i + 1}. ${p.soup} / ${p.swallow} / ${p.protein} ₦${BASE_PRICE.toLocaleString()}`))
    lines.push('')
    lines.push('Extras:')
    if (totalExtraSwallows + totalExtraProteins === 0) lines.push('- (none)')
    Object.entries(extraSwallows).forEach(([k, v]) => { if (v > 0) lines.push(`• ${k} x${v} (swallow) ₦${(v * EXTRA_SWALLOW_PRICE).toLocaleString()}`) })
    Object.entries(extraProteins).forEach(([k, v]) => { if (v > 0) lines.push(`• ${k} x${v} (protein) ₦${(v * EXTRA_PROTEIN_PRICE).toLocaleString()}`) })
    lines.push('')
    lines.push(`Grand Total: ₦${grandTotal.toLocaleString()}`)
    lines.push('')
    lines.push('Please confirm payment and delivery time.')
    return encodeURIComponent(lines.join('\n'))
  }

  const placeOrder = () => {
    if (!customerValid || cart.length === 0) return
    const orderPayload = {
      customer: { name: name.trim(), phone: phone.trim(), address: address.trim() },
      cart,
      extras: { extraSwallows, extraProteins },
      totals: { platesTotal, extrasTotal, grandTotal }
    }

    const msg = generateWhatsAppMessage()
    if (typeof onPlaceOrder === 'function') {
      onPlaceOrder({ order: orderPayload, whatsappMessage: msg })
    } else {
      // fallback: open WhatsApp directly (use safeOpen to handle popup blockers)
      safeOpen(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank')
    }
  }

  if (!open) return null
  function DropdownSelect({ value, onChange, options, placeholder }){
    const [openList, setOpenList] = useState(false)
    const containerRef = useRef(null)

    useEffect(() => {
      if (!openList) return
      const handleClickOutside = (event) => {
        if (containerRef.current && !containerRef.current.contains(event.target)) {
          setOpenList(false)
        }
      }
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [openList])

    return (
      <div ref={containerRef} className="relative">
        <button
          type="button"
          onClick={() => setOpenList(open => !open)}
          aria-haspopup="listbox"
          aria-expanded={openList}
          className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-left text-sm font-medium text-gray-900 shadow-sm transition hover:border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-accent/40"
        >
          <span className={value ? 'text-gray-900' : 'text-gray-500'}>{value || placeholder}</span>
          <span className="ml-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-gray-600">▾</span>
        </button>

        {openList && (
          <ul className="absolute left-0 z-50 mt-2 w-full max-w-md overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-lg md:max-w-xs max-h-60">
            {options.map(option => (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => { onChange(option); setOpenList(false) }}
                  className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-100"
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 py-8 overflow-auto">
      <div className="w-full max-w-6xl bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">Place Your Order</h3>
          <button type="button" onClick={onClose} className="text-gray-600">✕</button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Plate Builder */}
            <div className="bg-gray-50 p-4 rounded-lg transition-transform duration-300 hover:scale-[1.01] hover:shadow-lg">
              <h4 className="font-semibold mb-3">Plate Builder</h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">1 Choose Soup</label>
                  <DropdownSelect value={soup} onChange={v => setSoup(v)} options={SOUPS} placeholder="Select Soup" />
                </div>

                {requiresSwallow && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">2 Choose Swallow</label>
                    <DropdownSelect value={swallow} onChange={v => setSwallow(v)} options={SWALLOWS} placeholder="Select Swallow" />
                  </div>
                )}

                {showProtein && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">3 Choose Protein</label>
                    <DropdownSelect value={protein} onChange={v => setProtein(v)} options={PROTEINS} placeholder="Select Protein" />
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <button type="button" className={`px-4 py-2 rounded text-white ${canAddPlate ? 'bg-[#F2A900]' : 'bg-gray-300 cursor-not-allowed'}`} onClick={addPlate} disabled={!canAddPlate}>Add Plate to Cart</button>
                  <div className="text-sm text-gray-600">Base plate: ₦{BASE_PRICE.toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Extras */}
            <div className="bg-white p-4 rounded-lg transition-transform duration-300 hover:scale-[1.01] hover:shadow-lg">
              <h4 className="font-semibold mb-3">Extras</h4>

              <div className="mb-4">
                <div className="font-medium">Extra Swallows (₦{EXTRA_SWALLOW_PRICE})</div>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {SWALLOWS.map(s => (
                    <div key={s} className="flex items-center justify-between bg-white p-2 rounded transition-transform duration-300 hover:scale-[1.01] hover:shadow-sm">
                      <div>{s}</div>
                      <div className="flex items-center gap-2">
                        <button type="button" className="px-2 py-1 bg-gray-200 rounded" onClick={() => decExtraSwallow(s)} aria-label={`decrease ${s}`}>−</button>
                        <div className="w-6 text-center">{extraSwallows[s]}</div>
                        <button type="button" className="px-2 py-1 bg-[#F2A900] text-white rounded" onClick={() => incExtraSwallow(s)} aria-label={`increase ${s}`}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-medium">Extra Proteins (₦{EXTRA_PROTEIN_PRICE})</div>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {PROTEINS.map(p => (
                    <div key={p} className="flex items-center justify-between bg-white p-2 rounded transition-transform duration-300 hover:scale-[1.01] hover:shadow-sm">
                      <div>{p}</div>
                      <div className="flex items-center gap-2">
                        <button type="button" className="px-2 py-1 bg-gray-200 rounded" onClick={() => decExtraProtein(p)} aria-label={`decrease ${p}`}>−</button>
                        <div className="w-6 text-center">{extraProteins[p]}</div>
                        <button type="button" className="px-2 py-1 bg-[#F2A900] text-white rounded" onClick={() => incExtraProtein(p)} aria-label={`increase ${p}`}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Cart & Customer */}
            <div className="bg-gray-50 p-4 rounded-lg transition-transform duration-300 hover:scale-[1.01] hover:shadow-lg">
              <h4 className="font-semibold mb-3">Cart & Customer</h4>

              <div className="mb-4">
                <div className="font-medium">Plates</div>
                <div className="mt-2 space-y-2">
                  {cart.length === 0 && <div className="text-sm text-gray-500">No plates in cart.</div>}
                  {cart.map((p, i) => (
                    <div key={i} className="flex items-center justify-between bg-white p-2 rounded transition-transform duration-300 hover:scale-[1.01] hover:shadow-sm">
                      <div className="text-sm">{p.soup} / {p.swallow} / {p.protein}</div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-semibold">₦{BASE_PRICE.toLocaleString()}</div>
                        <button type="button" className="text-red-500 text-sm" onClick={() => removePlate(i)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <div className="font-medium">Customer Info</div>
                <div className="mt-2 space-y-2">
                  <input className="w-full border rounded p-2" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
                  <input className="w-full border rounded p-2" placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} />
                  <input className="w-full border rounded p-2" placeholder="Location address" value={address} onChange={e => setAddress(e.target.value)} />
                </div>
              </div>

              <div className="border-t pt-3">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm text-gray-600">Grand Total</div>
                    <div className="text-lg font-bold">₦{grandTotal.toLocaleString()}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button type="button" className="px-3 py-2 rounded border text-gray-700" onClick={onClose}>Cancel</button>
                    <button type="button" className={`px-3 py-2 rounded text-white ${customerValid && cart.length > 0 ? 'bg-[#25D366]' : 'bg-gray-300 cursor-not-allowed'}`} onClick={placeOrder} disabled={!(customerValid && cart.length > 0)}>Place Order (WhatsApp)</button>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Cart must have at least 1 plate and customer info must be filled to place order.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
