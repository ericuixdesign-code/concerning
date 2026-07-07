import { Link } from 'react-router-dom'

export default function ConcertCard({ concert, onGetTickets }) {
  const available = concert.available !== false
  const handleClick = () => {
    if (available && onGetTickets) onGetTickets(concert.id)
    else if (!available) alert('Coming soon')
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-card border border-[#ffffff1f] bg-[#12101ccc] backdrop-blur-xl">
      <div className="relative h-[220px] overflow-hidden">
        <img src={concert.poster} alt={concert.title} className="size-full object-cover transition group-hover:scale-105" />
        {concert.genre && (
          <span className="absolute left-4 top-4 rounded-pill bg-[#00000080] px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {concert.genre}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-bold leading-tight text-white">{concert.title}</h3>
        <p className="text-sm text-[#ffffffcc]">{concert.date}</p>
        {concert.city && <p className="text-sm text-[#ffffffaa]">{concert.city}</p>}
        {concert.venue && !concert.city && <p className="text-sm text-[#ffffffaa]">{concert.venue}</p>}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-base font-bold text-accent">From ${concert.priceFrom}</span>
          <button
            type="button"
            onClick={handleClick}
            className="rounded-pill bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-hover"
          >
            Get Tickets
          </button>
        </div>
      </div>
    </div>
  )
}

export function ConcertCardCompact({ concert, to }) {
  return (
    <Link to={to || `/buy/${concert.id}`} className="group flex flex-col overflow-hidden rounded-card border border-[#ffffff1f] bg-[#12101ccc] backdrop-blur-xl transition hover:border-[#ffffff2e]">
      <div className="h-[160px] overflow-hidden">
        <img src={concert.poster} alt={concert.title} className="size-full object-cover transition group-hover:scale-105" />
      </div>
      <div className="flex flex-col gap-1 p-4">
        <h4 className="text-sm font-bold text-white">{concert.title}</h4>
        <p className="text-xs text-[#ffffffaa]">{concert.date}</p>
        <span className="text-sm font-semibold text-accent">From ${concert.priceFrom}</span>
      </div>
    </Link>
  )
}
