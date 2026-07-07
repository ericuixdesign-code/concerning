import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { ConcertCardCompact } from '../components/ConcertCard'
import { exploreConcerts, artists, genreSuggestions } from '../data/concerts'

const tabs = ['All', 'Concerts', 'Artists', 'Venues']

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const [activeTab, setActiveTab] = useState('All')

  const results = useMemo(() => {
    if (!query.trim()) return { concerts: exploreConcerts.slice(0, 4), artists: artists.slice(0, 3) }
    const q = query.toLowerCase()
    return {
      concerts: exploreConcerts.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.genre?.toLowerCase().includes(q) ||
          c.city?.toLowerCase().includes(q) ||
          c.venue?.toLowerCase().includes(q),
      ),
      artists: artists.filter(
        (a) => a.name.toLowerCase().includes(q) || a.genre.toLowerCase().includes(q),
      ),
    }
  }, [query])

  const hasResults = results.concerts.length > 0 || results.artists.length > 0

  const handleSearchChange = (value) => {
    setQuery(value)
    if (value) setSearchParams({ q: value })
    else setSearchParams({})
  }

  return (
    <div className="relative min-h-screen bg-base">
      <Navbar searchMode searchValue={query} onSearchChange={handleSearchChange} />

      <div className="relative mx-auto max-w-[1200px] px-16 pb-0 pt-32">
        <h1 className="mb-2 text-3xl font-bold text-white">
          {query ? `Results for "${query}"` : 'Search'}
        </h1>
        <p className="mb-8 text-[#ffffffaa]">
          {hasResults
            ? `${results.concerts.length} concerts, ${results.artists.length} artists found`
            : 'Find concerts, artists, and venues'}
        </p>

        {query && (
          <div className="mb-8 flex gap-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-pill px-5 py-2 text-sm font-medium transition ${
                  activeTab === tab
                    ? 'bg-primary text-white'
                    : 'border border-[#ffffff2e] text-[#ffffffcc] hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        {!hasResults && query ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="mb-6 flex size-24 items-center justify-center rounded-full bg-[#ffffff08]">
              <svg className="size-12 text-[#ffffff44]" stroke="currentColor" fill="none" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h2 className="mb-2 text-2xl font-bold text-white">No results found</h2>
            <p className="mb-8 max-w-md text-[#ffffffaa]">
              We couldn&apos;t find anything matching &quot;{query}&quot;. Try a different search or browse by genre.
            </p>
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {genreSuggestions.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleSearchChange(g)}
                  className="rounded-pill border border-[#ffffff2e] px-4 py-2 text-sm text-[#ffffffcc] transition hover:bg-white/5"
                >
                  {g}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="rounded-pill bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary-hover"
            >
              Clear search
            </button>
          </div>
        ) : (
          <>
            {results.artists.length > 0 && (activeTab === 'All' || activeTab === 'Artists') && (
              <section className="mb-12">
                <h2 className="mb-4 text-xl font-bold text-white">Top Result</h2>
                <Link
                  to={`/artist/${results.artists[0].id}`}
                  className="flex items-center gap-6 rounded-card border border-[#ffffff1f] bg-[#12101ccc] p-6 backdrop-blur-xl transition hover:border-[#ffffff2e]"
                >
                  <img
                    src={results.artists[0].poster}
                    alt={results.artists[0].name}
                    className="size-24 rounded-2xl object-cover"
                  />
                  <div>
                    <span className="mb-1 inline-block rounded-pill bg-primary/20 px-3 py-0.5 text-xs font-medium text-accent">
                      Artist
                    </span>
                    <h3 className="text-2xl font-bold text-white">{results.artists[0].name}</h3>
                    <p className="text-[#ffffffaa]">{results.artists[0].genre}</p>
                  </div>
                </Link>
              </section>
            )}

            {results.concerts.length > 0 && (activeTab === 'All' || activeTab === 'Concerts') && (
              <section className="mb-12">
                <h2 className="mb-4 text-xl font-bold text-white">Concerts</h2>
                <div className="grid grid-cols-4 gap-5">
                  {results.concerts.slice(0, 4).map((c) => (
                    <ConcertCardCompact key={c.id} concert={c} />
                  ))}
                </div>
              </section>
            )}

            {results.artists.length > 0 && (activeTab === 'All' || activeTab === 'Artists') && (
              <section className="mb-12">
                <h2 className="mb-4 text-xl font-bold text-white">Related Artists</h2>
                <div className="flex gap-5">
                  {results.artists.map((a) => (
                    <Link
                      key={a.id}
                      to={`/artist/${a.id}`}
                      className="flex flex-col items-center gap-3 rounded-card border border-[#ffffff1f] bg-[#12101ccc] p-5 backdrop-blur-xl transition hover:border-[#ffffff2e]"
                    >
                      <img src={a.poster} alt={a.name} className="size-20 rounded-full object-cover" />
                      <span className="text-sm font-semibold text-white">{a.name}</span>
                      <span className="text-xs text-[#ffffffaa]">{a.genre}</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}
