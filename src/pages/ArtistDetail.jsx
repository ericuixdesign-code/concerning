import { Link, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getArtistById, artists } from '../data/concerts'

export default function ArtistDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const artist = getArtistById(id)
  const related = artists.filter((a) => a.id !== artist.id).slice(0, 3)

  return (
    <div className="relative min-h-screen bg-base">
      <Navbar />

      <section className="relative h-[480px] overflow-hidden">
        <img src={artist.poster} alt={artist.name} className="size-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,_#0b0a12_0%,_transparent_50%,_rgba(8,_7,_15,_0.4)_100%)]" />
        <div className="absolute bottom-0 left-0 w-full px-16 pb-12 pt-32">
          <span className="mb-3 inline-block rounded-pill bg-primary/30 px-3 py-1 text-xs font-medium text-accent">
            {artist.genre}
          </span>
          <h1 className="text-5xl font-bold text-white">{artist.name}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-16 py-12">
        <div className="mb-12 rounded-card border border-[#ffffff1f] bg-surface p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">About</h2>
          <p className="max-w-3xl text-[#ffffffcc] leading-relaxed">{artist.bio}</p>
        </div>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-white">Tour Dates</h2>
          <div className="flex flex-col gap-3">
            {artist.tourDates.map((date, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-2xl border border-[#ffffff1f] bg-[#12101ccc] px-6 py-4 backdrop-blur-xl"
              >
                <div>
                  <div className="font-semibold text-white">{date.date}</div>
                  <div className="text-sm text-[#ffffffaa]">{date.venue}</div>
                </div>
                {date.available ? (
                  <button
                    type="button"
                    onClick={() => navigate(`/buy/${date.concertId}`)}
                    className="rounded-pill bg-primary px-5 py-2 text-sm font-bold text-white transition hover:bg-primary-hover"
                  >
                    Get Tickets
                  </button>
                ) : (
                  <span className="rounded-pill border border-[#ffffff2e] px-5 py-2 text-sm text-[#ffffff66]">
                    Sold Out
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-white">Popular Tracks</h2>
          <div className="rounded-card border border-[#ffffff1f] bg-surface overflow-hidden">
            {artist.tracks.map((track, i) => (
              <div
                key={track}
                className={`flex items-center gap-4 px-6 py-4 ${i > 0 ? 'border-t border-[#ffffff0f]' : ''}`}
              >
                <span className="w-6 text-sm text-[#ffffff66]">{i + 1}</span>
                <span className="flex-1 text-white">{track}</span>
                <button type="button" className="text-[#ffffff66] hover:text-white">
                  <svg className="size-5" stroke="currentColor" fill="currentColor" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-white">Related Artists</h2>
          <div className="flex gap-5">
            {related.map((a) => (
              <Link
                key={a.id}
                to={`/artist/${a.id}`}
                className="flex flex-col items-center gap-3 rounded-card border border-[#ffffff1f] bg-[#12101ccc] p-5 backdrop-blur-xl transition hover:border-[#ffffff2e]"
              >
                <img src={a.poster} alt={a.name} className="size-20 rounded-full object-cover" />
                <span className="text-sm font-semibold text-white">{a.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
