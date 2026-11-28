import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  List,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n.ts'

/* ------------------------------------------------------------------ */
/* Data — original demo looks invented for this rebuild                */
/* ------------------------------------------------------------------ */

type Silhouette = 'suit' | 'skirt' | 'dress' | 'denim'

type LookDef = {
  key: string
  num: string
  top: string
  bottom: string
  accent: string
  bg: string
  silhouette: Silhouette
  pieces: number[]
}

const LOOKS: LookDef[] = [
  { key: 'look1', num: '01', top: '#c9b18c', bottom: '#b39a72', accent: '#8a6f4d', bg: '#f3ead9', silhouette: 'suit', pieces: [280, 210, 140] }, // 630
  { key: 'look2', num: '02', top: '#a8c8d8', bottom: '#8fb4c8', accent: '#5f8296', bg: '#e9f2f6', silhouette: 'skirt', pieces: [250, 200, 140] }, // 590
  { key: 'look3', num: '03', top: '#e9c96a', bottom: '#dfc06a', accent: '#b3923f', bg: '#fbf3d9', silhouette: 'suit', pieces: [220, 210, 150] }, // 580
  { key: 'look4', num: '04', top: '#2b3242', bottom: '#232936', accent: '#c9a44a', bg: '#e8eaf0', silhouette: 'suit', pieces: [310, 230, 150] }, // 690
  { key: 'look5', num: '05', top: '#c06b4a', bottom: '#a85a3e', accent: '#7d3f2a', bg: '#f6ddd2', silhouette: 'suit', pieces: [260, 210, 140] }, // 610
  { key: 'look6', num: '06', top: '#7d9cc4', bottom: '#5b7ba6', accent: '#f3ead9', bg: '#e3ebf3', silhouette: 'denim', pieces: [230, 190, 120] }, // 540
  { key: 'look7', num: '07', top: '#e8a7b8', bottom: '#d98aa0', accent: '#7a9b6d', bg: '#fbeef1', silhouette: 'dress', pieces: [290, 190, 140] }, // 620
  { key: 'look8', num: '08', top: '#3d3a4e', bottom: '#2e2b3c', accent: '#c9a44a', bg: '#eceaf0', silhouette: 'dress', pieces: [320, 180, 160] }, // 660
]

const OFF_DUTY: LookDef[] = [
  { key: 'off1', num: 'A', top: '#7d9cc4', bottom: '#5b7ba6', accent: '#f7f1e6', bg: '#e3ebf3', silhouette: 'denim', pieces: [160, 70, 190] }, // 420
  { key: 'off2', num: 'B', top: '#d9c9a8', bottom: '#c4b28a', accent: '#8a7f6d', bg: '#f3ead9', silhouette: 'suit', pieces: [150, 130, 100] }, // 380
  { key: 'off3', num: 'C', top: '#c8a2c8', bottom: '#a87ba8', accent: '#f7f1e6', bg: '#f2eaf2', silhouette: 'suit', pieces: [170, 90, 90] }, // 350
]

const total = (l: LookDef) => l.pieces.reduce((a, b) => a + b, 0)
const money = (n: number) => `$${n}`

type BagItem = { kind: 'look' | 'off'; key: string; qty: number }

const BAG_KEY = 'solene-look-ring-bag'
const LOOK_KEY = 'solene-look-ring-look'

function loadBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(BAG_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as BagItem[]
    return Array.isArray(parsed) ? parsed.filter((i) => i && typeof i.key === 'string') : []
  } catch {
    return []
  }
}

function loadLook(): number {
  try {
    const n = Number(localStorage.getItem(LOOK_KEY))
    return Number.isInteger(n) && n >= 0 && n < LOOKS.length ? n : 0
  } catch {
    return 0
  }
}

/* ------------------------------------------------------------------ */
/* SVG model figure — drawn with code, no photos                       */
/* ------------------------------------------------------------------ */

