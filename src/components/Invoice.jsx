/*
 * src/components/Invoice.jsx
 * Lightweight invoice / order preview component used by `InvoicePage`.
 * - Renders items, extras, and totals; exposes `onConfirm` for parent actions.
 * Notes:
 * - `safePrint` is used where available to avoid exceptions in non-browser environments.
 */
import React from 'react'
import { safePrint } from '../utils/dom'

function formatCurrency(n){
  return `₦${Number(n).toLocaleString()}`
}

export default function Invoice({ order, onConfirm }){
  const ord = order || {
    id: 'SOF-0001',
    date: new Date().toLocaleDateString(),
    customer: { name: '-', phone: '-', address: '-' },
    items: [],
    extras: []
  }

  const itemsTotal = ord.items.reduce((s,i)=> s + (i.qty * i.unit), 0)
  const extrasTotal = (ord.extras || []).reduce((s,e)=> s + (e.qty * e.unit), 0)
  const grandTotal = itemsTotal + extrasTotal

  return (
    <div className="max-w-2xl mx-auto bg-white border rounded shadow p-6 text-sm text-gray-800">
      <header className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-accent">Saotin Food Factory</h2>
          <div className="text-xs text-gray-600">New Order / Invoice</div>
        </div>
        <div className="text-right text-xs text-gray-600">
          <div>Date: {ord.date}</div>
          <div>Invoice: {ord.id}</div>
        </div>
      </header>

      <section className="mb-4">
        <h3 className="font-semibold text-sm mb-2">Customer</h3>
        <div className="text-xs text-gray-700">
          <div><strong>Name:</strong> {ord.customer.name}</div>
          <div><strong>Phone:</strong> {ord.customer.phone}</div>
          <div><strong>Address:</strong> {ord.customer.address}</div>
        </div>
      </section>

      <section className="mb-4">
        <h3 className="font-semibold text-sm mb-2">Items</h3>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-gray-600">
              <th className="pb-2">Description</th>
              <th className="pb-2">Qty</th>
              <th className="pb-2">Unit</th>
              <th className="pb-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {ord.items.map((it, idx)=> (
              <tr key={idx} className="border-t">
                <td className="py-2">{it.name}</td>
                <td className="py-2">{it.qty}</td>
                <td className="py-2">{formatCurrency(it.unit)}</td>
                <td className="py-2 text-right">{formatCurrency(it.qty * it.unit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {ord.extras && ord.extras.length > 0 && (
        <section className="mb-4">
          <h3 className="font-semibold text-sm mb-2">Extras</h3>
          <table className="w-full text-left text-xs">
            <tbody>
              {ord.extras.map((ex, i)=> (
                <tr key={i} className="border-t">
                  <td className="py-2">{ex.name}</td>
                  <td className="py-2">{ex.qty}</td>
                  <td className="py-2">{formatCurrency(ex.unit)}</td>
                  <td className="py-2 text-right">{formatCurrency(ex.qty * ex.unit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <footer className="mt-4 border-t pt-4 flex items-center justify-between">
        <div className="text-xs text-gray-700">
          <div><strong>Grand Total:</strong></div>
          <div className="text-lg font-bold text-accent">{formatCurrency(grandTotal)}</div>
        </div>
        <div className="text-right">
          <button type="button" onClick={() => safePrint()} className="mr-3 inline-block px-3 py-1 bg-gray-100 border rounded text-xs">Print</button>
          <button type="button" onClick={() => onConfirm?.({ paid: true })} className="inline-block px-3 py-1 bg-accent text-white rounded text-xs">Confirm</button>
        </div>
      </footer>
    </div>
  )
}
