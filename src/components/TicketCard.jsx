import { Link } from 'react-router-dom'
import { getConcertById } from '../data/concerts'

const statusStyles = {
  upcoming: 'bg-[#6c4bf433] text-accent border-[#6c4bf4]',
  past: 'bg-[#ffffff12] text-[#ffffffaa] border-[#ffffff2e]',
  cancelled: 'bg-[#ff444422] text-[#ff8888] border-[#ff444466]',
}

export default function TicketCard({ ticket }) {
  const concert = getConcertById(ticket.concertId)
  if (!concert) return null

  return (
    <div className="flex gap-6 rounded-card border border-[#ffffff1f] bg-[#12101ccc] p-6 backdrop-blur-xl">
      <div className="h-[140px] w-[100px] shrink-0 overflow-hidden rounded-2xl">
        <img src={concert.poster} alt={concert.title} className="size-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">{concert.title}</h3>
            <p className="mt-1 text-sm text-[#ffffffcc]">{concert.date}</p>
            <p className="text-sm text-[#ffffffaa]">{ticket.tier} · Qty {ticket.quantity}</p>
          </div>
          <span className={`shrink-0 rounded-pill border px-3 py-1 text-xs font-semibold capitalize ${statusStyles[ticket.status]}`}>
            {ticket.status}
          </span>
        </div>
        <p className="text-xs text-[#ffffff77]">Order #{ticket.orderNumber}</p>
        <div className="mt-auto flex gap-3">
          {ticket.status === 'upcoming' && (
            <>
              <Link
                to={`/ticket/${ticket.id}`}
                className="rounded-pill bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover"
              >
                View QR
              </Link>
              <button type="button" className="rounded-pill border border-[#ffffff2e] px-4 py-2 text-sm text-[#ffffffcc] transition hover:bg-white/5">
                Get Directions
              </button>
            </>
          )}
          {ticket.status !== 'cancelled' && ticket.status !== 'past' && (
            <button type="button" className="rounded-pill border border-[#ffffff2e] px-4 py-2 text-sm text-[#ffffffaa] transition hover:bg-white/5">
              Refund
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