function Figure({ look, large = false }: { look: LookDef; large?: boolean }) {
  const skin = '#e9c49c'
  const hair = '#3a2e26'
  const shoe = '#2b2620'
  const lower =
    look.silhouette === 'skirt' || look.silhouette === 'dress' ? (
      <path d="M44 96 L76 96 L86 172 L34 172 Z" fill={look.bottom} />
    ) : (
      <g fill={look.bottom}>
        <rect x="46" y="96" width="12" height="92" rx="4" />
        <rect x="62" y="96" width="12" height="92" rx="4" />
      </g>
    )
  const legs =
    look.silhouette === 'skirt' || look.silhouette === 'dress' ? (
      <g>
        <rect x="50" y="172" width="8" height="26" rx="3" fill={skin} />
        <rect x="62" y="172" width="8" height="26" rx="3" fill={skin} />
        <ellipse cx="54" cy="202" rx="7" ry="4" fill={look.accent} />
        <ellipse cx="66" cy="202" rx="7" ry="4" fill={look.accent} />
      </g>
    ) : (
      <g fill={shoe}>
        <ellipse cx="52" cy="192" rx="8" ry="4.5" />
        <ellipse cx="68" cy="192" rx="8" ry="4.5" />
      </g>
    )
  return (
    <svg
      viewBox="0 0 120 220"
      className={large ? 'h-56 w-auto sm:h-64' : 'h-36 w-auto sm:h-44'}
      role="img"
      aria-hidden="true"
    >
      <circle cx="60" cy="26" r="13" fill={skin} />
      <path d="M47 26 Q47 10 60 10 Q73 10 73 26 Q73 16 60 15 Q47 16 47 26 Z" fill={hair} />
      <path d="M47 24 Q44 40 48 48 Q46 30 49 22 Z" fill={hair} />
      <path d="M73 24 Q76 40 72 48 Q74 30 71 22 Z" fill={hair} />
      <rect x="55" y="38" width="10" height="10" fill={skin} />
      {/* bodice */}
      <path d="M42 54 Q60 44 78 54 L77 98 L43 98 Z" fill={look.top} />
      {/* arms */}
      <path d="M44 56 Q36 84 40 108" stroke={look.top} strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M76 56 Q84 84 80 108" stroke={look.top} strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* chest detail for denim / dress */}
      {look.silhouette === 'denim' && <path d="M52 58 L68 58 L60 84 Z" fill="#f7f1e6" />}
      {look.silhouette === 'dress' && (
        <g fill={look.accent}>
          <circle cx="54" cy="66" r="2.4" />
          <circle cx="66" cy="74" r="2.4" />
          <circle cx="58" cy="86" r="2.4" />
        </g>
      )}
      {lower}
      {legs}
      {/* belt / waist line */}
      <rect x="43" y="94" width="34" height="4" rx="2" fill={look.accent} opacity="0.55" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [rot, setRot] = useState(() => -loadLook() * 45)
  const [dragging, setDragging] = useState(false)
  const [bag, setBag] = useState<BagItem[]>(loadBag)
  const [bagOpen, setBagOpen] = useState(false)
  const [favs, setFavs] = useState<Set<string>>(new Set())
  const [toast, setToast] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [formError, setFormError] = useState('')
  const [orderNo, setOrderNo] = useState('')
  const [newsEmail, setNewsEmail] = useState('')
  const [newsMsg, setNewsMsg] = useState('')
  const [newsError, setNewsError] = useState('')

  const rotRef = useRef(rot)
  rotRef.current = rot
  const dragRef = useRef<{ x: number; rot: number; moved: boolean } | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const frontIndex = ((Math.round(-rot / 45) % LOOKS.length) + LOOKS.length) % LOOKS.length
  const front = LOOKS[frontIndex]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('solene-look-ring-lang', lang)
    } catch {
      // storage unavailable
    }
  }, [lang])

  useEffect(() => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bag))
    } catch {
      // storage unavailable
    }
  }, [bag])

  useEffect(() => {
    try {
      localStorage.setItem(LOOK_KEY, String(frontIndex))
    } catch {
      // storage unavailable
    }
  }, [frontIndex])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const showToast = (msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2400)
  }

  const selectLook = (i: number) => {
    const target = -i * 45
    const delta = ((((target - rotRef.current + 180) % 360) + 360) % 360) - 180
    setRot(rotRef.current + delta)
  }

  const addToBag = (kind: 'look' | 'off', key: string) => {
    setBag((prev) => {
      const found = prev.find((i) => i.kind === kind && i.key === key)
      if (found) return prev.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { kind, key, qty: 1 }]
    })
    showToast(t('hero.added'))
  }

  const findLook = (kind: 'look' | 'off', key: string) =>
    (kind === 'look' ? LOOKS : OFF_DUTY).find((l) => l.key === key)
  const bagCount = bag.reduce((a, i) => a + i.qty, 0)
  const subtotal = bag.reduce((a, i) => {
    const l = findLook(i.kind, i.key)
    return a + (l ? total(l) * i.qty : 0)
  }, 0)

  const setQty = (kind: 'look' | 'off', key: string, qty: number) => {
    setBag((prev) =>
      qty <= 0
        ? prev.filter((i) => !(i.kind === kind && i.key === key))
        : prev.map((i) => (i.kind === kind && i.key === key ? { ...i, qty } : i)),
    )
  }

  const placeOrder = () => {
    if (!name.trim()) {
      setFormError(t('bag.invalidName'))
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(t('bag.invalidEmail'))
      return
    }
    setFormError('')
    setOrderNo(`SL-${Math.floor(100000 + Math.random() * 900000)}`)
    setBag([])
    setName('')
    setEmail('')
  }

  const subscribe = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsEmail.trim())) {
      setNewsError(t('footer.invalid'))
      setNewsMsg('')
      return
    }
    setNewsError('')
    setNewsMsg(t('footer.success'))
    setNewsEmail('')
  }

  const toggleFav = (key: string) => {
    setFavs((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  /* Ring geometry: angle 0 = bottom centre (front) */
  const ringItem = (i: number) => {
    const angle = ((i * 45 + rot) * Math.PI) / 180
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    return {
      x: 50 + 37 * sin,
      y: 48 + 36 * cos,
      scale: 0.55 + 0.45 * ((cos + 1) / 2),
      opacity: 0.45 + 0.55 * ((cos + 1) / 2),
      z: Math.round(10 + 90 * ((cos + 1) / 2)),
      isFront: i === frontIndex,
    }
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = { x: e.clientX, rot: rotRef.current, moved: false }
    setDragging(true)
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 6) d.moved = true
    setRot(d.rot + dx * 0.35)
  }
  const onPointerUp = () => {
    dragRef.current = null
    setDragging(false)
    setRot(Math.round(rotRef.current / 45) * 45)
  }

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#ring" className="flex flex-col leading-none">
            <span className="font-display text-2xl font-semibold tracking-[0.18em]">{t('app.name')}</span>
            <span className="text-[11px] tracking-[0.22em] text-stone uppercase">{t('app.tagline')}</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#ring" className="hover:underline">{t('nav.lookRing')}</a>
            <a href="#off-duty" className="hover:underline">{t('nav.offDuty')}</a>
            <a href="#collection" className="hover:underline">{t('nav.collection')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <div className="flex overflow-hidden rounded-full border border-ink/20 text-xs font-medium">
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 ${lang === 'en' ? 'bg-ink text-cream' : 'bg-transparent'}`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ar')}
                className={`px-3 py-1.5 ${lang === 'ar' ? 'bg-ink text-cream' : 'bg-transparent'}`}
                aria-pressed={lang === 'ar'}
              >
                عربي
              </button>
            </div>
            <button
              onClick={() => setBagOpen(true)}
              className="relative flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-cream"
              aria-label={t('nav.bag')}
            >
              <ShoppingBag size={18} />
              <span className="hidden sm:inline">{t('nav.bag')}</span>
              {bagCount > 0 && (
                <span className="absolute -top-1.5 -end-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#c06b4a] text-[11px] font-bold text-white">
                  {bagCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-full border border-ink/20 p-2 md:hidden"
              aria-label={t('nav.menu')}
            >
              <List size={18} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-ink/10 px-4 py-2 text-sm md:hidden">
            <a href="#ring" onClick={() => setMenuOpen(false)} className="py-1.5">{t('nav.lookRing')}</a>
            <a href="#off-duty" onClick={() => setMenuOpen(false)} className="py-1.5">{t('nav.offDuty')}</a>
            <a href="#collection" onClick={() => setMenuOpen(false)} className="py-1.5">{t('nav.collection')}</a>
          </nav>
        )}
      </header>

      <main>
        {/* Hero + Ring */}
        <section id="ring" className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
          <p className="text-center text-xs tracking-[0.3em] text-stone uppercase">{t('hero.eyebrow')}</p>
          <h1 className="mt-3 text-center font-display text-5xl leading-none font-semibold sm:text-6xl">
            {t('hero.title1')}
            <br />
            <em className="font-medium">{t('hero.title2')}</em>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center text-stone">{t('hero.sub')}</p>

          {/* The ring */}
          <div className="relative mx-auto mt-2 max-w-3xl">
            <div
              className={`relative h-[540px] touch-none overflow-hidden select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              role="region"
              aria-label={t('nav.lookRing')}
            >
              {/* guide ellipse */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 h-[74%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-ink/15" />
              <div className="pointer-events-none absolute top-1/2 left-1/2 h-[52%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-ink/10" />
              {LOOKS.map((look, i) => {
                const p = ringItem(i)
                return (
                  <button
                    key={look.key}
                    onClick={() => {
                      if (dragRef.current?.moved) return
                      selectLook(i)
                    }}
                    className="absolute flex w-28 flex-col items-center sm:w-32"
                    style={{
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                      transform: `translate(-50%, -50%) scale(${p.scale})`,
                      opacity: p.opacity,
                      zIndex: p.z,
                      transition: dragging ? 'none' : 'left .6s cubic-bezier(.22,1,.36,1), top .6s cubic-bezier(.22,1,.36,1), transform .6s cubic-bezier(.22,1,.36,1), opacity .6s',
                    }}
                    aria-label={`${t(`sets.${look.key}.name`)} — ${t('looks.selectLook')}`}
                    aria-pressed={p.isFront}
                  >
                    <span
                      className={`flex items-end justify-center rounded-full p-1 ${p.isFront ? 'bg-white/70 ring-2 ring-ink/70 shadow-lg' : 'bg-white/40 ring-1 ring-ink/10'}`}
                      style={{ backgroundColor: p.isFront ? look.bg : undefined }}
                    >
                      <Figure look={look} />
                    </span>
                    <span className="mt-1 rounded-full bg-cream/90 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap">
                      {look.num} · {t(`sets.${look.key}.name`)}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* arrows + counter */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-1 sm:px-4">
              <button
                onClick={() => setRot((r) => r + 45)}
                className="pointer-events-auto rounded-full border border-ink/20 bg-cream p-3 shadow-sm hover:bg-white"
                aria-label={t('ui.prev')}
              >
                <ArrowLeft size={20} />
              </button>
              <button
                onClick={() => setRot((r) => r - 45)}
                className="pointer-events-auto rounded-full border border-ink/20 bg-cream p-3 shadow-sm hover:bg-white"
                aria-label={t('ui.next')}
              >
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="mt-1 flex items-center justify-center gap-3">
              <span className="font-display text-2xl font-semibold">
                {String(frontIndex + 1).padStart(2, '0')} / {String(LOOKS.length).padStart(2, '0')}
              </span>
              <span className="text-xs tracking-[0.2em] text-stone uppercase">{t('hero.counterLabel')}</span>
            </div>
            <p className="mt-1 text-center text-xs text-stone">{t('hero.dragHint')}</p>
            <div className="mt-3 flex justify-center gap-2">
              {LOOKS.map((look, i) => (
                <button
                  key={look.key}
                  onClick={() => selectLook(i)}
                  className={`h-2 rounded-full transition-all ${i === frontIndex ? 'w-6 bg-ink' : 'w-2 bg-ink/25'}`}
                  aria-label={`${t(`sets.${look.key}.name`)}`}
                />
              ))}
            </div>
          </div>

          {/* Featured look */}
          <div key={front.key} className="fade-up mx-auto mt-8 grid max-w-4xl gap-6 rounded-3xl border border-ink/10 bg-white/60 p-6 shadow-sm sm:grid-cols-[auto_1fr] sm:p-8">
            <div className="flex items-start justify-center gap-4">
              <div className="rounded-3xl p-4" style={{ backgroundColor: front.bg }}>
                <Figure look={front} large />
              </div>
              <button
                onClick={() => toggleFav(front.key)}
                className="rounded-full border border-ink/15 bg-cream p-2.5"
                aria-label={t('ui.favourite')}
                aria-pressed={favs.has(front.key)}
              >
                <Heart size={20} weight={favs.has(front.key) ? 'fill' : 'regular'} className={favs.has(front.key) ? 'text-[#c06b4a]' : ''} />
              </button>
            </div>
            <div>
              <p className="text-xs tracking-[0.3em] text-stone uppercase">
                {t('looks.setLabel')} · {front.num}
              </p>
              <h2 className="mt-1 font-display text-4xl font-semibold">{t(`sets.${front.key}.name`)}</h2>
              <p className="mt-2 text-stone">{t(`sets.${front.key}.desc`)}</p>
              <h3 className="mt-5 text-xs tracking-[0.25em] text-stone uppercase">{t('looks.pieces')}</h3>
              <ul className="mt-2 divide-y divide-ink/10">
                {front.pieces.map((price, idx) => (
                  <li key={idx} className="flex items-center justify-between py-2 text-sm">
                    <span>{t(`sets.${front.key}.piece${idx + 1}`)}</span>
                    <span className="font-medium">{money(price)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex items-center justify-between border-t border-ink/15 pt-3">
                <span className="text-sm font-medium">{t('looks.total')}</span>
                <span className="font-display text-2xl font-semibold">{money(total(front))}</span>
              </div>
              <button
                onClick={() => addToBag('look', front.key)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream hover:opacity-90 sm:w-auto"
              >
                <ShoppingBag size={18} />
                {t('hero.addLook')} — {money(total(front))}
              </button>
              {favs.has(front.key) && <p className="mt-2 text-xs text-[#c06b4a]">{t('ui.favourited')}</p>}
            </div>
          </div>
        </section>

        {/* Grid of all looks */}
        <section id="collection" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <h2 className="text-center font-display text-4xl font-semibold">{t('looks.gridTitle')}</h2>
          <p className="mt-2 text-center text-stone">{t('looks.gridSubtitle')}</p>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {LOOKS.map((look, i) => (
              <article
                key={look.key}
                className={`rounded-3xl border p-4 text-center transition-shadow hover:shadow-md ${i === frontIndex ? 'border-ink/60 bg-white/70' : 'border-ink/10 bg-white/40'}`}
              >
                <button onClick={() => selectLook(i)} className="w-full" aria-label={t('looks.selectLook')}>
                  <span className="mx-auto flex items-end justify-center rounded-2xl p-2" style={{ backgroundColor: look.bg }}>
                    <Figure look={look} />
                  </span>
                  <span className="mt-3 block text-xs tracking-[0.25em] text-stone uppercase">{look.num}</span>
                  <span className="mt-0.5 block font-display text-xl font-semibold">{t(`sets.${look.key}.name`)}</span>
                  <span className="mt-1 block text-sm text-stone">{money(total(look))}</span>
                </button>
                <button
                  onClick={() => addToBag('look', look.key)}
                  className="mt-3 w-full rounded-full border border-ink/25 px-4 py-2 text-xs font-medium hover:bg-ink hover:text-cream"
                >
                  {t('looks.addToBag')}
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Off duty */}
        <section id="off-duty" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <h2 className="text-center font-display text-4xl font-semibold">{t('offDuty.title')}</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-stone">{t('offDuty.subtitle')}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {OFF_DUTY.map((look) => (
              <article key={look.key} className="rounded-3xl border border-ink/10 bg-white/50 p-5">
                <div className="flex items-end justify-center rounded-2xl p-3" style={{ backgroundColor: look.bg }}>
                  <Figure look={look} />
                </div>
                <span className="mt-4 block text-xs tracking-[0.25em] text-stone uppercase">
                  {t('offDuty.title')} · {look.num}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold">{t(`sets.${look.key}.name`)}</h3>
                <p className="mt-1 text-sm text-stone">{t(`sets.${look.key}.desc`)}</p>
                <ul className="mt-3 divide-y divide-ink/10 text-sm">
                  {look.pieces.map((price, idx) => (
                    <li key={idx} className="flex items-center justify-between py-1.5">
                      <span>{t(`sets.${look.key}.piece${idx + 1}`)}</span>
                      <span className="font-medium">{money(price)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex items-center justify-between border-t border-ink/15 pt-3">
                  <span className="text-sm font-medium">{t('looks.total')}</span>
                  <span className="font-display text-xl font-semibold">{money(total(look))}</span>
                </div>
                <button
                  onClick={() => addToBag('off', look.key)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream hover:opacity-90"
                >
                  <ShoppingBag size={17} />
                  {t('offDuty.addToBag')}
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-ink/10 bg-sandbg/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-display text-3xl font-semibold">{t('app.name')}</p>
              <p className="mt-2 max-w-sm text-sm text-stone">{t('app.demo')}</p>
              <p className="mt-4 text-xs text-stone">{t('footer.demoNote')}</p>
              <p className="mt-1 text-xs text-stone">© 2027 {t('footer.rights')}</p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold">{t('footer.newsletter')}</h3>
              <p className="mt-1 text-sm text-stone">{t('footer.newsletterText')}</p>
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  subscribe()
                }}
              >
                <label htmlFor="news-email" className="sr-only">{t('bag.email')}</label>
                <input
                  id="news-email"
                  type="email"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder={t('footer.placeholder')}
                  className="w-full rounded-full border border-ink/20 bg-cream px-4 py-2.5 text-sm outline-none focus:border-ink"
                />
                <button type="submit" className="shrink-0 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream">
                  {t('footer.subscribe')}
                </button>
              </form>
              {newsError && <p className="mt-2 text-sm text-red-700">{newsError}</p>}
              {newsMsg && <p className="mt-2 flex items-center gap-1.5 text-sm text-green-800"><Check size={16} />{newsMsg}</p>}
            </div>
          </div>
        </div>
      </footer>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm text-cream shadow-lg">
          {toast}
        </div>
      )}

      {/* Bag drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50">
          <button
            className="absolute inset-0 bg-ink/40"
            onClick={() => setBagOpen(false)}
            aria-label={t('ui.close')}
          />
          <aside className="absolute top-0 bottom-0 end-0 flex w-full max-w-md flex-col bg-cream shadow-xl">
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <h2 className="font-display text-2xl font-semibold">{t('bag.title')}</h2>
              <button onClick={() => setBagOpen(false)} className="rounded-full border border-ink/15 p-2" aria-label={t('ui.close')}>
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {orderNo ? (
                <div className="py-8 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-800">
                    <Check size={26} />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold">{t('bag.orderPlaced')}</h3>
                  <p className="mt-2 text-sm text-stone">{t('bag.orderThanks')}</p>
                  <p className="mt-4 text-sm">
                    {t('bag.orderNumber')}: <span className="font-bold">{orderNo}</span>
                  </p>
                  <button
                    onClick={() => {
                      setOrderNo('')
                      setBagOpen(false)
                    }}
                    className="mt-6 rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-cream"
                  >
                    {t('bag.continueShopping')}
                  </button>
                </div>
              ) : bag.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag size={36} className="mx-auto text-stone" />
                  <p className="mt-3 font-medium">{t('bag.empty')}</p>
                  <p className="mt-1 text-sm text-stone">{t('bag.emptyHint')}</p>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-ink/10">
                    {bag.map((item) => {
                      const look = findLook(item.kind, item.key)
                      if (!look) return null
                      return (
                        <li key={`${item.kind}-${item.key}`} className="flex items-center gap-3 py-3">
                          <span className="flex h-16 w-14 items-end justify-center overflow-hidden rounded-xl" style={{ backgroundColor: look.bg }}>
                            <Figure look={look} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">{t(`sets.${item.key}.name`)}</p>
                            <p className="text-sm text-stone">{money(total(look))}</p>
                            <div className="mt-1 flex items-center gap-2">
                              <button
                                onClick={() => setQty(item.kind, item.key, item.qty - 1)}
                                className="rounded-full border border-ink/20 p-1"
                                aria-label={t('bag.remove')}
                              >
                                <Minus size={13} />
                              </button>
                              <span className="text-sm">
                                {t('bag.qty')}: {item.qty}
                              </span>
                              <button
                                onClick={() => setQty(item.kind, item.key, item.qty + 1)}
                                className="rounded-full border border-ink/20 p-1"
                                aria-label="Increase quantity"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                          </div>
                          <div className="text-end">
                            <p className="font-medium">{money(total(look) * item.qty)}</p>
                            <button onClick={() => setQty(item.kind, item.key, 0)} className="mt-1 text-xs text-stone underline">
                              {t('bag.remove')}
                            </button>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                  <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-4">
                    <span className="font-medium">{t('bag.subtotal')}</span>
                    <span className="font-display text-2xl font-semibold">{money(subtotal)}</span>
                  </div>
                  <h3 className="mt-6 text-xs tracking-[0.25em] text-stone uppercase">{t('bag.checkout')}</h3>
                  <div className="mt-3 space-y-3">
                    <div>
                      <label htmlFor="co-name" className="text-sm font-medium">{t('bag.name')}</label>
                      <input
                        id="co-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('bag.namePlaceholder')}
                        className="mt-1 w-full rounded-xl border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor="co-email" className="text-sm font-medium">{t('bag.email')}</label>
                      <input
                        id="co-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('bag.emailPlaceholder')}
                        className="mt-1 w-full rounded-xl border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-ink"
                      />
                    </div>
                    {formError && <p className="text-sm text-red-700">{formError}</p>}
                    <p className="text-xs text-stone">{t('bag.demoNote')}</p>
                    <button
                      onClick={placeOrder}
                      className="w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream hover:opacity-90"
                    >
                      {t('bag.placeOrder')}
                    </button>
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
