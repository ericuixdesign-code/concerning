import { Link } from 'react-router-dom'

export default function Footer() {
  const columns = [
    {
      title: 'Discover',
      links: ['Browse Artists', 'Explore Tours', 'Trending', 'New Releases', 'Genres'],
    },
    {
      title: 'Venues',
      links: ['Near Me', 'Arenas', 'Clubs & Bars', 'Festivals', 'Outdoor Venues'],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', to: '/help' },
        'Contact Us',
        'Accessibility',
        'Refund Policy',
        'FAQ',
      ],
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Press', 'Partners', 'Blog'],
    },
  ]

  return (
    <footer className="flex shrink-0 gap-16 border-t border-[#ffffff0f] px-16 py-14">
      <div className="flex w-[220px] shrink-0 flex-col gap-5">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-primary">
            <svg className="size-4 text-white" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>
          <span className="text-[19px] font-bold tracking-[-0.4px] text-white">Concerning</span>
        </div>
        <p className="text-[13px] leading-relaxed text-[#ffffff54]">
          Your gateway to live music — concerts, tours & festivals worldwide.
        </p>
        <p className="text-xs text-[#ffffff33]">© 2026 Concerning. All rights reserved.</p>
      </div>

      <div className="flex flex-1 gap-16">
        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-4">
            <span className="text-sm font-semibold text-white">{col.title}</span>
            {col.links.map((link) => {
              const label = typeof link === 'string' ? link : link.label
              const to = typeof link === 'string' ? null : link.to
              if (to) {
                return (
                  <Link key={label} to={to} className="text-sm text-[#ffffff73] transition hover:text-white">
                    {label}
                  </Link>
                )
              }
              return (
                <span key={label} className="cursor-pointer text-sm text-[#ffffff73] transition hover:text-white">
                  {label}
                </span>
              )
            })}
          </div>
        ))}
      </div>
    </footer>
  )
}
