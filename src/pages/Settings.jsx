import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Settings() {
  return (
    <div className="relative min-h-screen bg-base">
      <Navbar />

      <div className="mx-auto max-w-[800px] px-16 pb-16 pt-32">
        <h1 className="mb-10 text-4xl font-bold text-white">Account Settings</h1>

        <section className="mb-8 rounded-card border border-[#ffffff1f] bg-surface p-8">
          <h2 className="mb-6 text-xl font-bold text-white">Profile</h2>
          <div className="mb-6 flex items-center gap-5">
            <div className="size-16 overflow-hidden rounded-full border-2 border-[#ffffff44] bg-primary">
              <img
                src="https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/7c5efe89da6dc917b02d7e330fc859218876fe66004d600cd2742b0c5762a206.jpg"
                alt="Avatar"
                className="size-full object-cover"
              />
            </div>
            <button type="button" className="rounded-pill border border-[#ffffff2e] px-4 py-2 text-sm text-[#ffffffcc]">
              Change Photo
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <SettingInput label="First Name" defaultValue="Eric" />
            <SettingInput label="Last Name" defaultValue="Secada" />
          </div>
          <SettingInput label="Email" defaultValue="eric.uixdesign@gmail.com" className="mt-4" />
          <button type="button" className="mt-6 rounded-pill bg-primary px-6 py-2.5 text-sm font-bold text-white">
            Save Changes
          </button>
        </section>

        <section className="mb-8 rounded-card border border-[#ffffff1f] bg-surface p-8">
          <h2 className="mb-6 text-xl font-bold text-white">Security</h2>
          <SettingInput label="Current Password" type="password" placeholder="••••••••" />
          <SettingInput label="New Password" type="password" placeholder="••••••••" className="mt-4" />
          <SettingInput label="Confirm Password" type="password" placeholder="••••••••" className="mt-4" />
          <button type="button" className="mt-6 rounded-pill border border-[#ffffff2e] px-6 py-2.5 text-sm text-[#ffffffcc]">
            Update Password
          </button>
        </section>

        <section className="rounded-card border border-[#ffffff1f] bg-surface p-8">
          <h2 className="mb-6 text-xl font-bold text-white">Notifications</h2>
          {[
            { label: 'Event reminders', desc: 'Get notified before your concerts' },
            { label: 'Price drops', desc: 'Alerts when ticket prices change' },
            { label: 'New releases', desc: 'Artist tour announcements' },
            { label: 'Marketing emails', desc: 'Promotions and special offers' },
          ].map((item) => (
            <label key={item.label} className="flex items-center justify-between border-b border-[#ffffff0f] py-4 last:border-0">
              <div>
                <div className="font-medium text-white">{item.label}</div>
                <div className="text-sm text-[#ffffff66]">{item.desc}</div>
              </div>
              <input type="checkbox" defaultChecked className="size-5 accent-[#6C4BF4]" />
            </label>
          ))}
        </section>
      </div>

      <Footer />
    </div>
  )
}

function SettingInput({ label, type = 'text', placeholder, defaultValue, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm text-[#ffffffaa]">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-[#ffffff1f] bg-[#ffffff08] px-4 py-3 text-sm text-white outline-none placeholder:text-[#ffffff55] focus:border-primary"
      />
    </label>
  )
}
