import { useNavigate } from 'react-router-dom'
import ShaderOverlay from './ShaderOverlay'

export default function HeroSlide({ slide }) {
  return (
    <div className="relative h-screen w-full">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${slide.poster}')` }}
      />
      <ShaderOverlay blend={slide.blend || 'mix-blend-color-dodge'} />
    </div>
  )
}

export function FloatingTicketCard({ slide }) {
  const navigate = useNavigate()

  return (
    <div className="absolute bottom-6 left-6 z-20 flex w-[calc(100%-48px)] items-center justify-between gap-10 rounded-card border border-[#ffffff1f] bg-[#12101ccc] p-10 shadow-xl backdrop-blur-xl">
      <div className="flex flex-col gap-3.5">
        <h1 className="text-[44px] font-bold leading-[1.05] tracking-[-1.1px] text-white">{slide.title}</h1>
        <p className="text-lg font-medium text-[#ffffffcc]">{slide.date}</p>
        <p className="text-[28px] font-bold text-accent">{slide.price}</p>
      </div>
      <button
        type="button"
        onClick={() => navigate(`/buy/${slide.id}`)}
        className="shrink-0 rounded-pill bg-primary px-11 py-5 text-lg font-bold text-white transition hover:bg-primary-hover"
      >
        Buy Ticket
      </button>
    </div>
  )
}

export function HeroNavButtons() {
  return (
    <>
      <button
        type="button"
        className="hero-prev absolute left-6 top-1/2 z-20 flex size-16 -translate-y-1/2 items-center justify-center rounded-full border border-[#ffffff2e] bg-[#12101c99] backdrop-blur transition hover:bg-[#12101ccc]"
        aria-label="Previous slide"
      >
        <svg className="size-6 text-white" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        type="button"
        className="hero-next absolute right-6 top-1/2 z-20 flex size-16 -translate-y-1/2 items-center justify-center rounded-full border border-[#ffffff2e] bg-[#12101c99] backdrop-blur transition hover:bg-[#12101ccc]"
        aria-label="Next slide"
      >
        <svg className="size-6 text-white" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </>
  )
}
