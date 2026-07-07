import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TicketCard from '../components/TicketCard'
import { myTickets } from '../data/concerts'

const filters = ['All', 'Upcoming', 'Past', 'Cancelled']

export default function MyTickets({ empty = false }) {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = myTickets.filter((t) => {
    if (activeFilter === 'All') return true
    return t.status === activeFilter.toLowerCase()
  })

  const showEmpty = empty || filtered.length === 0

  return (
    <div className="relative min-h-screen bg-base">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <Navbar />

      <div className="relative mx-auto max-w-[900px] px-16 pb-0 pt-32">
        <h1 className="mb-8 text-4xl font-bold text-white">My Tickets</h1>

        <div className="mb-8 flex gap-3">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              className={`rounded-pill px-5 py-2.5 text-sm font-medium transition ${
                activeFilter === f
                  ? 'bg-primary text-white'
                  : 'border border-[#ffffff2e] text-[#ffffffcc] hover:bg-white/5'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {showEmpty ? (
          <div className="flex flex-col items-center py-20 text-center">
            <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-[#ffffff12]">
              <svg className="size-10 text-[#ffffff66]" stroke="currentColor" fill="none" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2" />
              </svg>
            </div>
            <h2 className="mb-2 text-2xl font-bold text-white">No tickets yet</h2>
            <p className="mb-8 max-w-sm text-[#ffffffaa]">
              When you purchase tickets, they&apos;ll appear here for easy access.
            </p>
            <Link
              to="/explore"
              className="rounded-pill bg-primary px-8 py-3 text-base font-bold text-white transition hover:bg-primary-hover"
            >
              Explore Concerts
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {filtered.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        )}

        <div className="mt-12 rounded-card border border-[#ffffff1f] bg-[#6c4bf414] p-6">
          <h3 className="mb-2 font-semibold text-white">Need help with your tickets?</h3>
          <p className="mb-4 text-sm text-[#ffffffaa]">
            Visit our Help Center for refunds, transfers, and venue information.
          </p>
          <Link to="/help" className="text-sm font-medium text-accent hover:underline">
            Go to Help Center →
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}
