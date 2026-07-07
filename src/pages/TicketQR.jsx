import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { myTickets, getConcertById } from '../data/concerts'

export default function TicketQR() {
  const { id } = useParams()
  const ticket = myTickets.find((t) => t.id === id) || myTickets[0]
  const concert = getConcertById(ticket.concertId)

  if (!concert) return null

  return (
    <div className="relative min-h-screen bg-base">
      <div className="pointer-events-none absolute left-1/2 top-20 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[100px]" />
      <Navbar />

      <div className="relative mx-auto max-w-[480px] px-8 pb-16 pt-32">
        <Link to="/my-tickets" className="mb-8 inline-flex items-center gap-2 text-sm text-[#ffffffaa] transition hover:text-white">
          <svg className="size-4" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to My Tickets
        </Link>

        <div className="mb-4 flex justify-center">
          <span className="rounded-pill border border-[#ffffff2e] bg-[#ffffff12] px-4 py-2 text-xs text-[#ffffffaa]">
            Increase screen brightness for scanning
          </span>
        </div>

        <div className="rounded-card border border-[#ffffff1f] bg-surface p-8">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-white">{concert.title}</h1>
            <p className="mt-2 text-sm text-[#ffffffcc]">{concert.date}</p>
            <p className="text-sm text-[#ffffffaa]">{ticket.tier} · Qty {ticket.quantity}</p>
          </div>

          <div className="mx-auto mb-6 flex w-[260px] flex-col items-center rounded-2xl bg-white p-6">
            <div className="grid size-[200px] grid-cols-10 gap-0.5">
              {Array.from({ length: 100 }).map((_, i) => (
                <div key={i} className={`size-full ${(i + ticket.id.length) % 2 === 0 ? 'bg-black' : 'bg-white'}`} />
              ))}
            </div>
            <span className="mt-3 text-xs font-mono text-[#333]">{ticket.id}</span>
          </div>

          <p className="text-center text-xs text-[#ffffff66]">Present this QR code at venue entry</p>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          {['Download', 'Add to Wallet', 'Share'].map((action) => (
            <button
              key={action}
              type="button"
              className="rounded-pill border border-[#ffffff2e] px-5 py-2.5 text-sm text-[#ffffffcc] transition hover:bg-white/5"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
