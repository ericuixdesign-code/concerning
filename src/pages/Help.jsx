import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const categories = [
  { title: 'Buying Tickets', desc: 'How to purchase, payment methods, and order issues', icon: '🎫' },
  { title: 'My Tickets', desc: 'Accessing, transferring, and using your tickets', icon: '📱' },
  { title: 'Refunds & Cancellations', desc: 'Refund policies and event cancellations', icon: '↩️' },
  { title: 'Account & Profile', desc: 'Managing your account settings and security', icon: '👤' },
]

const faqs = [
  { q: 'How do I access my e-ticket?', a: 'Go to My Tickets and tap View QR on any upcoming event. Present the QR code at venue entry.' },
  { q: 'Can I transfer my ticket to someone else?', a: 'Yes, tickets can be transferred up to 24 hours before the event through your My Tickets page.' },
  { q: 'What is the refund policy?', a: 'Full refunds are available if an event is cancelled. Partial refunds may apply for rescheduled events.' },
  { q: 'How long is my checkout hold?', a: 'Tickets are held for 10 minutes during checkout. Complete payment before the timer expires.' },
]

export default function Help() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="relative min-h-screen bg-base">
      <Navbar />

      <section className="relative px-16 pb-16 pt-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
        <div className="relative mx-auto max-w-[700px] text-center">
          <h1 className="mb-4 text-4xl font-bold text-white">How can we help?</h1>
          <p className="mb-8 text-[#ffffffaa]">Search our help center or browse categories below</p>
          <div className="flex items-center gap-3 rounded-pill border border-[#ffffff2e] bg-[#ffffff08] px-5 py-3">
            <svg className="size-5 text-[#ffffff66]" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              placeholder="Search help articles..."
              className="flex-1 bg-transparent text-white outline-none placeholder:text-[#ffffff66]"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1000px] px-16 pb-16">
        <div className="grid grid-cols-2 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-card border border-[#ffffff1f] bg-surface p-6 transition hover:border-[#ffffff2e] cursor-pointer"
            >
              <span className="mb-3 block text-2xl">{cat.icon}</span>
              <h3 className="mb-2 font-bold text-white">{cat.title}</h3>
              <p className="text-sm text-[#ffffffaa]">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[800px] px-16 pb-16">
        <h2 className="mb-6 text-2xl font-bold text-white">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="rounded-card border border-[#ffffff1f] bg-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-semibold text-white">{faq.q}</span>
                <svg
                  className={`size-5 shrink-0 text-[#ffffff66] transition ${openIndex === i ? 'rotate-180' : ''}`}
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="border-t border-[#ffffff0f] px-6 py-4 text-sm text-[#ffffffaa]">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[800px] px-16 pb-16">
        <div className="rounded-card border border-[#ffffff1f] bg-[#6c4bf414] p-10 text-center">
          <h3 className="mb-2 text-xl font-bold text-white">Still need help?</h3>
          <p className="mb-6 text-[#ffffffaa]">Our support team is available 24/7 to assist you.</p>
          <button type="button" className="rounded-pill bg-primary px-8 py-3 text-sm font-bold text-white transition hover:bg-primary-hover">
            Contact Support
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
