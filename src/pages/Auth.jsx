import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Auth({ mode = 'signin' }) {
  const navigate = useNavigate()
  const isSignIn = mode === 'signin'
  const [form, setForm] = useState({ email: '', password: '', name: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/')
  }

  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-1/2 lg:block">
        <img
          src="https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/fdb07cb840e89e00a996bf7936b21cf10fd1d5e40ef4f4681c55854f7ab8c690.jpg"
          alt=""
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(108,_75,_244,_0.6)_0%,_rgba(11,_10,_18,_0.9)_100%)]" />
        <div className="absolute bottom-12 left-12">
          <h2 className="text-4xl font-bold text-white">Concerning</h2>
          <p className="mt-2 text-lg text-[#ffffffcc]">Your gateway to live music</p>
        </div>
      </div>

      <div className="flex w-full flex-col justify-center bg-base px-12 lg:w-1/2 lg:px-20">
        <h1 className="mb-2 text-3xl font-bold text-white">
          {isSignIn ? 'Welcome back' : 'Create account'}
        </h1>
        <p className="mb-8 text-[#ffffffaa]">
          {isSignIn ? 'Sign in to access your tickets and account' : 'Join Concerning to discover live music'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isSignIn && (
            <AuthInput
              label="Full Name"
              placeholder="Your name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
          )}
          <AuthInput
            label="Email"
            type="email"
            placeholder="you@email.com"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
          />
          <AuthInput
            label="Password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(v) => setForm({ ...form, password: v })}
          />

          <button
            type="submit"
            className="w-full rounded-pill bg-primary py-4 text-base font-bold text-white transition hover:bg-primary-hover"
          >
            {isSignIn ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#ffffffaa]">
          {isSignIn ? "Don't have an account?" : 'Already have an account?'}{' '}
          <Link to={isSignIn ? '/signup' : '/signin'} className="font-medium text-accent hover:underline">
            {isSignIn ? 'Sign Up' : 'Sign In'}
          </Link>
        </p>
      </div>
    </div>
  )
}

function AuthInput({ label, type = 'text', placeholder, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-[#ffffffaa]">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#ffffff1f] bg-[#ffffff08] px-4 py-3 text-white outline-none placeholder:text-[#ffffff55] focus:border-primary"
      />
    </label>
  )
}
