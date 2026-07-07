import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ConcertCard from '../components/ConcertCard'
import { exploreConcerts } from '../data/concerts'

export default function Explore() {
  const navigate = useNavigate()
  const filters = ['All Genres', 'This Month', 'Near Me']

  return (
    <div className="relative min-h-screen bg-base">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <Navbar />

      <div className="relative mx-auto max-w-[1400px] px-16 pb-0 pt-32">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white">Explore Concerts</h1>
          <p className="mt-2 text-lg text-[#ffffffaa]">Discover live music events near you and around the world</p>
        </div>

        <div className="mb-10 flex gap-3">
          {filters.map((f, i) => (
            <button
              key={f}
              type="button"
              className={`flex items-center gap-2 rounded-pill border px-5 py-2.5 text-sm font-medium transition ${
                i === 0
                  ? 'border-primary bg-[#6c4bf41f] text-white'
                  : 'border-[#ffffff2e] text-[#ffffffcc] hover:bg-white/5'
              }`}
            >
              {f}
              <svg className="size-3.5" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-6">
          {exploreConcerts.map((concert) => (
            <ConcertCard
              key={concert.id}
              concert={concert}
              onGetTickets={(id) => navigate(`/buy/${id}`)}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
