import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Checkout() {
  const navigate = useNavigate()
  const location = useLocation()
  const order = location.state

  const [timeLeft, setTimeLeft] = useState(600)

  useEffect(() => {
    if (!order) return
    const timer = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [order])

  if (!order) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-base text-white">
        <p>No order in progress.</p>
        <Link to="/" className="text-accent underline">Back to Home</Link>
      </div>
    )
  }

  const { concert, tier, quantity, subtotal, serviceFee, total } = order
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div className="relative min-h-screen bg-base">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <Navbar />

      <div className="relative mx-auto max-w-[1200px] px-16 pb-16 pt-32">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <nav className="mb-2 flex items-center gap-2 text-sm text-[#ffffffaa]">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link to={`/buy/${concert.id}`} className="hover:text-white">Buy Ticket</Link>
              <span>/</span>
              <span className="text-white">Checkout</span>
            </nav>
            <h1 className="text-4xl font-bold text-white">Checkout</h1>
          </div>
          <div className="rounded-pill border border-[#ff6b6b66] bg-[#ff6b6b22] px-4 py-2 text-sm font-medium text-[#ffaaaa]">
            Hold expires in {minutes}:{seconds.toString().padStart(2, '0')}
          </div>
        </div>

        <div className="flex gap-10">
          <div className="flex flex-1 flex-col gap-8">
            <FormSection number={1} title="Contact Details">
              <div className="grid grid-cols-2 gap-4">
                <Input label="First Name" placeholder="Eric" />
                <Input label="Last Name" placeholder="Secada" />
              </div>
              <Input label="Email" placeholder="you@email.com" type="email" />
              <Input label="Phone" placeholder="+1 (555) 000-0000" />
            </FormSection>

            <FormSection number={2} title="Payment Method">
              <Input label="Card Number" placeholder="4242 4242 4242 4242" />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Expiry" placeholder="MM/YY" />
                <Input label="CVC" placeholder="123" />
              </div>
              <Input label="Cardholder Name" placeholder="Name on card" />
            </FormSection>

            <FormSection number={3} title="Billing Address">
              <Input label="Street Address" placeholder="123 Main St" />
              <div className="grid grid-cols-3 gap-4">
                <Input label="City" placeholder="Los Angeles" />
                <Input label="State" placeholder="CA" />
                <Input label="ZIP" placeholder="90001" />
              </div>
            </FormSection>
          </div>

          <div className="w-[380px] shrink-0 space-y-5">
            <div className="rounded-card border border-[#ffffff1f] bg-surface p-6">
              <h3 className="mb-4 text-lg font-bold text-white">Order Summary</h3>
              <div className="mb-4 flex gap-4">
                <img src={concert.poster} alt="" className="size-16 rounded-xl object-cover" />
                <div>
                  <p className="text-sm font-semibold text-white">{concert.title}</p>
                  <p className="text-xs text-[#ffffffaa]">{tier} × {quantity}</p>
                </div>
              </div>
              <div className="space-y-2 border-t border-[#ffffff14] pt-4 text-sm">
                <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                <Row label="Service fee (10%)" value={`$${serviceFee.toFixed(2)}`} />
                <div className="flex gap-2 pt-2">
                  <input
                    placeholder="Promo code"
                    className="flex-1 rounded-xl border border-[#ffffff1f] bg-[#ffffff08] px-3 py-2 text-sm text-white outline-none placeholder:text-[#ffffff66]"
                  />
                  <button type="button" className="rounded-xl border border-[#ffffff2e] px-3 py-2 text-sm text-[#ffffffcc]">
                    Apply
                  </button>
                </div>
                <Row label="Total" value={`$${total.toFixed(2)}`} bold />
              </div>
              <button
                type="button"
                onClick={() => navigate('/confirmation', { state: { ...order, orderNumber: 'ORD-88421' } })}
                className="mt-6 w-full rounded-pill bg-primary py-4 text-base font-bold text-white transition hover:bg-primary-hover"
              >
                Pay ${total.toFixed(2)}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#ffffff66]">
                <svg className="size-3.5" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                SSL Secure Checkout
              </p>
            </div>

            <div className="rounded-card border border-[#ffffff1f] bg-[#6c4bf414] p-5">
              <div className="mb-2 flex items-center gap-2">
                <svg className="size-5 text-accent" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span className="font-semibold text-white">100% Buyer Guarantee</span>
              </div>
              <p className="text-sm text-[#ffffffaa]">
                Your tickets are protected. Full refund if the event is cancelled.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FormSection({ number, title, children }) {
  return (
    <section className="rounded-card border border-[#ffffff1f] bg-surface p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
          {number}
        </span>
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

function Input({ label, placeholder, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-[#ffffffaa]">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#ffffff1f] bg-[#ffffff08] px-4 py-3 text-sm text-white outline-none placeholder:text-[#ffffff55] focus:border-primary"
      />
    </label>
  )
}

function Row({ label, value, bold }) {
  return (
    <div className={`flex justify-between ${bold ? 'text-base font-bold text-white' : 'text-[#ffffffcc]'}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}
