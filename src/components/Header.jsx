/*
 * src/components/Header.jsx
 * Site header with search, cart trigger and mobile drawer.
 * Key behaviours:
 * - Search modal with client-side filtering of `services`, `SOUPS`, `SWALLOWS`, `PROTEINS`.
 * - Mobile drawer with click-away handling and max-height calculation relative to the hero section.
 * Notes / gotchas:
 * - Click-away uses capture-phase pointer/mouse/touch listeners for robustness.
 * - Drawer measurements rely on DOM queries; server-side rendering would need guard clauses.
 */
import React, { useState, useEffect, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import { services } from '../pages/ServicesPage'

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

const SWALLOWS = ['Eba', 'Fufu', 'Amala', 'Semovita', 'Pounded Yam']
const PROTEINS = ['Chicken', 'Turkey', 'Goat meat', 'Beef', 'Fish']

export default function Header({ onOrderClick }){
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!searchOpen) setQuery('')
  }, [searchOpen])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSearchOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo(() => {
    if (!query.trim()) return { services: [], soups: [], swallows: [], proteins: [] }
    const q = query.toLowerCase()
    return {
      services: services.filter(s => (s.title + ' ' + s.copy).toLowerCase().includes(q)),
      soups: SOUPS.filter(s => s.toLowerCase().includes(q)),
      swallows: SWALLOWS.filter(s => s.toLowerCase().includes(q)),
      proteins: PROTEINS.filter(p => p.toLowerCase().includes(q)),
    }
  }, [query])

  const drawerRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    if (!mobileOpen) return

    // Close on Escape
    const onKey = (e) => { if (e.key === 'Escape') setMobileOpen(false) }
    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  // Click-away: close the drawer when user clicks outside it or on the backdrop.
  // Uses pointer events when available and installs listeners in capture phase
  useEffect(() => {
    if (!mobileOpen) return

    function onDocPointer(e){
      const target = e.target
      const drawer = drawerRef.current
      const overlay = overlayRef.current
      if (!drawer) return

      // If click/tap started inside the drawer, ignore
      if (drawer.contains(target)) return

      // If user clicked the overlay/backdrop or anywhere outside the drawer, close
      if (overlay && overlay.contains(target)) { setMobileOpen(false); return }

      setMobileOpen(false)
    }

    const supportsPointer = typeof window !== 'undefined' && 'onpointerdown' in window
    if (supportsPointer) {
      document.addEventListener('pointerdown', onDocPointer, true)
    } else {
      document.addEventListener('mousedown', onDocPointer, true)
      document.addEventListener('touchstart', onDocPointer, true)
    }

    return () => {
      if (supportsPointer) {
        document.removeEventListener('pointerdown', onDocPointer, true)
      } else {
        document.removeEventListener('mousedown', onDocPointer, true)
        document.removeEventListener('touchstart', onDocPointer, true)
      }
    }
  }, [mobileOpen])

  // Compute drawer max-height and top offset so it doesn't extend past hero bottom
  useEffect(() => {
    function applyMaxHeight(){
      const drawer = drawerRef.current
      // prefer an explicit #hero id for reliable measurement
      const hero = document.getElementById('hero') || document.querySelector('section')
      const headerEl = document.querySelector('header')
      if (!drawer) return

      const headerHeight = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 0

      if (!hero) {
        // fallback: cap at 85vh
        const fallback = Math.floor(window.innerHeight * 0.85)
        drawer.style.top = headerHeight + 'px'
        drawer.style.maxHeight = fallback + 'px'
        drawer.style.overflowY = 'auto'
        return
      }

      const heroRect = hero.getBoundingClientRect()
      // heroRect.bottom is distance from viewport top to hero bottom
      const available = Math.floor(heroRect.bottom - headerHeight)
      // clamp between 200px and 85vh
      let maxHeight = Math.min(Math.max(available, 200), Math.floor(window.innerHeight * 0.85))
      if (maxHeight <= 0) maxHeight = Math.floor(window.innerHeight * 0.6)

      // position drawer below the fixed header and cap its height so it doesn't bleed past hero
      drawer.style.top = headerHeight + 'px'
      drawer.style.maxHeight = maxHeight + 'px'
      drawer.style.overflowY = 'auto'
    }

    applyMaxHeight()
    window.addEventListener('resize', applyMaxHeight)
    return () => window.removeEventListener('resize', applyMaxHeight)
  }, [mobileOpen])

  return (
    <>
      <header className="sticky top-0 z-40">
        <nav className="glass-nav border-b border-white/6 py-3 header-nav">
          <div className="flex items-center gap-3 flex-nowrap brand-left">
            <a href="#" className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-accent/40 rounded">
              <div className="w-10 h-10 bg-gray-300/40 rounded flex items-center justify-center text-accent font-bold">WM</div>
              <div className="flex items-center">
                <span className="site-name font-semibold tracking-wide text-accent whitespace-nowrap">Winnys Meals</span>
              </div>
            </a>
          </div>

          <div className="flex items-center text-white">
            <div className="header-links">
              <a href="#" className="text-sm font-medium text-accent hover:underline">Home</a>
              <a href="#services" className="text-sm font-medium text-accent hover:underline">Services</a>
              <a href="#about" className="text-sm font-medium text-accent hover:underline">About</a>
              <a href="#contact" className="text-sm font-medium text-accent hover:underline">Contact</a>
            </div>

            <div className="header-actions">
              <button type="button" aria-label="search" onClick={() => setSearchOpen(s => !s)} className="icon-btn p-2 sm:p-3 rounded bg-white/8 text-accent hover:bg-white/12 shadow-sm transition-transform duration-300 hover:scale-105">
                <svg className="icon-svg text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"/></svg>
              </button>

              <button type="button" aria-label="cart" onClick={onOrderClick} className="icon-btn p-2 sm:p-3 rounded bg-white/8 text-accent hover:bg-white/12 shadow-sm transition-transform duration-300 hover:scale-105">
                <svg className="icon-svg text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4"/></svg>
              </button>

              <button type="button" aria-label="menu" onClick={() => setMobileOpen(o => !o)} className="hamburger icon-btn p-2 rounded">
                <svg className="hamburger-svg" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="22" height="3" rx="1" fill="currentColor"/><rect y="7.5" width="22" height="3" rx="1" fill="currentColor"/><rect y="15" width="22" height="3" rx="1" fill="currentColor"/></svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 py-8">
          <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 border-b flex items-center justify-between">
              <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search services, dishes, proteins..." className="w-full border rounded p-2" />
              <button type="button" onClick={() => setSearchOpen(false)} className="ml-3 text-gray-600">✕</button>
            </div>

            <div className="p-4 max-h-80 overflow-auto">
              {!query.trim() && <div className="text-sm text-gray-500">Type to search the site...</div>}

              {query.trim() && (
                <div className="space-y-4">
                  {results.services.length > 0 && (
                    <div>
                      <h5 className="text-sm font-semibold">Services</h5>
                      <ul className="mt-2 space-y-2">
                        {results.services.map(s => (
                          <li key={s.title}><a href={`#service-${s.title.replace(/\s+/g, '-').toLowerCase()}`} className="text-sm text-accent hover:underline">{s.title}</a><div className="text-xs text-gray-600">{s.copy}</div></li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {results.soups.length > 0 && (
                    <div>
                      <h5 className="text-sm font-semibold">Dishes</h5>
                      <ul className="mt-2 space-y-1">
                        {results.soups.map(s => (<li key={s} className="text-sm text-[#1A1A1A]">{s}</li>))}
                      </ul>
                    </div>
                  )}

                  {results.swallows.length > 0 && (
                    <div>
                      <h5 className="text-sm font-semibold">Swallows</h5>
                      <ul className="mt-2 space-y-1">
                        {results.swallows.map(s => (<li key={s} className="text-sm text-[#1A1A1A]">{s}</li>))}
                      </ul>
                    </div>
                  )}

                  {results.proteins.length > 0 && (
                    <div>
                      <h5 className="text-sm font-semibold">Proteins</h5>
                      <ul className="mt-2 space-y-1">
                        {results.proteins.map(p => (<li key={p} className="text-sm text-[#1A1A1A]">{p}</li>))}
                      </ul>
                    </div>
                  )}

                  {results.services.length === 0 && results.soups.length === 0 && results.swallows.length === 0 && results.proteins.length === 0 && (
                    <div className="text-sm text-gray-500">No results found.</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Mobile drawer + overlay/backdrop */}
      {typeof document !== 'undefined' && createPortal(
        <>
          {mobileOpen && (
            <div ref={overlayRef} onClick={() => setMobileOpen(false)} className="mobile-drawer-overlay fixed inset-0 bg-black/30 lg:hidden" aria-hidden="true" />
          )}

          <aside
            ref={drawerRef}
            className={`mobile-drawer fixed right-0 top-0 z-[100002] w-64 bg-white shadow-lg transform transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}
            aria-hidden={!mobileOpen}
          >
            <div className="p-4 border-b flex items-center justify-between">
              <div className="font-semibold text-accent">Menu</div>
              <button type="button" aria-label="close menu" onClick={() => setMobileOpen(false)} className="text-gray-600">✕</button>
            </div>

            <div className="p-4 space-y-3">
              <a href="#" onClick={() => setMobileOpen(false)} className="block text-charcoal font-medium">Home</a>
              <a href="#services" onClick={() => setMobileOpen(false)} className="block text-charcoal font-medium">Services</a>
              <a href="#about" onClick={() => setMobileOpen(false)} className="block text-charcoal font-medium">About</a>
              <a href="#contact" onClick={() => setMobileOpen(false)} className="block text-charcoal font-medium">Contact</a>
            </div>
          </aside>
        </>,
        document.body
      )}
    </>
  )
}
