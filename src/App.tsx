
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight, Search, Store, MapPin, ShieldCheck, Package,
  Truck, MessageCircle, Menu, X, Wrench, Zap, Car, Bike,
  Settings, CheckCircle2, LogOut, RefreshCw,
ShoppingBag, ClipboardList
} from 'lucide-react'

import {
  requestOtp, verifyOtp, fetchShops, fetchProducts,
  registerShop, getToken
} from './api'

type Item = Record<string, any>

const categories = [
  { name: 'Engine Parts', icon: Settings },
  { name: 'Brakes & Clutch', icon: Zap },
  { name: 'Electrical Parts', icon: Wrench },
  { name: 'Tyres & Wheels', icon: Package },
  { name: 'Two Wheeler Parts', icon: Bike },
  { name: 'Car Accessories', icon: Car },
]

function App() {
  const [activeTab, setActiveTab] = useState<'explore' | 'register'>('explore')
  const [search, setSearch] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const [showLogin, setShowLogin] = useState(false)
  const [showShopForm, setShowShopForm] = useState(false)

  const [phone, setPhone] = useState('')
  const [fullName, setFullName] = useState('')
  const [otp, setOtp] = useState('')
  const [role, setRole] = useState('customer')
  const [loginStep, setLoginStep] = useState(1)
  const [demoOtp, setDemoOtp] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const [shops, setShops] = useState<Item[]>([])
  const [products, setProducts] = useState<Item[]>([])
  const [results, setResults] = useState<Item[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const [userLoggedIn, setUserLoggedIn] = useState(!!getToken())
  const [dashboardRole, setDashboardRole] = useState(
    localStorage.getItem('sparelink_role') || 'customer'
  )
  const [currentUser, setCurrentUser] = useState(
    localStorage.getItem('sparelink_name') || 'User'
  )

  const [shopName, setShopName] = useState('')
  const [shopAddress, setShopAddress] = useState('')
  const [shopArea, setShopArea] = useState('Nagpur')
  const [shopPhone, setShopPhone] = useState('')
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')
  const [shopMessage, setShopMessage] = useState('')
  const [shopLoading, setShopLoading] = useState(false)

  const whatsappLink =
    'https://wa.me/?text=Hello%20SpareLink%20AI%2C%20I%20need%20support.'

  function normalizeList(data: any): Item[] {
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.items)) return data.items
    if (Array.isArray(data?.results)) return data.results
    if (Array.isArray(data?.shops)) return data.shops
    if (Array.isArray(data?.products)) return data.products
    return []
  }

  async function loadMarketplace() {
    try {
      const [shopData, productData] = await Promise.all([
        fetchShops(),
        fetchProducts(),
      ])
      setShops(normalizeList(shopData))
      setProducts(normalizeList(productData))
    } catch (error) {
      console.error('Marketplace loading error:', error)
    }
  }

  useEffect(() => {
    loadMarketplace()
  }, [])

  async function handleSendOtp() {
    if (phone.length !== 10 || !fullName.trim()) {
      setMessage('Enter your name and valid 10-digit mobile number.')
      return
    }

    try {
      setLoading(true)
      setMessage('')
      const data = await requestOtp(phone)
      setDemoOtp(data.demo_otp || '')
      setLoginStep(2)
      setMessage(data.message || 'OTP generated successfully.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'OTP request failed.')
    } finally {
      setLoading(false)
    }
  }

  async function handleVerifyOtp() {
    if (!otp.trim()) {
      setMessage('Please enter your OTP.')
      return
    }

    try {
      setLoading(true)
      setMessage('')

      const data = await verifyOtp({
        phone,
        otp,
        full_name: fullName,
        role,
        preferred_language: 'en',
      })

      const token = data.access_token || data.token

      if (!token) throw new Error('Backend did not return a login token.')

      localStorage.setItem('sparelink_token', token)
      localStorage.setItem('sparelink_role', role)
      localStorage.setItem('sparelink_name', fullName)

      setDashboardRole(role)
      setCurrentUser(fullName)
      setUserLoggedIn(true)
      setShowLogin(false)
      setLoginStep(1)
      setOtp('')
      setDemoOtp('')
      setMessage('')

      await loadMarketplace()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'OTP verification failed.')
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('sparelink_token')
    localStorage.removeItem('sparelink_role')
    localStorage.removeItem('sparelink_name')
    setUserLoggedIn(false)
    setDashboardRole('customer')
    setCurrentUser('User')
    setShowShopForm(false)
    setHasSearched(false)
  }

  async function handleShopRegistration() {
    if (!getToken()) {
      setShowShopForm(false)
      setShowLogin(true)
      setMessage('Please login as a seller before registering your shop.')
      return
    }

    if (!shopName.trim() || !shopAddress.trim() || !shopPhone.trim()) {
      setShopMessage('Please fill in shop name, address and phone.')
      return
    }

    try {
      setShopLoading(true)
      setShopMessage('')

      await registerShop({
        name: shopName,
        address: shopAddress,
        area: shopArea,
        phone: shopPhone,
        latitude: Number(latitude) || 0,
        longitude: Number(longitude) || 0,
      })

      setShopMessage('Shop registered successfully!')
      await loadMarketplace()

      setShopName('')
      setShopAddress('')
      setShopPhone('')
      setLatitude('')
      setLongitude('')
    } catch (error) {
      setShopMessage(error instanceof Error ? error.message : 'Shop registration failed.')
    } finally {
      setShopLoading(false)
    }
  }

  function handleSearch() {
    if (!search.trim()) {
      alert('Please enter a spare part name or part number.')
      return
    }

    const term = search.toLowerCase()

    const matched = products.filter(product => {
      const searchable = [
        product.name, product.title, product.part_name,
        product.part_number, product.vehicle_model,
        product.description, product.category,
      ].filter(Boolean).join(' ').toLowerCase()

      return searchable.includes(term)
    })

    setResults(matched)
    setHasSearched(true)
  }

  const displayedShops = useMemo(() => shops, [shops])

  function openRegister() {
    setActiveTab('register')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const inputClass = 'w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500'

  function ShopRegistrationModal() {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
        <div className="my-8 w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#173B66]">Register your shop</h2>
            <button onClick={() => setShowShopForm(false)}><X /></button>
          </div>

          <div className="grid gap-3">
            <input value={shopName} onChange={e => setShopName(e.target.value)} placeholder="Shop name" className={inputClass} />
            <input value={shopAddress} onChange={e => setShopAddress(e.target.value)} placeholder="Full shop address" className={inputClass} />
            <input value={shopArea} onChange={e => setShopArea(e.target.value)} placeholder="Area" className={inputClass} />
            <input value={shopPhone} onChange={e => setShopPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="Shop phone number" className={inputClass} />
            <div className="grid grid-cols-2 gap-3">
              <input value={latitude} onChange={e => setLatitude(e.target.value)} placeholder="Latitude" className={inputClass} />
              <input value={longitude} onChange={e => setLongitude(e.target.value)} placeholder="Longitude" className={inputClass} />
            </div>
          </div>

          <button disabled={shopLoading} onClick={handleShopRegistration} className="mt-5 w-full rounded-xl bg-blue-600 p-3 font-bold text-white disabled:opacity-50">
            {shopLoading ? 'Registering...' : 'Submit shop registration'}
          </button>
          {shopMessage && <p className="mt-4 rounded-lg bg-slate-50 p-3 text-center text-sm">{shopMessage}</p>}
        </div>
      </div>
    )
  }

  if (userLoggedIn) {
    const isSeller = dashboardRole === 'seller'

    return (
      <div className="min-h-screen bg-slate-50 text-[#17324f]">
        <header className="sticky top-0 z-40 flex items-center justify-between bg-[#173B66] px-5 py-4 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-2"><Wrench size={23} /></div>
            <div>
              <h1 className="text-xl font-extrabold">SpareLink AI</h1>
              <p className="text-xs text-blue-200">{isSeller ? 'Seller Dashboard' : 'Customer Dashboard'}</p>
            </div>
          </div>
          <button onClick={logout} className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#173B66]">
            <LogOut size={16} /> Logout
          </button>
        </header>

        <main className="mx-auto max-w-7xl px-5 py-10">
          <div className="mb-8">
            <p className="text-sm font-semibold text-blue-600">Welcome back</p>
            <h2 className="mt-1 text-3xl font-extrabold text-[#173B66]">{currentUser}</h2>
            <p className="mt-2 text-slate-500">{isSeller ? 'Manage your shop and inventory.' : 'Find the spare parts you need across Nagpur.'}</p>
          </div>

          {isSeller ? (
            <>
              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  { label: 'Registered shops', value: shops.length, icon: Store },
                  { label: 'Listed products', value: products.length, icon: Package },
                  { label: 'Orders', value: '—', icon: ClipboardList },
                ].map(card => {
                  const Icon = card.icon
                  return (
                    <div key={card.label} className="rounded-2xl border bg-white p-6 shadow-sm">
                      <Icon className="text-blue-600" size={28} />
                      <p className="mt-4 text-sm text-slate-500">{card.label}</p>
                      <p className="mt-1 text-3xl font-extrabold text-[#173B66]">{card.value}</p>
                    </div>
                  )
                })}
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <button onClick={() => setShowShopForm(true)} className="rounded-2xl border bg-white p-7 text-left shadow-sm transition hover:shadow-lg">
                  <Store size={30} className="text-blue-600" />
                  <h3 className="mt-4 text-xl font-extrabold">Register Your Shop</h3>
                  <p className="mt-2 text-sm text-slate-500">Add your shop to the SpareLink network.</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-blue-600">Register now <ArrowRight size={17} /></span>
                </button>

                <div className="rounded-2xl border bg-white p-7 shadow-sm">
                  <Package size={30} className="text-blue-600" />
                  <h3 className="mt-4 text-xl font-extrabold">Inventory</h3>
                  <p className="mt-2 text-sm text-slate-500">Your product inventory module will be connected next.</p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <h3 className="text-xl font-extrabold text-[#173B66]">Find Spare Parts</h3>
                <p className="mt-2 text-sm text-slate-500">Search by part name, part number or vehicle model.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSearch()} placeholder="Brake pad, clutch plate, bearing..." className="min-w-0 flex-1 rounded-xl border p-3" />
                  <button onClick={handleSearch} className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white"><Search size={18} /> Search</button>
                </div>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <Store size={28} className="text-blue-600" />
                  <h3 className="mt-3 text-xl font-extrabold">Nearby Shops</h3>
                  <p className="mt-2 text-sm text-slate-500">{shops.length} shop records returned by backend.</p>
                  <button onClick={() => document.getElementById('customer-shops')?.scrollIntoView({ behavior: 'smooth' })} className="mt-4 font-bold text-blue-600">View shops <ArrowRight size={16} className="inline" /></button>
                </div>
                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <ShoppingBag size={28} className="text-blue-600" />
                  <h3 className="mt-3 text-xl font-extrabold">Listed Products</h3>
                  <p className="mt-2 text-sm text-slate-500">{products.length} products currently listed.</p>
                </div>
              </div>
            </>
          )}

          {hasSearched && !isSeller && (
            <section className="mt-10">
              <h3 className="text-2xl font-extrabold text-[#173B66]">Search results</h3>
              {results.length === 0 ? (
                <p className="mt-4 rounded-xl bg-white p-6 text-slate-500">No matching products found in the currently listed inventory.</p>
              ) : (
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((item, index) => (
                    <div key={item.id || index} className="rounded-2xl border bg-white p-5">
                      <h4 className="font-extrabold">{item.name || item.title || item.part_name || 'Spare part'}</h4>
                      <p className="mt-2 text-sm text-slate-500">{item.description || item.vehicle_model || item.part_number || ''}</p>
                      <p className="mt-3 font-bold text-blue-600">{item.price != null ? `₹${item.price}` : 'Price not provided'}</p>
                      <p className="mt-1 text-xs text-slate-500">Quantity: {item.quantity ?? 'Not specified'}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {!isSeller && (
            <section id="customer-shops" className="mt-10">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-extrabold text-[#173B66]">Registered Shops</h3>
                <button onClick={loadMarketplace} className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-bold text-blue-600"><RefreshCw size={16} /> Refresh</button>
              </div>
              {shops.length === 0 ? (
                <p className="mt-4 rounded-xl bg-white p-6 text-slate-500">No shop records returned by backend yet.</p>
              ) : (
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {shops.map((shop, index) => (
                    <div key={shop.id || index} className="rounded-xl border bg-white p-5">
                      <h4 className="font-extrabold">{shop.name || 'Shop'}</h4>
                      <p className="mt-2 text-sm text-slate-500">{shop.address || 'Address not provided'}</p>
                      <p className="mt-2 text-xs text-slate-500">{shop.area || 'Nagpur'}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </main>

        {showShopForm && <ShopRegistrationModal />}
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-xl"><MessageCircle size={27} /></a>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-[#17324f]">
      <div className="bg-[#173B66] px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
        Nagpur's connected spare-parts discovery network
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173B66] text-white"><Wrench size={23} /></div>
            <div>
              <div className="text-xl font-extrabold text-[#173B66]">SpareLink<span className="text-blue-600"> AI</span></div>
              <div className="text-[9px] font-bold uppercase tracking-[2px] text-slate-400">Industrial intelligence</div>
            </div>
          </a>

          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
            <a href="#home">Home</a>
            <a href="#categories">Categories</a>
            <a href="#how-it-works">How it works</a>
            <a href="#shops">Shops</a>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <button onClick={openRegister} className="rounded-lg px-4 py-2.5 text-sm font-bold text-[#173B66] hover:bg-blue-50">Register your shop</button>
            <button onClick={() => setShowLogin(true)} className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white">Login / Register</button>
          </div>

          <button className="rounded-lg p-2 sm:hidden" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
        </nav>

        {mobileMenu && (
          <div className="flex flex-col gap-4 border-t bg-white px-5 py-5 text-sm font-semibold sm:hidden">
            <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
            <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
            <a href="#shops" onClick={() => setMobileMenu(false)}>Shops</a>
            <button onClick={() => { setShowLogin(true); setMobileMenu(false) }}>Login / Register</button>
            <button onClick={() => { openRegister(); setMobileMenu(false) }}>Register your shop</button>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-[#F8FAFC]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm"><CheckCircle2 size={15} /> SMARTER SPARE-PART DISCOVERY</div>
              <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#173B66] sm:text-5xl lg:text-6xl">
                The right spare part.<span className="mt-2 block text-blue-600">The right shop.</span><span className="mt-2 block">Without the endless search.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">Discover automobile and two-wheeler spare parts across Nagpur. Compare shops, check availability and connect with sellers — all through one smart network.</p>

              <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold text-slate-600">
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-green-600" /> Multiple shops</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-green-600" /> Smart discovery</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-green-600" /> Local network</span>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-2 gap-3">
                <button onClick={() => setActiveTab('explore')} className={`flex min-h-[65px] items-center justify-center gap-2 rounded-xl px-3 py-4 text-sm font-bold ${activeTab === 'explore' ? 'bg-blue-600 text-white shadow-lg' : 'border bg-white text-[#173B66]'}`}><Search size={19} /> Explore Spare Parts</button>
                <button onClick={openRegister} className={`flex min-h-[65px] items-center justify-center gap-2 rounded-xl px-3 py-4 text-sm font-bold ${activeTab === 'register' ? 'bg-blue-600 text-white shadow-lg' : 'border bg-white text-[#173B66]'}`}><Store size={19} /> Register Your Shop</button>
              </div>

              {activeTab === 'explore' && (
                <div className="mt-4 max-w-xl rounded-2xl border bg-white p-4 shadow-lg">
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">What spare part are you looking for?</label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSearch()} placeholder="Brake pad, clutch plate, bearing..." className="h-12 min-w-0 flex-1 rounded-xl bg-slate-50 px-4 text-sm outline-none" />
                    <button onClick={handleSearch} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#173B66] px-5 text-sm font-bold text-white">Search <ArrowRight size={17} /></button>
                  </div>
                </div>
              )}

              {activeTab === 'register' && (
                <div className="mt-4 max-w-xl rounded-2xl border bg-white p-5 shadow-lg">
                  <h3 className="font-bold text-[#173B66]">Bring your shop online.</h3>
                  <p className="mt-2 text-sm text-slate-500">Register your shop and connect with customers.</p>
                  <button onClick={() => { if (!userLoggedIn) setShowLogin(true); else setShowShopForm(true) }} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white">Start Shop Registration <ArrowRight size={17} /></button>
                </div>
              )}
            </div>

            <div className="mx-auto w-full max-w-[510px] rounded-[28px] border bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between border-b pb-4">
                <div><p className="text-xs font-semibold text-slate-400">SPARELINK DISCOVERY</p><h3 className="mt-1 text-lg font-extrabold text-[#173B66]">Your local spare network</h3></div>
                <div className="rounded-xl bg-green-50 p-3 text-green-600"><MapPin size={22} /></div>
              </div>
              <div className="mt-5 flex min-h-[270px] flex-col items-center justify-center rounded-2xl bg-[#EDF4FF] p-6 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-8 border-white bg-blue-600 text-white shadow-xl"><Search size={35} /></div>
                <h3 className="mt-5 font-extrabold text-[#173B66]">Nagpur shop network</h3>
                <p className="mt-2 text-sm text-slate-500">Discover listed shops and available spare parts.</p>
                <div className="mt-5 grid w-full grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white p-3"><strong className="block text-2xl text-blue-600">{shops.length}</strong><span className="text-xs text-slate-500">Registered shops</span></div>
                  <div className="rounded-xl bg-white p-3"><strong className="block text-2xl text-green-600">{products.length}</strong><span className="text-xs text-slate-500">Listed products</span></div>
                </div>
              </div>
              <p className="mt-4 text-center text-[10px] text-slate-400">Live counts from the SpareLink backend</p>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white py-6">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-center sm:flex-row sm:text-left">
            <div><p className="text-lg font-extrabold tracking-wide text-[#173B66]">One Network. Multiple Shops. Smart Inventory.</p><p className="mt-1 text-xs text-slate-500">Connecting customers and spare-parts sellers through one platform.</p></div>
            <div className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700"><ShieldCheck size={16} /> Built around shop discovery</div>
          </div>
        </section>

        {hasSearched && (
          <section className="mx-auto max-w-7xl px-5 py-12">
            <h2 className="text-2xl font-extrabold text-[#173B66]">Search results</h2>
            {results.length === 0 ? <p className="mt-6 rounded-xl bg-slate-50 p-6 text-sm text-slate-600">No matching products found in the currently listed inventory.</p> : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((item, index) => <div key={item.id || index} className="rounded-2xl border p-5 shadow-sm"><h3 className="font-extrabold text-[#173B66]">{item.name || item.title || item.part_name || 'Spare part'}</h3><p className="mt-2 text-sm text-slate-500">{item.description || item.vehicle_model || item.part_number || 'Product listing'}</p><p className="mt-3 font-bold text-blue-600">{item.price != null ? `₹${item.price}` : 'Price not provided'}</p></div>)}
              </div>
            )}
          </section>
        )}

        <section id="categories" className="mx-auto max-w-7xl px-5 py-20">
          <p className="text-xs font-extrabold uppercase tracking-[2px] text-blue-600">Explore categories</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#173B66] sm:text-4xl">Find the part you need.</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map(category => {
              const Icon = category.icon
              return <button key={category.name} onClick={() => { setActiveTab('explore'); setSearch(category.name); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="rounded-2xl border border-slate-100 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon size={23} /></div><h3 className="mt-5 text-sm font-extrabold text-[#173B66]">{category.name}</h3></button>
            })}
          </div>
        </section>

        <section id="how-it-works" className="bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-extrabold uppercase tracking-[2px] text-blue-600">Simple process</p><h2 className="mt-3 text-3xl font-extrabold text-[#173B66] sm:text-4xl">Spare parts, made easier.</h2></div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                { icon: Search, title: 'Search your spare part', description: 'Search by part name, part number or vehicle model.' },
                { icon: MapPin, title: 'Discover nearby shops', description: 'Explore registered sellers and their shop details.' },
                { icon: Truck, title: 'Connect and get your part', description: 'Contact the seller and arrange pickup or delivery.' },
              ].map((step, index) => {
                const Icon = step.icon
                return <div key={step.title} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"><div className="flex items-center justify-between"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Icon size={26} /></div><span className="text-3xl font-extrabold text-blue-100">0{index + 1}</span></div><h3 className="mt-7 text-lg font-extrabold text-[#173B66]">{step.title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{step.description}</p></div>
              })}
            </div>
          </div>
        </section>

        <section id="shops" className="mx-auto max-w-7xl px-5 py-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div><p className="text-xs font-extrabold uppercase tracking-[2px] text-blue-600">Local network</p><h2 className="mt-3 text-3xl font-extrabold text-[#173B66]">Registered shops</h2></div>
            <button onClick={loadMarketplace} className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold text-blue-600"><RefreshCw size={16} /> Refresh</button>
          </div>
          {displayedShops.length === 0 ? <p className="mt-6 rounded-xl bg-slate-50 p-6 text-sm text-slate-500">No registered shops returned by the backend yet.</p> : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {displayedShops.map((shop, index) => <div key={shop.id || index} className="rounded-2xl border p-5"><div className="flex items-center gap-3"><div className="rounded-xl bg-blue-50 p-3 text-blue-600"><Store size={22} /></div><div><h3 className="font-extrabold text-[#173B66]">{shop.name || 'Shop'}</h3><p className="text-xs text-slate-500">{shop.area || 'Nagpur'}</p></div></div><p className="mt-4 flex gap-2 text-sm text-slate-500"><MapPin size={16} /> {shop.address || 'Address not provided'}</p>{shop.phone && <p className="mt-2 text-sm text-slate-500">Phone: {shop.phone}</p>}</div>)}
            </div>
          )}
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20">
          <div className="relative overflow-hidden rounded-[28px] bg-[#173B66] px-7 py-12 text-white sm:px-12 sm:py-16">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]"><div><div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-blue-100"><Store size={15} /> FOR SPARE-PARTS SHOPS</div><h2 className="max-w-xl text-3xl font-extrabold sm:text-4xl">Your shop deserves to be discovered.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-blue-100">List your shop and become part of Nagpur's spare-parts discovery network.</p></div><button onClick={() => { setActiveTab('register'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#173B66]">Register your shop <ArrowRight size={18} /></button></div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-[#F8FAFC]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173B66] text-white"><Wrench size={21} /></div><span className="text-xl font-extrabold text-[#173B66]">SpareLink <span className="text-blue-600">AI</span></span></div><p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">Connecting customers and spare-parts shops through intelligent discovery and shared inventory.</p></div>
          <div><h4 className="font-extrabold text-[#173B66]">Explore</h4><div className="mt-4 flex flex-col gap-3 text-sm text-slate-500"><a href="#categories">Spare parts</a><a href="#how-it-works">How it works</a><a href="#shops">Shops</a></div></div>
          <div><h4 className="font-extrabold text-[#173B66]">For sellers</h4><button onClick={openRegister} className="mt-4 text-sm text-slate-500">Register your shop</button></div>
          <div><h4 className="font-extrabold text-[#173B66]">Support</h4><p className="mt-4 text-sm leading-7 text-slate-500">Need help finding a spare part? Connect with our support team.</p><a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-bold text-white"><MessageCircle size={17} /> WhatsApp Support</a></div>
        </div>
        <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-400">© {new Date().getFullYear()} SpareLink AI. One Network. Multiple Shops. Smart Inventory.</div>
      </footer>

      <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp support" className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-xl"><MessageCircle size={27} /></a>

      {showLogin && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-extrabold text-[#173B66]">SpareLink Login</h2><button onClick={() => { setShowLogin(false); setMessage('') }}><X /></button></div>
            {loginStep === 1 ? (
              <>
                <label className="text-sm font-semibold text-slate-600">Full name</label>
                <input value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Enter your name" className="mb-4 mt-2 w-full rounded-lg border p-3" />
                <label className="text-sm font-semibold text-slate-600">Mobile number</label>
                <input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" className="mb-4 mt-2 w-full rounded-lg border p-3" />
                <label className="text-sm font-semibold text-slate-600">I am a</label>
                <select value={role} onChange={e => setRole(e.target.value)} className="mt-2 w-full rounded-lg border p-3"><option value="customer">Customer</option><option value="seller">Seller / Shop owner</option></select>
                <button disabled={loading} onClick={handleSendOtp} className="mt-5 w-full rounded-lg bg-blue-600 p-3 font-bold text-white disabled:opacity-50">{loading ? 'Please wait...' : 'Send OTP'}</button>
              </>
            ) : (
              <>
                <p className="mb-3 text-sm text-slate-600">OTP sent to +91 {phone}</p>
                {demoOtp && <p className="mb-3 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">Demo OTP: <strong>{demoOtp}</strong></p>}
                <input value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))} placeholder="Enter OTP" className="w-full rounded-lg border p-3" />
                <button disabled={loading} onClick={handleVerifyOtp} className="mt-5 w-full rounded-lg bg-blue-600 p-3 font-bold text-white disabled:opacity-50">{loading ? 'Verifying...' : 'Verify & Login'}</button>
                <button onClick={() => setLoginStep(1)} className="mt-3 w-full text-sm text-blue-600">Change mobile number</button>
              </>
            )}
            {message && <p className="mt-4 rounded-lg bg-slate-50 p-3 text-center text-sm text-slate-600">{message}</p>}
          </div>
        </div>
      )}

      {showShopForm && <ShopRegistrationModal />}
    </div>
  )
}

export default App
