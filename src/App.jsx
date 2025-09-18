import { useState } from 'react'
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'
import './App.css'

function Navbar({ onOpenLogin }) {
  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="brand">RoomFinder</Link>
        <nav className="nav-links">
          <Link to="/how-it-works">How it works</Link>
          <Link to="/features">Features</Link>
          <Link to="/listings">Listings</Link>
          <button className="btn btn-primary" onClick={onOpenLogin}>Login</button>
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  )
}

function SearchForm() {
  const [location, setLocation] = useState('')
  const [maxBudget, setMaxBudget] = useState('')
  const [roomType, setRoomType] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    // In a real app we would route to a results page with these params
    alert(`Searching rooms in ${location || 'anywhere'} up to ${maxBudget || 'any'} for ${roomType || 'any type'}`)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            placeholder="City, area, or landmark"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="budget">Max budget</label>
          <input
            id="budget"
            type="number"
            min="0"
            placeholder="e.g. 15000"
            value={maxBudget}
            onChange={(e) => setMaxBudget(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="type">Room type</label>
          <select
            id="type"
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
          >
            <option value="">Any</option>
            <option value="private">Private</option>
            <option value="shared">Shared</option>
            <option value="studio">Studio</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Search</button>
        </div>
      </div>
    </form>
  )
}

function FeaturedListings({ listings, title = 'Featured rooms' }) {
  return (
    <section id="listings" className="section">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="grid">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ListingCard({ listing }) {
  const navigate = useNavigate()
  return (
    <article className="card listing-card" onClick={() => navigate(`/listings/${listing.id}`)} style={{ cursor: 'pointer' }}>
      <div className="listing-image" style={{ backgroundImage: `url(${listing.img})` }} />
      <div className="listing-body">
        <div className="badges">
          {listing.shared && <span className="badge primary">Shared</span>}
          {listing.nearMetro && <span className="badge">Near Metro</span>}
          {listing.studentsOnly && <span className="badge">Students</span>}
        </div>
        <h3 className="listing-title">{listing.title}</h3>
        <p className="listing-meta">{listing.location}</p>
        <div className="listing-footer">
          <span className="price">₹{listing.price.toLocaleString()}</span>
          <button className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); navigate(`/listings/${listing.id}`) }}>View details</button>
        </div>
        {listing.tags && (
          <div className="tags">
            {listing.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        )}
      </div>
    </article>
  )
}
function ListingsToolbar({ onFilterShared, onSort }) {
  return (
    <div className="card" style={{ padding: 12, marginBottom: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn" onClick={() => onFilterShared(true)}>Shared only</button>
          <button className="btn" onClick={() => onFilterShared(false)}>All rooms</button>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn" onClick={() => onSort('price-asc')}>Price ↑</button>
          <button className="btn" onClick={() => onSort('price-desc')}>Price ↓</button>
        </div>
      </div>
      <div className="chips">
        <button className="chip">Near Metro</button>
        <button className="chip">Wi‑Fi</button>
        <button className="chip">Meal plan</button>
        <button className="chip">Single</button>
        <button className="chip">Shared</button>
      </div>
    </div>
  )
}

function ListingsPage({ listings }) {
  const [filterShared, setFilterShared] = useState(false)
  const [sort, setSort] = useState('')
  let filtered = filterShared ? listings.filter(l => l.shared) : listings
  if (sort === 'price-asc') filtered = [...filtered].sort((a,b) => a.price - b.price)
  if (sort === 'price-desc') filtered = [...filtered].sort((a,b) => b.price - a.price)
  return (
    <section className="section" id="listings">
      <div className="container">
        <h2 className="section-title">All listings</h2>
        <ListingsToolbar onFilterShared={setFilterShared} onSort={setSort} />
        <div className="grid">
          {filtered.map(l => <ListingCard key={l.id} listing={l} />)}
        </div>
      </div>
    </section>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1 className="hero-title">Find your perfect room</h1>
        <p className="hero-subtitle">Search rentals by location, budget, and room type.</p>
        <SearchForm />
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { id: '1', title: 'Search', desc: 'Filter by location, budget, room type, and sharing options.' },
    { id: '2', title: 'Shortlist', desc: 'Save favorites and compare amenities, commute times, and ratings.' },
    { id: '3', title: 'Connect', desc: 'Message providers securely and schedule visits that fit your time.' },
    { id: '4', title: 'Verify', desc: 'Review verified profiles and documents for extra confidence.' },
    { id: '5', title: 'Move-in', desc: 'Complete the agreement and move into your study-ready space.' }
  ]

  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <h2 className="section-title">How it works</h2>
        <div className="steps">
          {steps.map((s, i) => (
            <div key={s.id} className="card step">
              <div className="step-index">{i + 1}</div>
              <div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    { id: 'f1', title: 'Verified providers', desc: 'Profiles and listings reviewed for safety and trust.' },
    { id: 'f2', title: 'Smart alerts', desc: 'Get notified instantly when matching rooms appear.' },
    { id: 'f3', title: 'Flexible filters', desc: 'Amenities, roommates, commute, and more to fine-tune results.' },
    { id: 'f4', title: 'Seamless listing', desc: 'Providers can publish rooms in minutes with rich details.' },
    { id: 'f5', title: 'Map view', desc: 'Visualize rooms on a map to understand neighborhood and commute.' },
    { id: 'f6', title: 'Saved searches', desc: 'Save filters and revisit them anytime with fresh results.' }
  ]

  return (
    <section id="features" className="section">
      <div className="container">
        <h2 className="section-title">Features</h2>
        <div className="grid">
          {features.map((f) => (
            <div key={f.id} className="card feature">
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AmenitiesSection() {
  const amenities = [
    { id: 'a1', title: 'High-speed Wi‑Fi', desc: 'Reliable internet for online classes and mock tests.' },
    { id: 'a2', title: 'Quiet study zones', desc: 'Noise-free environment ideal for exam prep.' },
    { id: 'a3', title: 'Public transport', desc: 'Easy access to metro and bus routes.' },
    { id: 'a4', title: 'Security', desc: 'CCTV and gated access for peace of mind.' }
  ]
  return (
    <section id="amenities" className="section section-band">
      <div className="container">
        <h2 className="section-title">Made for students and exam aspirants</h2>
        <div className="amenities">
          {amenities.map((a) => (
            <div className="card amenity" key={a.id}>
              <h4>{a.title}</h4>
              <p className="muted">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const items = [
    { id: 't1', quote: 'Found a quiet shared room near my coaching center within a day.', author: 'Aditi, NEET aspirant' },
    { id: 't2', quote: 'Budget-friendly and safe — perfect for students.', author: 'Rohit, B.Tech 2nd year' },
    { id: 't3', quote: 'Listing my room took minutes, got good tenants quickly.', author: 'Mrs. Sharma, Provider' }
  ]
  return (
    <section id="testimonials" className="section section-band">
      <div className="container">
        <h2 className="section-title">What users say</h2>
        <div className="testimonials">
          {items.map((t) => (
            <div className="card testimonial" key={t.id}>
              <p>“{t.quote}”</p>
              <p className="muted">— {t.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const qas = [
    { q: 'Are rooms available for sharing?', a: 'Yes, many listings offer shared occupancy to reduce costs.' },
    { q: 'Is there verification?', a: 'We review providers and encourage identity verification for safety.' },
    { q: 'Can I schedule visits?', a: 'Yes, contact providers from the listing page to coordinate visits.' }
  ]
  return (
    <section id="faq" className="section section-band">
      <div className="container">
        <h2 className="section-title">FAQs</h2>
        <div className="faq">
          {qas.map((qa, idx) => (
            <div className="card faq-item" key={idx}>
              <p className="faq-q">{qa.q}</p>
              <p className="muted">{qa.a}</p>
            </div>
          ))}
        </div>
        <div className="card cta" style={{ marginTop: 16 }}>
          <h3>Ready to find your study-friendly room?</h3>
          <p className="muted">Join thousands of students using RoomFinder.</p>
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary">Start searching</button>
          </div>
        </div>
      </div>
    </section>
  )
}

function LoginModal({ open, onClose, onLogin }) {
  const [role, setRole] = useState('seeker')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (!open) return null

  function submit(event) {
    event.preventDefault()
    onLogin({ role, email })
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal card">
        <div className="modal-header">
          <h3 className="modal-title">Sign in</h3>
          <button className="icon-btn" aria-label="Close" onClick={onClose}>✕</button>
        </div>
        <div className="role-toggle">
          <button
            className={`role-btn ${role === 'seeker' ? 'active' : ''}`}
            onClick={() => setRole('seeker')}
            type="button"
          >
            I need a room
          </button>
          <button
            className={`role-btn ${role === 'provider' ? 'active' : ''}`}
            onClick={() => setRole('provider')}
            type="button"
          >
            I have a room
          </button>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <label className="auth-label">Email</label>
          <input className="auth-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

          <label className="auth-label">Password</label>
          <input className="auth-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

          <button className="btn btn-primary auth-submit" type="submit">
            Continue as {role === 'seeker' ? 'Seeker' : 'Provider'}
          </button>
        </form>
      </div>
    </div>
  )
}

function ThemeSwitcher() {
  function setTheme(name) {
    document.documentElement.setAttribute('data-theme', name)
  }
  return (
    <div className="theme-switcher" title="Theme">
      <button aria-label="Blue theme" className="swatch blue" onClick={() => setTheme('blue')} />
      <button aria-label="Teal theme" className="swatch teal" onClick={() => setTheme('teal')} />
      <button aria-label="Rose theme" className="swatch rose" onClick={() => setTheme('rose')} />
      <button aria-label="Emerald theme" className="swatch emerald" onClick={() => setTheme('emerald')} />
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-content">
        <p>© {new Date().getFullYear()} RoomFinder. All rights reserved.</p>
        <a href="#top" className="back-to-top">Back to top ↑</a>
      </div>
    </footer>
  )
}

function App() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [authUser, setAuthUser] = useState(null)
  const [listings, setListings] = useState([
    {
      id: '1',
      title: 'Cozy Private Room in Downtown',
      price: 12000,
      location: 'Central City',
      img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop',
      shared: false,
      studentsOnly: true,
      nearMetro: true,
      tags: ['Wi‑Fi', 'Study desk', 'Laundry']
    },
    {
      id: '2',
      title: 'Bright Studio Near University',
      price: 18000,
      location: 'University District',
      img: 'https://images.unsplash.com/photo-1505691723518-36a5ac3b2b8f?q=80&w=1600&auto=format&fit=crop',
      shared: false,
      studentsOnly: true,
      nearMetro: false,
      tags: ['Attached bath', 'Kitchenette']
    },
    {
      id: '3',
      title: 'Affordable Shared Room',
      price: 8000,
      location: 'Suburban Area',
      img: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop',
      shared: true,
      studentsOnly: true,
      nearMetro: false,
      tags: ['2 roommates', 'Meal plan']
    },
    {
      id: '4',
      title: 'PG near Coaching Hub',
      price: 9500,
      location: 'Coaching Nagar',
      img: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop',
      shared: true,
      studentsOnly: true,
      nearMetro: true,
      tags: ['Meal plan', 'Wi‑Fi']
    },
    {
      id: '5',
      title: 'Compact Room with Study Desk',
      price: 7000,
      location: 'Old City',
      img: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1600&auto=format&fit=crop',
      shared: false,
      studentsOnly: true,
      nearMetro: false,
      tags: ['Study desk', 'Laundry nearby']
    },
    {
      id: '6',
      title: 'Twin Sharing near University Gate',
      price: 6500,
      location: 'Uni Gate',
      img: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop',
      shared: true,
      studentsOnly: true,
      nearMetro: false,
      tags: ['Twin bed', 'Library nearby']
    }
  ])

  function handleLogin(info) {
    setAuthUser(info)
    setLoginOpen(false)
    alert(`Signed in as ${info.role} (${info.email})`)
  }

  return (
    <div className="app" id="top">
      <Navbar onOpenLogin={() => setLoginOpen(true)} />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <HowItWorks />
            <FeaturesSection />
            <AmenitiesSection />
            <TestimonialsSection />
            <FAQSection />
            <RoleSwitchView authUser={authUser} listings={listings} setListings={setListings} />
            <FeaturedListings listings={listings} title="Explore rooms" />
          </>
        } />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/features" element={<FeaturesSection />} />
        <Route path="/listings" element={<ListingsPage listings={listings} />} />
        <Route path="/listings/:id" element={<ListingDetail listings={listings} />} />
        <Route path="/contact" element={<Footer />} />
      </Routes>
      <Footer />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} onLogin={handleLogin} />
    </div>
  )
}

function RoleSwitchView({ authUser, listings, setListings }) {
  if (!authUser) return null
  return (
    <section id="dashboard" className="section">
      <div className="container">
        {authUser.role === 'provider' ? (
          <ProviderDashboard listings={listings} setListings={setListings} />
        ) : (
          <SeekerDashboard listings={listings} />
        )}
      </div>
    </section>
  )
}

function ProviderDashboard({ listings, setListings }) {
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [location, setLocation] = useState('')
  const [img, setImg] = useState('')

  function addListing(event) {
    event.preventDefault()
    const newListing = {
      id: String(Date.now()),
      title: title || 'Untitled room',
      price: Number(price) || 0,
      location: location || 'Unknown',
      img: img || 'https://images.unsplash.com/photo-1505691723518-36a5ac3b2b8f?q=80&w=1600&auto=format&fit=crop',
      shared: true,
      studentsOnly: true,
      nearMetro: false,
      tags: ['Shared', 'Budget']
    }
    setListings([newListing, ...listings])
    setTitle('')
    setPrice('')
    setLocation('')
    setImg('')
  }

  return (
    <div className="dash">
      <h2 className="section-title">Provider dashboard</h2>
      <form className="card create-form" onSubmit={addListing}>
        <div className="form-grid">
          <div>
            <label className="auth-label">Title</label>
            <input className="auth-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Spacious room with balcony" />
          </div>
          <div>
            <label className="auth-label">Price (₹)</label>
            <input className="auth-input" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="15000" />
          </div>
          <div>
            <label className="auth-label">Location</label>
            <input className="auth-input" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Area, City" />
          </div>
          <div>
            <label className="auth-label">Image URL</label>
            <input className="auth-input" value={img} onChange={(e) => setImg(e.target.value)} placeholder="https://..." />
          </div>
        </div>
        <div className="form-actions-row">
          <button className="btn btn-primary" type="submit">Publish listing</button>
        </div>
      </form>
    </div>
  )
}

function SeekerDashboard({ listings }) {
  return (
    <div className="dash">
      <h2 className="section-title">Seeker dashboard</h2>
      <p className="muted">Browse recommended rooms based on your recent searches.</p>
      <FeaturedListings listings={listings} title="Recommended for you" />
    </div>
  )
}

function ListingDetail({ listings }) {
  const { id } = useParams()
  const listing = listings.find((l) => l.id === id)
  if (!listing) {
    return (
      <section className="section">
        <div className="container">
          <p className="muted">Listing not found.</p>
        </div>
      </section>
    )
  }
  return (
    <section className="section">
      <div className="container">
        <div className="card" style={{ overflow: 'hidden' }}>
          <div className="listing-image" style={{ height: 240, backgroundImage: `url(${listing.img})` }} />
          <div className="listing-body">
            <h2 className="listing-title" style={{ fontSize: 22 }}>{listing.title}</h2>
            <p className="listing-meta">{listing.location}</p>
            <div className="badges">
              {listing.shared && <span className="badge primary">Shared</span>}
              {listing.nearMetro && <span className="badge">Near Metro</span>}
              {listing.studentsOnly && <span className="badge">Students</span>}
            </div>
            <p className="muted">Spacious room with natural light, close to transit and amenities.</p>
            <div className="listing-footer" style={{ marginTop: 12 }}>
              <span className="price">₹{listing.price.toLocaleString()}</span>
              <button className="btn btn-primary">Contact provider</button>
            </div>
            {listing.tags && (
              <div className="tags">
                {listing.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default App
