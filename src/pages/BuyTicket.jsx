import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ShaderOverlay from '../components/ShaderOverlay'
import { getConcertById, ticketTiers } from '../data/concerts'

export default function BuyTicket() {
  const { id } = useParams()
  const navigate = useNavigate()
  const concert = getConcertById(id)
  const tiers = ticketTiers(concert?.priceFrom || 89)

  const [selectedTier, setSelectedTier] = useState(tiers[1]?.id || 'reserved')
  const [quantity, setQuantity] = useState(2)

  if (!concert) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base text-white">
        Concert not found
      </div>
    )
  }

  const tier = tiers.find((t) => t.id === selectedTier)
  const subtotal = (tier?.price || 0) * quantity
  const serviceFee = subtotal * 0.1
  const total = subtotal + serviceFee

  const handleContinue = () => {
    navigate('/checkout', {
      state: {
        concert,
        tier: tier?.name,
        tierPrice: tier?.price,
        quantity,
        subtotal,
        serviceFee,
        total,
      },
    })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-base">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: `url('${concert.poster}')` }}
      />
      <ShaderOverlay blend={concert.blend || 'mix-blend-color-dodge'} opacity={0.8} />
      <div className="absolute inset-0 bg-[#0b0a12cc]" />

      <Navbar />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-8 pt-24">
        <div className="flex w-full max-w-[1120px] flex-col overflow-hidden rounded-card border border-[#ffffff1f] bg-surface shadow-xl">
          <div className="flex">
            <div className="relative flex w-[440px] shrink-0 flex-col justify-end overflow-hidden p-9">
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${concert.poster}')` }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,_rgba(8,_7,_15,_0.93)_0%,_rgba(8,_7,_15,_0.533)_50%,_rgba(8,_7,_15,_0.267)_100%)]" />
              <div className="relative flex flex-col gap-3.5">
                <h2 className="text-3xl font-bold leading-[1.1] text-white">{concert.title}</h2>
                <div className="flex items-center gap-2.5 text-[15px] text-[#ffffffdd]">
                  <CalendarIcon />
                  {concert.date}
                </div>
                <div className="flex items-center gap-2.5 text-[15px] text-[#ffffffdd]">
                  <PinIcon />
                  {concert.venue}
                </div>
                <p className="text-[13px] text-[#ffffff99]">{concert.description}</p>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-[18px] p-9">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[22px] font-bold text-white">Select Tickets</h3>
                  <p className="text-[13px] text-[#ffffff88]">Choose your ticket type and quantity</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="flex size-10 items-center justify-center rounded-full border border-[#ffffff1f] bg-[#ffffff12]"
                  aria-label="Close"
                >
                  <svg className="size-[18px] text-[#ffffffcc]" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {tiers.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTier(t.id)}
                    className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${
                      selectedTier === t.id
                        ? 'border-2 border-primary bg-[#6c4bf41f]'
                        : 'border border-[#ffffff1a] bg-[#ffffff08]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex size-[22px] shrink-0 items-center justify-center rounded-full ${
                          selectedTier === t.id ? 'bg-primary' : 'border-2 border-[#ffffff33]'
                        }`}
                      >
                        {selectedTier === t.id && (
                          <svg className="size-[13px] text-white" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div className="text-base font-semibold text-white">{t.name}</div>
                        <div className="text-[13px] text-[#ffffff88]">{t.benefit}</div>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-accent">${t.price}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-semibold text-white">Quantity</div>
                  <div className="text-xs text-[#ffffff77]">Max 6 tickets per order</div>
                </div>
                <div className="flex items-center gap-[18px]">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex size-10 items-center justify-center rounded-full border border-[#ffffff1f] bg-[#ffffff12]"
                  >
                    <svg className="size-4 text-[#ffffffcc]" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                  <span className="w-6 text-center text-xl font-bold text-white">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(6, quantity + 1))}
                    className="flex size-10 items-center justify-center rounded-full bg-primary"
                  >
                    <svg className="size-4 text-white" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#ffffff14] bg-[#0e0c16] px-10 py-6">
            <div>
              <div className="text-xs uppercase tracking-[0.3px] text-[#ffffff77]">
                Subtotal · {quantity} x {tier?.name}
              </div>
              <div className="text-[26px] font-bold text-white">${subtotal.toFixed(2)}</div>
            </div>
            <button
              type="button"
              onClick={handleContinue}
              className="flex items-center gap-2.5 rounded-pill bg-primary px-10 py-[18px] text-[17px] font-bold text-white transition hover:bg-primary-hover"
            >
              Continue to Payment
              <svg className="size-[18px]" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg className="size-4 shrink-0 text-accent" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg className="size-4 shrink-0 text-accent" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
