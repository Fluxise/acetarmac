import { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Hammer, Sparkles, Car, ArrowDownToLine, Wrench, Users,
  Phone, Mail, MapPin, ArrowUpRight, Menu, X, CheckCircle2,
  ShieldCheck, Award, Clock, Upload, Star, ChevronRight,
  Trees, Leaf, Shovel,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    icon: Hammer,
    title: 'Tarmac Driveways',
    text: 'Long-lasting tarmac driveways laid to your exact specification. Residential and commercial properties across the West Midlands.',
  },
  {
    icon: Sparkles,
    title: 'Resin Driveways',
    text: 'Decorative resin-bound surfaces in a range of colours and aggregates — permeable, low-maintenance, and stunning.',
  },
  {
    icon: Car,
    title: 'Car Park Surfacing',
    text: 'New lays, repairs, and complete resurfacing for commercial car parks. Overnight working available to minimise disruption.',
  },
  {
    icon: ArrowDownToLine,
    title: 'Drop Kerb Installation',
    text: 'NRSWA-approved operatives handle all highway drainage, traffic management, and council liaison on your behalf.',
  },
  {
    icon: Wrench,
    title: 'Pothole & Road Repairs',
    text: '24-hour rapid-response pothole and road repairs. We carry traffic management and can work around live carriageways.',
  },
  {
    icon: Users,
    title: 'Playground Surfacing',
    text: 'Safe, impact-absorbing surfaces tested to BS EN 1177. Ideal for schools, parks, and community spaces.',
  },
]

const REVIEWS = [
  {
    name: 'David H.',
    rating: 5,
    text: 'Absolutely brilliant job on our driveway. The team were professional, tidy, and finished ahead of schedule. Will definitely use Ace Tarmac again.',
  },
  {
    name: 'Sarah M.',
    rating: 5,
    text: 'Had a resin driveway fitted — the finish is incredible. Great communication throughout and a very competitive price. Highly recommended.',
  },
  {
    name: 'James T.',
    rating: 5,
    text: 'Used them for pothole repairs on our private road. Fast turnaround, excellent quality, and the crew were really friendly. Couldn\'t ask for more.',
  },
]

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ end, suffix = '', duration = 2000 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1)
            const ease = 1 - Math.pow(1 - p, 3)
            setVal(Math.floor(ease * end))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [end, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  )
}

