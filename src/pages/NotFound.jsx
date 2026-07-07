import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { heroSlides } from '../data/concerts'

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-base">
      <Navbar />

      <div className="flex flex-col items-center px-16 pb-12 pt-40 text-center">
        <h1 className="mb-4 text-[120px] font-extrabold leading-none tracking-[-4px] text-white">404</h1>
        <h2 className="mb-3 text-3xl font-bold text-white">Page not found</h2>
        <p className="mb-10 max-w-md text-[#ffffffaa]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <div className="flex gap-4">
          <Link
            to="/"
            className="rounded-pill bg-primary px-8 py-3 text-base font-bold text-white transition hover:bg-primary-hover"
          >
            Back to Home
          </Link>
          <Link
            to="/explore"
            className="rounded-pill border border-[#ffffff2e] px-8 py-3 text-base font-medium text-[#ffffffcc] transition hover:bg-white/5"
          >
            Explore
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-[1000px] px-16 pb-16">
        <h3 className="mb-6 text-xl font-bold text-white">Popular right now</h3>
        <div className="grid grid-cols-3 gap-5">
          {heroSlides.map((c) => (
            <Link
              key={c.id}
              to={`/buy/${c.id}`}
              className="group overflow-hidden rounded-card border border-[#ffffff1f] bg-[#12101ccc] backdrop-blur-xl transition hover:border-[#ffffff2e]"
            >
              <div className="h-[140px] overflow-hidden">
                <img src={c.poster} alt={c.title} className="size-full object-cover transition group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h4 className="text-sm font-bold text-white">{c.title}</h4>
                <p className="mt-1 text-xs text-accent">From ${c.priceFrom}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
