import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from './Logo'

const AVATAR_URL =
  'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/7c5efe89da6dc917b02d7e330fc859218876fe66004d600cd2742b0c5762a206.jpg'

export default function Navbar({ searchMode = false, searchValue = '', onSearchChange }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSearchClick = () => {
    if (!searchMode) navigate('/search')
  }

  return (
    <header className="absolute left-0 top-0 z-50 flex h-24 w-full items-center justify-between px-16">
      <div className="pointer-events-none absolute left-0 top-0 h-[200px] w-full bg-[linear-gradient(rgba(5,_5,_9,_0.95)_0%,_rgba(5,_5,_9,_0.6)_50%,_transparent_100%)]" />

      <Link to="/" className="relative z-10 flex shrink-0 items-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
        <Logo />
      </Link>

      {searchMode ? (
        <div className="absolute left-1/2 z-10 flex h-12 w-[480px] -translate-x-1/2 items-center gap-2.5 rounded-pill border border-[#ffffff40] bg-[#0000004d] px-[18px] backdrop-blur">
          <SearchIcon />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search artists, tours, venues..."
            className="w-full bg-transparent text-[15px] text-white placeholder:text-[#ffffffaa] outline-none"
            autoFocus
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={handleSearchClick}
          className="absolute left-1/2 z-10 flex h-12 w-[480px] -translate-x-1/2 cursor-pointer items-center gap-2.5 rounded-pill border border-[#ffffff40] bg-[#0000004d] px-[18px] backdrop-blur"
        >
          <SearchIcon />
          <span className="text-[15px] text-[#ffffffaa]">Search artists, tours, venues...</span>
        </button>
      )}

      <div className="relative z-10 flex items-center gap-5">
        <Link
          to="/my-tickets"
          className="flex h-12 items-center gap-2 rounded-pill px-4 transition hover:bg-white/5"
        >
          <TicketIcon />
          <span className="text-[15px] font-medium text-white">My Tickets</span>
        </Link>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="size-12 overflow-hidden rounded-full border-2 border-[#ffffff44] bg-primary"
          >
            <img src={AVATAR_URL} alt="Profile" className="size-full object-cover" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-14 min-w-[200px] overflow-hidden rounded-2xl border border-[#ffffff1f] bg-surface shadow-xl">
              <Link
                to="/settings"
                onClick={() => setDropdownOpen(false)}
                className="block px-4 py-3 text-sm text-[#ffffffcc] transition hover:bg-white/5"
              >
                Account Settings
              </Link>
              <Link
                to="/help"
                onClick={() => setDropdownOpen(false)}
                className="block px-4 py-3 text-sm text-[#ffffffcc] transition hover:bg-white/5"
              >
                Help Center
              </Link>
              <Link
                to="/signin"
                onClick={() => setDropdownOpen(false)}
                className="block border-t border-[#ffffff1f] px-4 py-3 text-sm text-[#ffffffcc] transition hover:bg-white/5"
              >
                Sign Out
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function SearchIcon() {
  return (
    <svg className="size-[18px] shrink-0 text-[#ffffffcc]" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function TicketIcon() {
  return (
    <svg className="size-[18px] shrink-0 text-accent" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M15 5l0 2" />
      <path d="M15 11l0 2" />
      <path d="M15 17l0 2" />
      <path d="M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2" />
    </svg>
  )
}
