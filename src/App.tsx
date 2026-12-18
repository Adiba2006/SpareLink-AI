
import { useState } from 'react'
import {
  ArrowRight,
  Search,
  Store,
  MapPin,
  ShieldCheck,
  Package,
  Truck,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  Wrench,
  Zap,
  Car,
  Bike,
  Settings,
  CheckCircle2,
  Clock3,
  Headphones,
  Building2,
  Sparkles,
  Users,
  Boxes,
} from 'lucide-react'

type ActiveTab = 'explore' | 'register'

const categories = [
  { name: 'Engine Parts', icon: Settings, count: 'Engine components' },
  { name: 'Brakes & Clutch', icon: Zap, count: 'Brake systems' },
  { name: 'Electrical Parts', icon: Wrench, count: 'Sensors & wiring' },
  { name: 'Tyres & Wheels', icon: Package, count: 'Tyres & accessories' },
  { name: 'Two Wheeler Parts', icon: Bike, count: 'Bike components' },
  { name: 'Car Accessories', icon: Car, count: 'Car essentials' },
]

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Search your spare part',
    description:
      'Search by part name, part number or vehicle model. You can also describe what you need.',
  },
  {
    number: '02',
    icon: MapPin,
    title: 'Discover nearby shops',
    description:
      'Explore available sellers, compare prices and check their distance from your location.',
  },
  {
    number: '03',
    icon: Truck,
    title: 'Connect and get your part',
    description:
      'Contact the seller, request a quotation and arrange pickup or delivery.',
  },
]