/* ----------------------------------------------------------------
   Feature Card 1 — Surface Material Selector
---------------------------------------------------------------- */
function SurfaceSelector() {
  const materials = [
    { id: 'tarmac', label: 'Tarmac', color: '#2A2A2A', light: '#4A4A4A', stat: '25+ yr life', badge: 'Most popular', desc: 'Durable, fast to lay, excellent for driveways & car parks' },
    { id: 'resin', label: 'Resin', color: '#3A7D44', light: '#5A9E65', stat: 'Permeable', badge: 'Premium look', desc: 'Decorative & SuDS-compliant — ideal for modern homes' },
    { id: 'surface', label: 'Surface Dress', color: '#8B6914', light: '#B8921A', stat: '+8yr life', badge: 'Cost-effective', desc: 'Refreshes existing roads & car parks at a fraction of the cost' },
    { id: 'playground', label: 'Playground', color: '#2A5C80', light: '#3A7DAA', stat: 'EN 1177', badge: 'Safety-rated', desc: 'Impact-absorbing & certified safe for schools & parks' },
  ]
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % materials.length), 2800)
    return () => clearInterval(t)
  }, [])

  const m = materials[active]

  return (
    <div className="h-44 w-full rounded-3xl overflow-hidden border border-divider relative flex flex-col">
      {/* Tab strip */}
      <div className="flex border-b border-divider bg-background relative">
        {materials.map((mat, i) => (
          <button
            key={mat.id}
            onClick={() => setActive(i)}
            className="flex-1 py-2 font-mono text-[9px] uppercase tracking-widest transition-colors relative z-10"
            style={{ color: active === i ? m.color : '#6A6A6A' }}
          >
            {mat.label}
          </button>
        ))}
        {/* Sliding underline */}
        <div
          className="absolute bottom-0 h-0.5 transition-all duration-400"
          style={{
            left: `${(active / materials.length) * 100}%`,
            width: `${100 / materials.length}%`,
            background: m.color,
            transition: 'left 0.35s cubic-bezier(0.4,0,0.2,1), background 0.3s',
          }}
        />
      </div>
      {/* Content */}
      <div className="flex-1 p-4 flex gap-3 items-start" key={active}>
        {/* Colour swatch */}
        <div
          className="h-16 w-16 rounded-2xl flex-shrink-0 flex items-end p-1.5 shadow-sm"
          style={{ background: `linear-gradient(135deg, ${m.color}, ${m.light})`, transition: 'background 0.4s' }}
        >
          <span className="font-mono text-[8px] text-white/70 uppercase tracking-widest leading-none">{m.stat}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 rounded-full text-white"
              style={{ background: m.color, transition: 'background 0.4s' }}
            >
              {m.badge}
            </span>
          </div>
          <p className="text-ink text-xs leading-relaxed mt-1">{m.desc}</p>
          <div className="flex items-center gap-1 mt-2.5">
            {materials.map((_, i) => (
              <span
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  width: active === i ? 16 : 5,
                  height: 5,
                  background: active === i ? m.color : '#E0E0E0',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 2 — Coverage Calculator
---------------------------------------------------------------- */
function CoverageCalc() {
  const [width, setWidth] = useState(4)
  const [length, setLength] = useState(8)
  const area = (width * length).toFixed(1)
  const low = Math.round(area * 38)
  const high = Math.round(area * 55)
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    setPulse(true)
    const t = setTimeout(() => setPulse(false), 400)
    return () => clearTimeout(t)
  }, [width, length])

  return (
    <div className="h-44 w-full rounded-3xl bg-white border border-divider overflow-hidden p-4 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">Area estimator</span>
        <span
          className="font-mono text-xs font-bold transition-all duration-200"
          style={{ color: pulse ? '#3A7D44' : '#1A1A1A', transform: pulse ? 'scale(1.08)' : 'scale(1)' }}
        >
          {area} m²
        </span>
      </div>
      <div className="space-y-3 flex-1">
        <div>
          <div className="flex justify-between mb-1">
            <label className="font-mono text-[9px] uppercase tracking-widest text-muted">Width</label>
            <span className="font-mono text-[9px] text-ink">{width}m</span>
          </div>
          <input
            type="range" min={1} max={12} step={0.5} value={width}
            onChange={e => setWidth(parseFloat(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ accentColor: '#3A7D44' }}
          />
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <label className="font-mono text-[9px] uppercase tracking-widest text-muted">Length</label>
            <span className="font-mono text-[9px] text-ink">{length}m</span>
          </div>
          <input
            type="range" min={2} max={30} step={0.5} value={length}
            onChange={e => setLength(parseFloat(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ accentColor: '#3A7D44' }}
          />
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between rounded-2xl bg-primary/8 px-3 py-2" style={{ background: 'rgba(58,125,68,0.08)' }}>
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">Est. tarmac cost</span>
        <span
          className="font-display font-bold text-sm text-primary transition-all duration-300"
          style={{ transform: pulse ? 'scale(1.05)' : 'scale(1)' }}
        >
          £{low.toLocaleString()} – £{high.toLocaleString()}
        </span>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 3 — Job Stage Tracker
---------------------------------------------------------------- */
function JobTracker() {
  const stages = [
    { label: 'Survey', time: 'Day 1', icon: '📋', detail: 'Free on-site assessment' },
    { label: 'Quote', time: 'Day 2', icon: '📄', detail: 'Written estimate sent' },
    { label: 'Prep', time: 'Day 3', icon: '🚛', detail: 'Excavation & edging' },
    { label: 'Lay', time: 'Day 4', icon: '🛠️', detail: 'Tarmac laid & compacted' },
    { label: 'Done', time: 'Day 5', icon: '✅', detail: 'Full clean-up, keys handed over' },
  ]
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % stages.length), 1800)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="h-44 w-full rounded-3xl bg-white border border-divider overflow-hidden p-4 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">Typical job timeline</span>
        <span className="font-mono text-[9px] text-primary font-bold">{stages[active].time}</span>
      </div>
      {/* Progress bar */}
      <div className="relative h-1.5 rounded-full bg-divider mb-4 overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full rounded-full bg-primary transition-all duration-700 ease-out"
          style={{ width: `${((active + 1) / stages.length) * 100}%` }}
        />
      </div>
      {/* Stage dots */}
      <div className="flex justify-between mb-4">
        {stages.map((s, i) => (
          <div key={s.label} className="flex flex-col items-center gap-1">
            <div
              className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] transition-all duration-400 ${
                i < active ? 'bg-primary scale-95' :
                i === active ? 'bg-primary scale-110 ring-2 ring-primary/30' :
                'bg-divider scale-90'
              }`}
            >
              {i < active ? (
                <svg viewBox="0 0 10 10" className="h-3 w-3" fill="none">
                  <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <span className={i === active ? 'text-white text-[8px]' : 'text-muted text-[8px]'}>
                  {i + 1}
                </span>
              )}
            </div>
            <span className={`font-mono text-[8px] uppercase tracking-widest transition-colors ${i === active ? 'text-primary font-bold' : i < active ? 'text-primary/60' : 'text-muted'}`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
      {/* Active stage detail */}
      <div
        key={active}
        className="mt-auto rounded-2xl px-3 py-2 flex items-center gap-2.5"
        style={{ background: 'rgba(58,125,68,0.08)', animation: 'leaf-fadein 0.3s ease-out' }}
      >
        <span className="text-base">{stages[active].icon}</span>
        <span className="font-body text-xs text-ink/70">{stages[active].detail}</span>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   [UNUSED — kept for signature animation keyframe reference only]
---------------------------------------------------------------- */
function LandscapeAnim() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(47)

  const statuses = [
    { text: 'Site tended · looking great', label: 'Tending', tone: 'emerald' },
    { text: 'Preparing surface · zone A', label: 'Laying', tone: 'accent' },
    { text: 'Crew on site · 8 min away', label: 'En route', tone: 'primary' },
    { text: 'Job complete · customer happy', label: 'Done', tone: 'emerald' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % statuses.length
        if (statuses[next].label === 'Done') setCount((c) => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  const leaves = [
    { left: '12%', delay: '0.0s', dur: '2.8s', size: 16 },
    { left: '24%', delay: '1.4s', dur: '3.1s', size: 13 },
    { left: '37%', delay: '0.7s', dur: '2.6s', size: 18 },
    { left: '51%', delay: '1.9s', dur: '2.9s', size: 14 },
    { left: '63%', delay: '0.4s', dur: '3.3s', size: 17 },
    { left: '76%', delay: '2.1s', dur: '2.7s', size: 13 },
    { left: '88%', delay: '0.9s', dur: '3.0s', size: 16 },
  ]

  const ripples = [
    { left: '22%', delay: '0.3s' },
    { left: '52%', delay: '1.1s' },
    { left: '80%', delay: '1.9s' },
  ]

  const status = statuses[statusIdx]
  const toneText =
    status.tone === 'emerald' ? 'text-emerald-700' :
    status.tone === 'accent' ? 'text-accent-dark' :
    'text-primary-dark'
  const toneDot =
    status.tone === 'emerald' ? 'bg-emerald-500' :
    status.tone === 'accent' ? 'bg-accent-dark' :
    'bg-primary'

  return (
    <div
      className="relative h-44 w-full rounded-3xl overflow-hidden border border-primary/20"
      style={{ background: 'linear-gradient(180deg, #EAF5E1 0%, #C5E4B5 70%, #98C77E 100%)' }}
    >
      <div className="absolute -top-6 -left-4 h-16 w-28 rounded-full bg-white/40 blur-2xl" />
      <div className="absolute top-1 right-8 h-12 w-20 rounded-full bg-white/30 blur-xl" />

      {/* Header */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <Trees className="h-3.5 w-3.5 text-primary-dark" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-dark">
            Live projects
          </span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-ink tabular-nums">
            {String(count).padStart(2, '0')}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
            this yr
          </span>
        </div>
      </div>

      {/* Tree branch source */}
      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <rect x="0" y="7" width="400" height="5" rx="2.5" fill="#3A7D44" fillOpacity="0.35" />
        <rect x="0" y="7.5" width="400" height="1.5" fill="#2A5C32" fillOpacity="0.5" />
        <rect x="0" y="5" width="6" height="9" rx="2" fill="#2A5C32" fillOpacity="0.5" />
        <rect x="394" y="5" width="6" height="9" rx="2" fill="#2A5C32" fillOpacity="0.5" />
        {[60, 152, 248, 340].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="5" rx="5" ry="3.5" fill="#5A9E65" fillOpacity="0.7" />
            <ellipse cx={x + 8} cy="3" rx="3.5" ry="2.5" fill="#3A7D44" fillOpacity="0.6" />
            <ellipse cx={x - 7} cy="4" rx="3" ry="2" fill="#5A9E65" fillOpacity="0.5" />
          </g>
        ))}
      </svg>

      {/* Falling leaves */}
      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {leaves.map((l, i) => (
          <svg
            key={i}
            className="absolute top-0"
            style={{
              left: l.left,
              width: `${l.size}px`,
              height: `${Math.round(l.size * 1.4)}px`,
              animation: `leaf-fall ${l.dur} ease-in ${l.delay} infinite`,
              filter: 'drop-shadow(0 1px 2px rgba(42,92,50,0.25))',
              transform: 'translateX(-50%)',
            }}
            viewBox="0 0 24 34"
          >
            <defs>
              <linearGradient id={`leaf-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5A9E65" />
                <stop offset="50%" stopColor="#3A7D44" />
                <stop offset="100%" stopColor="#2A5C32" />
              </linearGradient>
            </defs>
            {/* Leaf shape */}
            <ellipse cx="12" cy="16" rx="8" ry="12" fill={`url(#leaf-${i})`} />
            {/* Central vein */}
            <line x1="12" y1="4" x2="12" y2="28" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
            {/* Side veins */}
            <line x1="12" y1="10" x2="7" y2="15" stroke="rgba(255,255,255,0.25)" strokeWidth="0.5" />
            <line x1="12" y1="10" x2="17" y2="15" stroke="rgba(255,255,255,0.25)" strokeWidth="0.5" />
            <line x1="12" y1="16" x2="6" y2="20" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
            <line x1="12" y1="16" x2="18" y2="20" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          </svg>
        ))}
      </div>

      {/* Grass surface */}
      <svg className="absolute bottom-9 left-3 right-3 h-4" viewBox="0 0 200 16" preserveAspectRatio="none">
        {Array.from({ length: 30 }).map((_, i) => (
          <path
            key={i}
            d={`M ${i * 7},12 Q ${i * 7 + 2},6 ${i * 7 + 3.5},4 Q ${i * 7 + 5},6 ${i * 7 + 7},12`}
            fill="none"
            stroke="#2A5C32"
            strokeOpacity={0.3 + Math.random() * 0.2}
            strokeWidth="0.8"
          />
        ))}
        <line x1="0" y1="12" x2="200" y2="12" stroke="#2A5C32" strokeOpacity="0.3" strokeWidth="0.8" />
      </svg>

      {/* Soil ripples */}
      <div className="absolute bottom-[34px] left-3 right-3 h-2">
        {ripples.map((r, i) => (
          <span
            key={i}
            className="absolute top-0 -translate-x-1/2 rounded-full border border-primary-dark/40"
            style={{
              left: r.left,
              width: '4px',
              height: '4px',
              animation: `leaf-ripple 2.4s ease-out ${r.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Status bar */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone === 'accent' && (
              <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />
            )}
          </span>
          <span
            key={status.text}
            className={`font-mono text-[10px] truncate ${toneText}`}
            style={{ animation: 'leaf-fadein 0.35s ease-out' }}
          >
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>
          {status.label}
        </span>
      </div>
    </div>
  )
}

/* [removed — replaced by SurfaceSelector, CoverageCalc, JobTracker above] */
function ProjectShuffler() {
  const items = [
    { tag: 'Driveway', label: 'Tarmac & block-edged driveway, Stourbridge', stat: '2 days' },
    { tag: 'Car Park', label: 'Commercial resurfacing, Brierlyhill retail park', stat: 'Overnight' },
    { tag: 'Resin', label: 'Resin-bound driveway, Halesowen', stat: '1 day' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-44 w-full">
      {stack.map((item, i) => {
        const offset = i
        const total = stack.length
        return (
          <div
            key={item.tag}
            style={{
              transform: `translate(${offset * 14}px, ${offset * 14}px) scale(${1 - offset * 0.05})`,
              zIndex: total - offset,
              opacity: 1 - offset * 0.25,
              transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1), opacity 0.6s ease',
            }}
            className="absolute inset-0 bg-white border border-divider rounded-3xl p-5 shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-1 rounded-full">
                {item.tag}
              </span>
              <span className="font-mono text-xs text-muted">{item.stat}</span>
            </div>
            <div className="mt-4 font-display text-base font-semibold text-ink leading-snug">
              {item.label}
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              {Array.from({ length: 24 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-1 w-1 rounded-full"
                  style={{ background: idx < 24 - offset * 6 ? '#3A7D44' : '#E0E0E0' }}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ----------------------------------------------------------------
   Booking Scheduler (Feature card 3)
---------------------------------------------------------------- */
function BookingScheduler() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const slots = ['AM', 'AM', 'PM', 'AM', 'PM']
  const [step, setStep] = useState(0)
  const [booked, setBooked] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    if (confirmed) {
      const t = setTimeout(() => { setConfirmed(false); setBooked(null); setStep(0) }, 2500)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      const next = (step + 1) % (days.length * 2 + 1)
      if (next === days.length * 2) {
        setConfirmed(true)
      } else {
        const dayIdx = Math.floor(next / 2)
        setBooked(next % 2 === 1 ? dayIdx : null)
        setStep(next)
      }
    }, 900)
    return () => clearTimeout(t)
  }, [step, confirmed])

  const cursorDay = Math.floor(step / 2)

  return (
    <div className="relative h-44 w-full rounded-3xl bg-white border border-divider overflow-hidden p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark">Free Survey Booking</span>
        <span className="font-mono text-[10px] text-muted">June 2025</span>
      </div>
      {confirmed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95">
          <CheckCircle2 className="h-8 w-8 text-primary mb-2" />
          <p className="font-display font-semibold text-ink text-sm">Survey booked!</p>
          <p className="font-mono text-[10px] text-muted mt-1">We'll confirm by phone shortly</p>
        </div>
      ) : (
        <div className="grid grid-cols-5 gap-1.5 mt-1">
          {days.map((day, i) => (
            <div
              key={day}
              className={`relative rounded-xl p-2 text-center transition-all duration-300 ${
                booked === i
                  ? 'bg-primary text-white scale-105 shadow-md shadow-primary/30'
                  : cursorDay === i
                  ? 'bg-primary/10 border border-primary/40'
                  : 'bg-background'
              }`}
            >
              <p className={`font-mono text-[9px] uppercase tracking-widest ${booked === i ? 'text-white/70' : 'text-muted'}`}>{day}</p>
              <p className={`font-display font-bold text-sm mt-0.5 ${booked === i ? 'text-white' : 'text-ink'}`}>{slots[i]}</p>
              {cursorDay === i && booked !== i && (
                <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary animate-ping" />
              )}
            </div>
          ))}
        </div>
      )}
      {!confirmed && (
        <p className="mt-3 font-mono text-[9px] text-muted text-center">Free no-obligation survey · 07592 510926</p>
      )}
    </div>
  )
}

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Our Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl rounded-full px-4 sm:px-6 py-2.5 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-black/10' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/40">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className={`font-display font-bold text-base transition-colors ${scrolled ? 'text-ink' : 'text-white'}`}>
              Ace Tarmac
            </span>
          </a>
          <div className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`font-body text-sm font-medium transition-colors hover:text-primary ${scrolled ? 'text-ink/70' : 'text-white/80'}`}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md shadow-primary/30"
            >
              Free Quote <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              className={`lg:hidden p-2 rounded-full transition-colors ${scrolled ? 'text-ink hover:bg-primary/10' : 'text-white hover:bg-white/10'}`}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-[100] bg-deep/90 backdrop-blur-2xl flex flex-col">
          <div className="flex items-center justify-between px-6 py-5">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-white">Ace Tarmac</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white p-2">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex flex-col gap-2 px-6 py-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl font-bold text-white/80 hover:text-primary py-2 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full w-fit"
            >
              Get a Free Quote <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-meta', { y: 24, opacity: 0, duration: 0.8, delay: 0.75, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.hero-cta', { y: 24, opacity: 0, duration: 0.8, delay: 0.9, stagger: 0.12, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  const particles = [
    { size: 8, top: '18%', right: '12%', delay: '0s', opacity: 0.6 },
    { size: 12, top: '28%', right: '20%', delay: '1.5s', opacity: 0.4 },
    { size: 6, top: '12%', right: '28%', delay: '0.8s', opacity: 0.5 },
    { size: 10, top: '36%', right: '8%', delay: '2.2s', opacity: 0.35 },
  ]

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=80"
        alt="Freshly laid tarmac driveway"
        className="absolute inset-0 h-full w-full object-cover brightness-[0.45]"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/85 via-deep/50 to-deep/75" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-deep to-transparent" />

      {/* Top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Floating leaf particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-primary"
          style={{
            width: p.size,
            height: p.size,
            top: p.top,
            right: p.right,
            opacity: p.opacity,
            animationDelay: p.delay,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-24 min-h-[100dvh] flex flex-col justify-end">
        <p className="hero-meta font-mono text-xs uppercase tracking-[0.25em] text-white/60 mb-6">
          Brierlyhill · West Midlands · 07592 510926
        </p>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold text-white tracking-tighter leading-[0.95] max-w-5xl">
          <span className="hero-line-1 block">Driveways &amp; landscapes</span>
          <span className="hero-line-2 block font-serif italic font-medium text-accent">
            built to last.
          </span>
        </h1>
        <p className="hero-meta mt-8 max-w-xl text-white/65 text-base sm:text-lg leading-relaxed">
          Tarmac driveways, resin surfaces, car parks, drop kerbs, and playground surfacing across the West Midlands. Call today for a free, no-obligation survey.
        </p>
        <div className="hero-cta mt-10 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-full font-semibold shadow-xl shadow-primary/30 text-sm sm:text-base"
          >
            Get a Free Quote <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="tel:07592510926"
            className="magnetic-btn inline-flex items-center gap-2 glass-dark text-white px-6 py-3.5 rounded-full font-semibold border border-white/15 text-sm sm:text-base"
          >
            <Phone className="h-4 w-4" /> 07592 510926
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="h-8 w-px bg-gradient-to-b from-transparent to-white animate-pulse-slow" />
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white">Scroll</span>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Features — 3 interactive cards
---------------------------------------------------------------- */
function Features() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-28 sm:py-32 bg-background grid-bg">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">What we bring</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight max-w-2xl leading-[1.1]">
            Local knowledge. <span className="font-serif italic font-medium text-primary">Professional finish.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8 shadow-sm">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">Surface types</p>
            <h3 className="font-display text-xl font-bold text-ink mb-6">Pick your surface</h3>
            <SurfaceSelector />
            <p className="mt-6 text-muted text-sm leading-relaxed">
              From classic tarmac to decorative resin, we supply and lay every major surface type across the West Midlands.
            </p>
            <ul className="mt-4 space-y-1.5">
              {['Tarmac, resin & block paving', 'Permeable SuDS-compliant options', 'Colour & aggregate choices'].map(b => (
                <li key={b} className="flex items-center gap-2 text-sm text-ink/70">
                  <ChevronRight className="h-3.5 w-3.5 text-primary flex-shrink-0" />{b}
                </li>
              ))}
            </ul>
          </div>

          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8 shadow-sm">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">Instant estimate</p>
            <h3 className="font-display text-xl font-bold text-ink mb-6">Coverage calculator</h3>
            <CoverageCalc />
            <p className="mt-6 text-muted text-sm leading-relaxed">
              Drag the sliders to size your driveway and see a rough cost range instantly — then call us for an accurate free quote.
            </p>
            <ul className="mt-4 space-y-1.5">
              {['Live area calculation', 'Indicative price range', 'Free written quote to follow'].map(b => (
                <li key={b} className="flex items-center gap-2 text-sm text-ink/70">
                  <ChevronRight className="h-3.5 w-3.5 text-primary flex-shrink-0" />{b}
                </li>
              ))}
            </ul>
          </div>

          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8 shadow-sm">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">Our process</p>
            <h3 className="font-display text-xl font-bold text-ink mb-6">Job stage tracker</h3>
            <JobTracker />
            <p className="mt-6 text-muted text-sm leading-relaxed">
              Most driveways are surveyed, quoted, and laid within a week — with full clean-up on the day we finish.
            </p>
            <ul className="mt-4 space-y-1.5">
              {['Free survey Day 1', 'Quote within 24 hours', 'Typical lay 1–2 days'].map(b => (
                <li key={b} className="flex items-center gap-2 text-sm text-ink/70">
                  <ChevronRight className="h-3.5 w-3.5 text-primary flex-shrink-0" />{b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Pillars — stats
---------------------------------------------------------------- */
function Pillars() {
  const ref = useRef(null)

  const stats = [
    { eyebrow: 'Completed projects', end: 500, suffix: '+', desc: 'Driveways, car parks, roads, and playgrounds across the West Midlands and beyond.' },
    { eyebrow: 'Emergency response', end: 24, suffix: 'hr', desc: 'Fast-turnaround pothole and road repairs. We carry our own traffic management equipment.' },
    { eyebrow: 'Services offered', end: 12, suffix: '', desc: 'From tarmac driveways to line marking — one contractor for every surface requirement.' },
  ]

  return (
    <section ref={ref} className="py-28 sm:py-32 bg-surface relative overflow-hidden">
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">By the numbers</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight">
            A track record you can trust
          </h2>
        </div>
        <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-divider">
          {stats.map((s) => (
            <div key={s.eyebrow} className="px-8 py-10 lg:py-0 relative">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-4">{s.eyebrow}</p>
              <div className="font-display text-6xl sm:text-7xl font-bold text-ink tracking-tighter">
                <CountUp end={s.end} suffix={s.suffix} duration={2200} />
              </div>
              <p className="mt-4 text-muted leading-relaxed text-sm">{s.desc}</p>
              <div
                className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-primary to-primary-light rounded-full"
                style={{ animation: 'pillar-sweep 1.2s ease-out forwards', animationDelay: '0.4s', opacity: 0.4, transform: 'scaleX(0)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — sticky stack
---------------------------------------------------------------- */
function Protocol() {
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.slice(0, -1).forEach((card) => {
        if (!card) return
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top top+=100',
            end: 'top top+=400',
            scrub: 1,
          },
          scale: 0.93,
          filter: 'blur(5px) saturate(0.7)',
          opacity: 0.5,
        })
      })
    })
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      num: '01',
      eyebrow: 'Free site survey',
      title: 'We come to you, at no cost.',
      body: 'One of our experienced team visits your property, measures up, and talks through exactly what you need. No call centres — just straightforward advice from someone who knows their craft.',
      bullets: ['Same-week availability', 'Honest assessment, no upselling', 'Written quote within 24 hours'],
      img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    },
    {
      num: '02',
      eyebrow: 'Your clear quote',
      title: 'Transparent pricing. No surprises.',
      body: "You'll receive a detailed written quote breaking down materials, labour, and timescales. We don't do hidden costs or last-minute add-ons — what we quote is what you pay.",
      bullets: ['Itemised breakdown', 'Fixed-price guarantee', 'Flexible start dates'],
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    },
    {
      num: '03',
      eyebrow: 'Expert installation',
      title: 'Precision work. Minimal disruption.',
      body: "Our in-house crews arrive on time, work cleanly, and leave your property better than they found it. From drainage prep to final seal, every stage is handled by our own qualified operatives.",
      bullets: ['All machinery & materials in-house', 'NRSWA-compliant where required', 'Full clean-up on completion'],
      img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
    },
  ]

  return (
    <section id="process" className="py-28 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">How it works</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight max-w-2xl leading-[1.1]">
            Simple process. <span className="font-serif italic font-medium text-primary">Brilliant results.</span>
          </h2>
        </div>
        <div className="space-y-8">
          {steps.map((s, i) => (
            <div
              key={s.num}
              ref={(el) => { cardsRef.current[i] = el }}
              className="sticky top-24 rounded-3xl bg-surface border border-divider overflow-hidden shadow-md"
            >
              <div className="grid lg:grid-cols-5 gap-0">
                <div className="lg:col-span-3 p-8 sm:p-12">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-mono text-5xl font-bold text-primary/20 leading-none">{s.num}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{s.eyebrow}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight mb-4">{s.title}</h3>
                  <p className="text-muted leading-relaxed mb-6">{s.body}</p>
                  <ul className="space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-sm text-ink/70">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-2 relative min-h-[220px] lg:min-h-0">
                  <img
                    src={s.img}
                    alt={s.eyebrow}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/30 to-transparent lg:block hidden" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services Grid
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={ref} className="bg-deep text-white py-28 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">What we do</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight max-w-xl leading-[1.1]">
            Every surface. <span className="font-serif italic font-medium text-accent">Every scale.</span>
          </h2>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:text-primary-light transition-colors"
          >
            Get a quote <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-3xl overflow-hidden border border-white/10">
          {SERVICES.map((svc) => {
            const Icon = svc.icon
            return (
              <div
                key={svc.title}
                className="svc-tile bg-deep p-8 sm:p-10 group hover:bg-white/[0.03] transition-colors duration-300"
              >
                <div className="h-12 w-12 rounded-2xl bg-primary/15 flex items-center justify-center mb-6 group-hover:bg-primary/25 transition-colors duration-300">
                  <Icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">{svc.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{svc.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Reviews
---------------------------------------------------------------- */
function Reviews() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.review-card', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={ref} className="py-28 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">Google Reviews</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight">
            What our customers say
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
            ))}
            <span className="font-mono text-sm text-muted ml-2">5.0 on Google</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="review-card bg-surface rounded-3xl border border-divider p-7 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-ink/80 text-sm leading-relaxed mb-5">"{r.text}"</p>
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-full bg-primary/15 flex items-center justify-center font-display font-bold text-primary text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <p className="font-display font-semibold text-ink text-sm">{r.name}</p>
                  <p className="font-mono text-[10px] text-muted uppercase tracking-widest">Google Review</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Trust Signals
---------------------------------------------------------------- */
function TrustSignals() {
  const ref = useRef(null)

  const badges = [
    {
      icon: ShieldCheck,
      title: 'NRSWA Approved',
      text: 'All highway works, drop kerbs, and road repairs are carried out by fully licensed NRSWA-approved operatives.',
    },
    {
      icon: Award,
      title: 'BS EN 1177 Compliant',
      text: 'Our playground surfacing is tested and certified to UK safety standards — suitable for schools and public spaces.',
    },
    {
      icon: Clock,
      title: '24-Hour Response',
      text: 'Emergency pothole and road repairs carried out within 24 hours. We carry our own traffic management equipment.',
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trust-badge', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 24, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-28 sm:py-32 bg-surface">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">Why choose us</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight">
            Credentials that matter
          </h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {badges.map((b) => {
            const Icon = b.icon
            return (
              <div
                key={b.title}
                className="trust-badge bg-background rounded-2xl border border-divider p-7 shadow-sm hover:-translate-y-1 transition-transform duration-300 lift-on-hover"
              >
                <div className="h-11 w-11 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink mb-2">{b.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{b.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact Form
---------------------------------------------------------------- */
function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [files, setFiles] = useState([])
  const [dragging, setDragging] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setDragging(false)
    const list = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/')).slice(0, 5 - files.length)
    setFiles((prev) => [...prev, ...list])
  }, [files])

  const removeFile = (i) => setFiles((prev) => prev.filter((_, idx) => idx !== i))

  return (
    <section id="contact" className="py-28 sm:py-32 bg-deep text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">Get in touch</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] mb-6">
              Ready for a <span className="font-serif italic font-medium text-accent">better driveway?</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-10">
              Fill in the form and we'll be in touch within one working day. Prefer to speak to someone? Give us a call.
            </p>
            <div className="space-y-4">
              {[
                { icon: Phone, label: 'Call us', value: '07592 510926', href: 'tel:07592510926' },
                { icon: MapPin, label: 'Find us', value: 'Brierlyhill, West Midlands', href: null },
                { icon: Clock, label: 'Hours', value: 'Mon–Fri 7am–6pm · Sat 8am–4pm', href: null },
              ].map((c) => {
                const Icon = c.icon
                return (
                  <div key={c.label} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="h-9 w-9 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-0.5">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="font-display font-semibold text-white hover:text-primary transition-colors">{c.value}</a>
                      ) : (
                        <p className="font-display font-semibold text-white/80">{c.value}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="mt-8 text-white/30 text-xs leading-relaxed">
              Your details are used only to respond to your enquiry. We never share data with third parties.
            </p>
          </div>

          {/* Right */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/40">
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink mb-2">Message received!</h3>
                  <p className="text-muted max-w-sm">We'll be in touch within one working day. If it's urgent, call us on 07592 510926.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Full Name</label>
                      <input required className="w-full rounded-xl border border-divider bg-background px-4 py-3 text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Email</label>
                      <input required type="email" className="w-full rounded-xl border border-divider bg-background px-4 py-3 text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" placeholder="you@email.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Phone</label>
                      <input type="tel" className="w-full rounded-xl border border-divider bg-background px-4 py-3 text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" placeholder="07700 000000" />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Postcode</label>
                      <input className="w-full rounded-xl border border-divider bg-background px-4 py-3 text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" placeholder="DY5 3YY" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">What do you need?</label>
                    <textarea required rows={4} className="w-full rounded-xl border border-divider bg-background px-4 py-3 text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none" placeholder="Describe the job — type of surface, rough size, any access issues…" />
                  </div>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-200 ${dragging ? 'border-primary bg-primary/5' : 'border-divider bg-background'}`}
                  >
                    <Upload className="h-6 w-6 text-muted mx-auto mb-2" />
                    <p className="text-sm text-muted">Drop photos here or <label className="text-primary font-medium cursor-pointer hover:underline">browse <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => {
                      const list = [...e.target.files].slice(0, 5 - files.length)
                      setFiles((prev) => [...prev, ...list])
                    }} /></label></p>
                    <p className="text-[11px] text-muted/60 mt-1">Up to 5 images — helps us give an accurate quote</p>
                  </div>
                  {files.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {files.map((f, i) => (
                        <div key={i} className="flex items-center gap-1.5 bg-primary/10 text-primary text-xs px-3 py-1.5 rounded-full">
                          <span className="truncate max-w-[120px]">{f.name}</span>
                          <button type="button" onClick={() => removeFile(i)} className="text-primary/60 hover:text-primary">
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="magnetic-btn w-full bg-primary text-white font-semibold py-3.5 rounded-full shadow-lg shadow-primary/30 hover:bg-primary-dark transition-colors disabled:opacity-70 text-sm"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="bg-deep text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white">Ace Tarmac &amp; Landscapes</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Expert tarmac driveways, resin surfaces, and landscaping across Brierlyhill and the West Midlands.
            </p>
            <div className="flex items-center gap-2">
              <span className="relative h-2 w-2 rounded-full bg-emerald-400">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">Accepting new jobs</span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-4">Services</p>
            <ul className="space-y-2.5">
              {['Tarmac Driveways', 'Resin Driveways', 'Car Parks', 'Drop Kerbs', 'Pothole Repairs', 'Playground Surfacing'].map(s => (
                <li key={s}>
                  <a href="#services" className="text-sm text-white/60 hover:text-primary transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-4">Company</p>
            <ul className="space-y-2.5">
              {[['#home', 'Home'], ['#work', 'Our Work'], ['#process', 'Our Process'], ['#contact', 'Contact']].map(([href, label]) => (
                <li key={label}>
                  <a href={href} className="text-sm text-white/60 hover:text-primary transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-4">Contact</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <a href="tel:07592510926" className="text-sm text-white/70 hover:text-primary transition-colors">07592 510926</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/70">6 Millbrook Way, Brierlyhill, DY5 3YY</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/70">Mon–Fri 7am–6pm<br />Sat 8am–4pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
            © 2025 Ace Tarmac &amp; Landscapes. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="font-mono text-[10px] uppercase tracking-widest text-white/30 hover:text-white/60 transition-colors">Privacy</Link>
            <Link to="/terms" className="font-mono text-[10px] uppercase tracking-widest text-white/30 hover:text-white/60 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App root
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(id)
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <Reviews />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
