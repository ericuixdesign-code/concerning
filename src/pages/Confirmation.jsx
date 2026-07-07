import { Link, useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Confirmation() {
  const location = useLocation()
  const navigate = useNavigate()
  const order = location.state

  if (!order) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-base text-white">
        <p>No order found.</p>
        <Link to="/" className="text-accent">Back to Home</Link>
      </div>
    )
  }

  const { concert, tier, quantity, total, orderNumber } = order
  const ticketId = 'TKT-2026-88421'

  const tips = [
    { title: 'Arrive Early', desc: 'Doors open 1 hour before showtime. Bring a valid ID.' },
    { title: 'Mobile Entry', desc: 'Show your QR code at the venue entrance — no printing needed.' },
    { title: 'Transfer Policy', desc: 'Tickets can be transferred up to 24 hours before the event.' },
  ]

  return (
    <div className="relative min-h-screen bg-base">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[#22c55e22] blur-[100px]" />
      <Navbar />

      <div className="relative mx-auto max-w-[800px] px-16 pb-16 pt-32 text-center">
        <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-[#22c55e33]">
          <svg className="size-10 text-[#22c55e]" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="mb-3 text-4xl font-bold text-white">Order Confirmed</h1>
        <p className="mb-6 text-[#ffffffcc]">Your tickets are ready. Check your email for confirmation.</p>
        <span className="inline-block rounded-pill border border-[#ffffff2e] bg-[#ffffff12] px-4 py-2 text-sm text-[#ffffffcc]">
          Order #{orderNumber}
        </span>

        <div className="mt-10 rounded-card border border-[#ffffff1f] bg-surface p-8 text-left">
          <div className="flex gap-6">
            <img src={concert.poster} alt="" className="h-[180px] w-[130px] rounded-2xl object-cover" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white">{concert.title}</h2>
              <p className="mt-2 text-[#ffffffcc]">{concert.date}</p>
              <p className="text-[#ffffffaa]">{concert.venue}</p>
              <div className="mt-4 flex gap-4">
                <div className="rounded-xl bg-[#ffffff08] px-4 py-2">
                  <div className="text-xs text-[#ffffff77]">Tier</div>
                  <div className="font-semibold text-white">{tier}</div>
                </div>
                <div className="rounded-xl bg-[#ffffff08] px-4 py-2">
                  <div className="text-xs text-[#ffffff77]">Qty</div>
                  <div className="font-semibold text-white">{quantity}</div>
                </div>
                <div className="rounded-xl bg-[#ffffff08] px-4 py-2">
                  <div className="text-xs text-[#ffffff77]">Total</div>
                  <div className="font-semibold text-accent">${total.toFixed(2)}</div>
                </div>
              </div>
            </div>
          </div>

          <Link
            to={`/ticket/${ticketId}`}
            className="mt-6 flex flex-col items-center rounded-2xl border border-[#ffffff1f] bg-white p-6 transition hover:bg-[#f8f8f8]"
          >
            <div className="mb-2 grid size-[140px] grid-cols-8 gap-0.5">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className={`size-full ${i % 3 === 0 ? 'bg-black' : 'bg-white'}`} />
              ))}
            </div>
            <span className="text-xs font-medium text-[#333]">Tap to view full QR code</span>
          </Link>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          {['Download', 'Add to Wallet', 'Share'].map((action) => (
            <button
              key={action}
              type="button"
              className="rounded-pill border border-[#ffffff2e] px-6 py-3 text-sm font-medium text-[#ffffffcc] transition hover:bg-white/5"
            >
              {action}
            </button>
          ))}
        </div>

        <div className="mt-12 text-left">
          <h3 className="mb-4 text-xl font-bold text-white">What&apos;s next</h3>
          <div className="grid grid-cols-3 gap-4">
            {tips.map((tip) => (
              <div key={tip.title} className="rounded-card border border-[#ffffff1f] bg-[#12101ccc] p-5 backdrop-blur-xl">
                <h4 className="mb-2 font-semibold text-white">{tip.title}</h4>
                <p className="text-sm text-[#ffffffaa]">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/my-tickets')}
          className="mt-10 rounded-pill bg-primary px-10 py-4 text-base font-bold text-white transition hover:bg-primary-hover"
        >
          View My Tickets
        </button>
      </div>
    </div>
  )
}