const benefits = [
  {
    icon: Boxes,
    title: 'Connected inventory',
    description: 'Discover spare parts listed by multiple shops through one network.',
  },
  {
    icon: Sparkles,
    title: 'AI-powered discovery',
    description: 'Find relevant parts with intelligent search and matching assistance.',
  },
  {
    icon: MapPin,
    title: 'Local shop discovery',
    description: 'Explore nearby sellers and compare availability and prices.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust and transparency',
    description: 'Shop profiles, seller details and stock verification information.',
  },
]

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('explore')
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('Nagpur')
  const [mobileMenu, setMobileMenu] = useState(false)

  const handleSearch = () => {
    if (!search.trim()) {
      alert('Please enter a spare part name or part number.')
      return
    }

    alert(
      `Search interface ready! Your search: ${search}. Live results will be connected to the backend later.`,
    )
  }

  const handleRegister = () => {
    alert('Shop registration interface will be connected to the seller onboarding flow.')
  }

  const whatsappLink =
    'https://wa.me/?text=Hello%20SpareLink%20AI%2C%20I%20need%20support.'

  return (
    <div className="min-h-screen bg-white text-[#17324f]">
      {/* Announcement bar */}
      <div className="bg-[#173B66] px-4 py-2 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
        Nagpur's connected spare-parts discovery network
        <span className="ml-2 hidden text-blue-200 sm:inline">
          • One network, multiple shops
        </span>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
        <nav className="container-width flex h-[76px] items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173B66] text-white">
              <Wrench size={23} strokeWidth={2.3} />
            </div>
            <div>
              <div className="font-heading text-xl font-extrabold tracking-tight text-[#173B66]">
                SpareLink<span className="text-blue-600"> AI</span>
              </div>
              <div className="text-[9px] font-bold uppercase tracking-[2px] text-slate-400">
                Industrial intelligence
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 lg:flex">
            <a href="#home" className="transition hover:text-blue-600">Home</a>
            <a href="#categories" className="transition hover:text-blue-600">Categories</a>
            <a href="#how-it-works" className="transition hover:text-blue-600">How it works</a>
            <a href="#why-us" className="transition hover:text-blue-600">Why SpareLink</a>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <button
              onClick={() => setActiveTab('register')}
              className="rounded-lg px-4 py-2.5 text-sm font-bold text-[#173B66] transition hover:bg-blue-50"
            >
              Register your shop
            </button>
            <button
              onClick={() => alert('Login and OTP authentication will be connected later.')}
              className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
            >
              Login / Register
            </button>
          </div>

          <button
            className="rounded-lg p-2 text-[#173B66] sm:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </nav>

        {mobileMenu && (
          <div className="border-t border-slate-100 bg-white px-5 py-5 sm:hidden">
            <div className="flex flex-col gap-4 text-sm font-semibold">
              <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
              <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
              <a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
              <button onClick={() => { setActiveTab('register'); setMobileMenu(false) }} className="text-left text-blue-600">
                Register your shop
              </button>
              <button onClick={() => alert('OTP login will be connected later.')} className="rounded-lg bg-blue-600 py-3 text-white">
                Login / Register
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <main>
        <section id="home" className="hero-grid relative overflow-hidden bg-[#F8FAFC]">
          <div className="hero-glow pointer-events-none absolute -right-32 top-0 h-[550px] w-[550px] rounded-full" />
          <div className="container-width relative grid items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
                <Sparkles size={14} />
                SMARTER SPARE-PART DISCOVERY
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              </div>

              <h1 className="font-heading max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-[#173B66] sm:text-5xl lg:text-[58px]">
                The right spare part.
                <span className="mt-2 block text-[#2563EB]">
                  The right shop.
                </span>
                <span className="mt-2 block">Without the endless search.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                Discover automobile and two-wheeler spare parts across Nagpur.
                Compare shops, check availability and connect with sellers — all
                through one smart network.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-600" />
                  Multiple shops
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-600" />
                  Smart discovery
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-600" />
                  Local network
                </span>
              </div>

              {/* Main two tabs */}
              <div className="mt-10 grid max-w-xl grid-cols-2 gap-3">
                <button
                  onClick={() => setActiveTab('explore')}
                  className={`flex min-h-[68px] items-center justify-center gap-2 rounded-xl px-3 py-4 text-sm font-bold transition sm:text-base ${
                    activeTab === 'explore'
                      ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-200'
                      : 'border border-slate-200 bg-white text-[#173B66] hover:border-blue-300'
                  }`}
                >
                  <Search size={19} />
                  Explore Spare Parts
                </button>

                <button
                  onClick={() => setActiveTab('register')}
                  className={`flex min-h-[68px] items-center justify-center gap-2 rounded-xl px-3 py-4 text-sm font-bold transition sm:text-base ${
                    activeTab === 'register'
                      ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-200'
                      : 'border border-slate-200 bg-white text-[#173B66] hover:border-blue-300'
                  }`}
                >
                  <Store size={19} />
                  Register Your Shop
                </button>
              </div>

              {/* Explore panel */}
              {activeTab === 'explore' && (
                <div className="mt-4 max-w-xl rounded-2xl border border-slate-200 bg-white p-3 soft-shadow">
                  <label className="mb-2 block px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    What spare part are you looking for?
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <div className="flex flex-1 items-center gap-3 rounded-xl bg-slate-50 px-3">
                      <Search size={19} className="shrink-0 text-blue-600" />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        placeholder="e.g. Brake pad, clutch plate, bearing..."
                        className="h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400"
                      />
                    </div>
                    <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 sm:w-[130px]">
                      <MapPin size={17} className="shrink-0 text-blue-600" />
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="h-12 w-full bg-transparent text-sm font-semibold outline-none"
                      >
                        <option>Nagpur</option>
                        <option>Hingna</option>
                        <option>Wadi</option>
                        <option>Gandhibagh</option>
                      </select>
                    </div>
                    <button
                      onClick={handleSearch}
                      className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#173B66] px-5 text-sm font-bold text-white transition hover:bg-blue-800"
                    >
                      Search <ArrowRight size={17} />
                    </button>
                  </div>
                  <p className="mt-3 px-2 text-[11px] text-slate-400">
                    Search by part name, part number or vehicle model.
                  </p>
                </div>
              )}

              {/* Register panel */}
              {activeTab === 'register' && (
                <div className="mt-4 max-w-xl rounded-2xl border border-slate-200 bg-white p-5 soft-shadow">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Store size={22} />
                    </div>
                    <div>
                      <h3 className="font-heading font-extrabold text-[#173B66]">
                        Bring your shop online.
                      </h3>
                      <p className="text-xs text-slate-500">
                        Connect with customers looking for your inventory.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-semibold text-slate-600">
                    <span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> List your products</span>
                    <span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> Receive requests</span>
                    <span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> Manage inventory</span>
                    <span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-green-600" /> Grow your reach</span>
                  </div>
                  <button
                    onClick={handleRegister}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    Start Shop Registration <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-[510px]">
              <div className="absolute inset-8 rounded-full bg-blue-100/70 blur-3xl" />
              <div className="relative rounded-[28px] border border-white bg-white p-4 soft-shadow sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-400">SPARELINK DISCOVERY</p>
                    <h3 className="mt-1 font-heading text-lg font-extrabold text-[#173B66]">
                      Your local spare network
                    </h3>
                  </div>
                  <div className="rounded-xl bg-green-50 p-3 text-green-600">
                    <MapPin size={22} />
                  </div>
                </div>

                <div className="relative mt-5 overflow-hidden rounded-2xl bg-[#EDF4FF] p-5">
                  <div className="absolute inset-0 opacity-50">
                    <div className="absolute left-[20%] top-0 h-full w-px bg-blue-200" />
                    <div className="absolute left-[60%] top-0 h-full w-px bg-blue-200" />
                    <div className="absolute top-[30%] h-px w-full bg-blue-200" />
                    <div className="absolute top-[70%] h-px w-full bg-blue-200" />
                  </div>
                  <div className="relative flex min-h-[235px] items-center justify-center">
                    <div className="absolute left-[13%] top-[16%] rounded-xl border border-blue-100 bg-white p-3 shadow-md">
                      <Store className="text-blue-600" size={20} />
                    </div>
                    <div className="absolute right-[13%] top-[18%] rounded-xl border border-blue-100 bg-white p-3 shadow-md">
                      <Wrench className="text-blue-600" size={20} />
                    </div>
                    <div className="absolute bottom-[14%] left-[22%] rounded-xl border border-blue-100 bg-white p-3 shadow-md">
                      <Package className="text-blue-600" size={20} />
                    </div>
                    <div className="absolute bottom-[13%] right-[20%] rounded-xl border border-blue-100 bg-white p-3 shadow-md">
                      <Store className="text-blue-600" size={20} />
                    </div>
                    <div className="float-animation relative flex h-24 w-24 items-center justify-center rounded-full border-[9px] border-white bg-[#2563EB] text-white shadow-xl">
                      <Search size={35} />
                    </div>
                    <div className="absolute bottom-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#173B66] shadow-sm">
                      Nagpur shop network
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-blue-600">
                      <Boxes size={18} />
                      <span className="text-xs font-bold">Shared inventory</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">Explore listed stock across shops.</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-green-600">
                      <MapPin size={18} />
                      <span className="text-xs font-bold">Nearby discovery</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">Compare local seller locations.</p>
                  </div>
                </div>
                <p className="mt-4 text-center text-[10px] text-slate-400">
                  Illustrative product preview • Live shop data will be connected later
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-slate-100 bg-white py-6">
          <div className="container-width flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-heading text-base font-extrabold tracking-wide text-[#173B66] sm:text-lg">
                One Network. Multiple Shops. Smart Inventory.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Connecting customers and spare-parts sellers through one platform.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
              <ShieldCheck size={16} />
              Built around shop discovery and transparency
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="container-width py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[2px] text-blue-600">
                Explore categories
              </p>
              <h2 className="font-heading mt-3 text-3xl font-extrabold text-[#173B66] sm:text-4xl">
                Find the part you need.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
                Browse common automobile and two-wheeler spare-part categories.
                More product categories can be added as the network grows.
              </p>
            </div>
            <button
              onClick={() => { setActiveTab('explore'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="flex items-center gap-2 text-sm font-bold text-blue-600"
            >
              Explore all parts <ArrowRight size={17} />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.name}
                  onClick={() => {
                    setActiveTab('explore')
                    setSearch(category.name)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="group rounded-2xl border border-slate-100 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-5 text-sm font-extrabold text-[#173B66]">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {category.count}
                  </p>
                  <ChevronRight size={16} className="mt-4 text-blue-500" />
                </button>
              )
            })}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-[#F8FAFC] py-20">
          <div className="container-width">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[2px] text-blue-600">
                Simple process
              </p>
              <h2 className="font-heading mt-3 text-3xl font-extrabold text-[#173B66] sm:text-4xl">
                Spare parts, made easier.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                From searching for a part to connecting with a nearby seller,
                everything starts in one place.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon
                return (
                  <div key={step.number} className="relative rounded-2xl border border-slate-100 bg-white p-7 card-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                        <Icon size={26} />
                      </div>
                      <span className="font-heading text-3xl font-extrabold text-blue-100">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-7 font-heading text-lg font-extrabold text-[#173B66]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Why us */}
        <section id="why-us" className="container-width py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[2px] text-blue-600">
                Why SpareLink AI?
              </p>
              <h2 className="font-heading mt-3 text-3xl font-extrabold leading-tight text-[#173B66] sm:text-4xl">
                Every shop connected.
                <span className="block text-blue-600">Every search smarter.</span>
              </h2>
              <p className="mt-5 text-sm leading-8 text-slate-500">
                SpareLink AI aims to bring independent spare-parts shops into
                one discoverable network, helping customers find parts without
                calling shop after shop.
              </p>
              <button
                onClick={() => setActiveTab('register')}
                className="mt-7 flex items-center gap-2 rounded-xl bg-[#173B66] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                Join the network <ArrowRight size={17} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <div key={benefit.title} className="rounded-2xl border border-slate-100 p-6 transition hover:border-blue-200 hover:shadow-md">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={23} />
                    </div>
                    <h3 className="mt-5 font-heading text-base font-extrabold text-[#173B66]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      {benefit.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Seller CTA */}
        <section className="container-width pb-20">
          <div className="relative overflow-hidden rounded-[28px] bg-[#173B66] px-7 py-12 text-white sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border-[45px] border-white/5" />
            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
                  <Store size={15} /> FOR SPARE-PARTS SHOPS
                </div>
                <h2 className="font-heading max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">
                  Your shop deserves to be discovered.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100">
                  List your inventory, receive customer enquiries and become
                  part of Nagpur's growing spare-parts discovery network.
                </p>
              </div>
              <button
                onClick={() => { setActiveTab('register'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                className="flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#173B66] transition hover:bg-blue-50"
              >
                Register your shop <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-[#F8FAFC]">
        <div className="container-width grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173B66] text-white">
                <Wrench size={21} />
              </div>
              <span className="font-heading text-xl font-extrabold text-[#173B66]">
                SpareLink <span className="text-blue-600">AI</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
              Connecting customers and spare-parts shops through intelligent
              discovery and shared inventory.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-extrabold text-[#173B66]">Explore</h4>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
              <a href="#categories" className="hover:text-blue-600">Spare parts</a>
              <a href="#how-it-works" className="hover:text-blue-600">How it works</a>
              <a href="#why-us" className="hover:text-blue-600">Why SpareLink</a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-extrabold text-[#173B66]">For sellers</h4>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
              <button onClick={() => { setActiveTab('register'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="text-left hover:text-blue-600">Register your shop</button>
              <button onClick={() => alert('Seller login will be connected later.')} className="text-left hover:text-blue-600">Seller login</button>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-extrabold text-[#173B66]">Support</h4>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              Need help finding a spare part? Connect with our support team.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={17} /> WhatsApp Support
            </a>
          </div>
        </div>

        <div className="border-t border-slate-200">
          <div className="container-width flex flex-col justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} SpareLink AI. All rights reserved.</p>
            <p>One Network. Multiple Shops. Smart Inventory.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp support */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp support"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-xl shadow-green-900/20 transition hover:scale-110 hover:bg-green-700"
      >
        <MessageCircle size={27} />
      </a>
    </div>
  )
}

export default App
