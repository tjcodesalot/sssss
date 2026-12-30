import { useEffect, useRef, useState, type FormEvent, type ChangeEvent } from 'react'
import { parsePhoneNumberWithError, type CountryCode } from 'libphonenumber-js'

const email = 'sshzmtrex@gmail.com'
const description = 'Anime erzählen vielfältige Geschichten und eröffnen neue Welten. Valorant verbindet Strategie und Teamplay.'
const controls = 'relative cursor-pointer whitespace-nowrap after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2'
const mobileTopControl = `${controls} after:-mt-[3px] md:after:mt-0`
const mobileNavControl = `${controls} after:mt-[3px]`
const underline = 'underline decoration-from-font [text-underline-position:from-font]'

const COUNTRIES: { code: CountryCode; name: string; dial: string }[] = [
  { code: 'AF', name: 'Afghanistan', dial: '+93' },
  { code: 'AL', name: 'Albania', dial: '+355' },
  { code: 'DZ', name: 'Algeria', dial: '+213' },
  { code: 'AR', name: 'Argentina', dial: '+54' },
  { code: 'AU', name: 'Australia', dial: '+61' },
  { code: 'AT', name: 'Austria', dial: '+43' },
  { code: 'BD', name: 'Bangladesh', dial: '+880' },
  { code: 'BE', name: 'Belgium', dial: '+32' },
  { code: 'BR', name: 'Brazil', dial: '+55' },
  { code: 'CA', name: 'Canada', dial: '+1' },
  { code: 'CN', name: 'China', dial: '+86' },
  { code: 'CO', name: 'Colombia', dial: '+57' },
  { code: 'HR', name: 'Croatia', dial: '+385' },
  { code: 'CZ', name: 'Czech Republic', dial: '+420' },
  { code: 'DK', name: 'Denmark', dial: '+45' },
  { code: 'EG', name: 'Egypt', dial: '+20' },
  { code: 'FI', name: 'Finland', dial: '+358' },
  { code: 'FR', name: 'France', dial: '+33' },
  { code: 'DE', name: 'Germany', dial: '+49' },
  { code: 'GH', name: 'Ghana', dial: '+233' },
  { code: 'GR', name: 'Greece', dial: '+30' },
  { code: 'HK', name: 'Hong Kong', dial: '+852' },
  { code: 'HU', name: 'Hungary', dial: '+36' },
  { code: 'IN', name: 'India', dial: '+91' },
  { code: 'ID', name: 'Indonesia', dial: '+62' },
  { code: 'IE', name: 'Ireland', dial: '+353' },
  { code: 'IL', name: 'Israel', dial: '+972' },
  { code: 'IT', name: 'Italy', dial: '+39' },
  { code: 'JP', name: 'Japan', dial: '+81' },
  { code: 'KE', name: 'Kenya', dial: '+254' },
  { code: 'MY', name: 'Malaysia', dial: '+60' },
  { code: 'MX', name: 'Mexico', dial: '+52' },
  { code: 'NL', name: 'Netherlands', dial: '+31' },
  { code: 'NZ', name: 'New Zealand', dial: '+64' },
  { code: 'NG', name: 'Nigeria', dial: '+234' },
  { code: 'NO', name: 'Norway', dial: '+47' },
  { code: 'PK', name: 'Pakistan', dial: '+92' },
  { code: 'PH', name: 'Philippines', dial: '+63' },
  { code: 'PL', name: 'Poland', dial: '+48' },
  { code: 'PT', name: 'Portugal', dial: '+351' },
  { code: 'RO', name: 'Romania', dial: '+40' },
  { code: 'RU', name: 'Russia', dial: '+7' },
  { code: 'SA', name: 'Saudi Arabia', dial: '+966' },
  { code: 'SG', name: 'Singapore', dial: '+65' },
  { code: 'ZA', name: 'South Africa', dial: '+27' },
  { code: 'KR', name: 'South Korea', dial: '+82' },
  { code: 'ES', name: 'Spain', dial: '+34' },
  { code: 'SE', name: 'Sweden', dial: '+46' },
  { code: 'CH', name: 'Switzerland', dial: '+41' },
  { code: 'TW', name: 'Taiwan', dial: '+886' },
  { code: 'TH', name: 'Thailand', dial: '+66' },
  { code: 'TR', name: 'Turkey', dial: '+90' },
  { code: 'UA', name: 'Ukraine', dial: '+380' },
  { code: 'AE', name: 'UAE', dial: '+971' },
  { code: 'GB', name: 'United Kingdom', dial: '+44' },
  { code: 'US', name: 'United States', dial: '+1' },
  { code: 'VN', name: 'Vietnam', dial: '+84' },
  { code: 'NP', name: 'Nepal', dial: '+977' },
]

function PhoneInput({
  hasError,
  onChange,
}: {
  hasError: boolean
  onChange: (value: string, country: CountryCode) => void
}) {
  const [country, setCountry] = useState<CountryCode>('NP')
  const [number, setNumber] = useState('')
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selected = COUNTRIES.find(c => c.code === country) ?? COUNTRIES[0]
  const filtered = COUNTRIES.filter(
    c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.dial.includes(search)
  )

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
        setSearch('')
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleNumberChange(e: ChangeEvent<HTMLInputElement>) {
    const val = e.target.value.replace(/[^\d\s\-().]/g, '')
    setNumber(val)
    onChange(val, country)
  }

  function handleCountrySelect(code: CountryCode) {
    setCountry(code)
    setOpen(false)
    setSearch('')
    onChange(number, code)
  }

  const border = hasError ? 'border-red-500' : 'border-black/15'

  return (
    <div className={`flex w-full border ${border} bg-black/5 transition-colors focus-within:border-black/50`}>
      {/* Country selector */}
      <div ref={dropdownRef} className="relative shrink-0">
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          className="flex items-center gap-1.5 h-full px-3 font-jakarta-regular text-[15px] text-[#141414] border-r border-black/15 hover:bg-black/5 transition-colors whitespace-nowrap"
        >
          <span>{selected.dial}</span>
          <svg className={`w-3 h-3 opacity-40 transition-transform ${open ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {open && (
          <div className="absolute top-full left-0 z-50 mt-1 w-56 bg-white border border-black/15 shadow-lg max-h-56 flex flex-col">
            <div className="p-2 border-b border-black/10">
              <input
                autoFocus
                type="text"
                placeholder="Search country..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-black/5 px-2 py-1.5 text-[13px] font-jakarta-regular text-[#141414] placeholder:text-[#141414]/30 outline-none"
              />
            </div>
            <ul className="overflow-y-auto flex-1">
              {filtered.length === 0 && (
                <li className="px-3 py-2 text-[13px] text-[#141414]/40 font-jakarta-regular">No results</li>
              )}
              {filtered.map(c => (
                <li key={`${c.code}-${c.dial}`}>
                  <button
                    type="button"
                    onClick={() => handleCountrySelect(c.code)}
                    className={`w-full text-left px-3 py-2 text-[13px] font-jakarta-regular flex justify-between gap-2 hover:bg-black/5 transition-colors ${c.code === country ? 'font-jakarta-bold font-bold' : ''}`}
                  >
                    <span className="truncate">{c.name}</span>
                    <span className="shrink-0 text-[#141414]/40">{c.dial}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Number input */}
      <input
        name="phone"
        type="tel"
        placeholder="Phone number*"
        value={number}
        onChange={handleNumberChange}
        className="flex-1 bg-transparent text-[#141414] placeholder:text-[#141414]/30 font-jakarta-regular text-[15px] px-4 py-3.5 outline-none min-w-0"
      />
    </div>
  )
}

const WORKER_URL = 'https://silent-pine-98db.sakshyamadhikari01.workers.dev'

function ContactForm() {
  const [agreed, setAgreed] = useState(false)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [phoneValue, setPhoneValue] = useState('')
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>('NP')
  const formRef = useRef<HTMLFormElement>(null)

  function validate(data: FormData) {
    const errs: Record<string, string> = {}
    if (!String(data.get('name')).trim()) errs.name = 'Name is required.'

    // Phone validation
    if (!phoneValue.trim()) {
      errs.phone = 'Phone is required.'
    } else {
      try {
        const parsed = parsePhoneNumberWithError(phoneValue, phoneCountry)
        if (!parsed.isValid()) errs.phone = 'Enter a valid phone number.'
      } catch {
        errs.phone = 'Enter a valid phone number.'
      }
    }

    const em = String(data.get('email')).trim()
    if (!em) errs.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) errs.email = 'Enter a valid email.'
    if (!String(data.get('message')).trim()) errs.message = 'Message is required.'
    if (!agreed) errs.agreed = 'You must accept the Privacy Policy.'
    return errs
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const errs = validate(data)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setSendError('')
    setSending(true)

    const country = COUNTRIES.find(c => c.code === phoneCountry)
    const fullPhone = `${country?.dial ?? ''}${phoneValue}`

    try {
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(data.get('name')).trim(),
          phone: fullPhone,
          email: String(data.get('email')).trim(),
          message: String(data.get('message')).trim(),
        }),
      })
      if (!res.ok) throw new Error('Send failed')
      setSent(true)
      formRef.current?.reset()
      setPhoneValue('')
      setAgreed(false)
    } catch {
      setSendError('Something went wrong. Please try again or email me directly.')
    } finally {
      setSending(false)
    }
  }

  const inputClass = (field: string) =>
    `w-full bg-black/5 border ${errors[field] ? 'border-red-500' : 'border-black/15'} text-[#141414] placeholder:text-[#141414]/30 font-jakarta-regular text-[15px] px-4 py-3.5 outline-none focus-visible:border-black/50 transition-colors`

  const err = (field: string) =>
    errors[field] ? <p className="font-jakarta-regular text-[12px] text-red-500 -mt-1">{errors[field]}</p> : null

  return sent ? (
    <div className="flex items-center gap-3 py-6 font-jakarta-medium text-sm text-[#141414]/60">
      <span className="text-[#141414]">&#x2713;</span> Message sent — I will get back to you soon.
    </div>
  ) : (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      <input name="name" type="text" placeholder="Name*" className={inputClass('name')} />
      {err('name')}

      <PhoneInput
        hasError={!!errors.phone}
        onChange={(val, country) => {
          setPhoneValue(val)
          setPhoneCountry(country)
          if (errors.phone) setErrors(p => ({ ...p, phone: '' }))
        }}
      />
      {err('phone')}

      <input name="email" type="email" placeholder="Email*" className={inputClass('email')} />
      {err('email')}
      <textarea
        name="message"
        placeholder="Your message*"
        rows={5}
        className={`${inputClass('message')} resize-none`}
      />
      {err('message')}
      <label className="flex items-start gap-2.5 cursor-pointer mt-1">
        <input
          type="checkbox"
          checked={agreed}
          onChange={e => { setAgreed(e.target.checked); if (errors.agreed) setErrors(p => ({ ...p, agreed: '' })) }}
          className="mt-[3px] shrink-0 accent-[#141414] cursor-pointer"
        />
        <span className="font-jakarta-regular text-[13px] text-[#141414]/40 leading-[1.5]">
          * I have read and taken note of the{' '}
          <span className={`${underline} text-[#141414]/60`}>Privacy Policy</span>.
        </span>
      </label>
      {err('agreed')}
      {sendError && (
        <p className="font-jakarta-regular text-[12px] text-red-500">{sendError}</p>
      )}
      <button
        type="submit"
        disabled={sending}
        className={`${underline} self-start font-jakarta-bold font-bold text-[15px] text-[#141414] mt-2 transition-opacity ${sending ? 'opacity-40 cursor-not-allowed' : ''}`}
      >
        {sending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}

type View = 'about' | 'interests'

export default function App({ onBackToSplash }: { onBackToSplash?: () => void }) {
  const [view, setView] = useState<View>('interests')
  const [secondPageVisible, setSecondPageVisible] = useState(false)
  const contact = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const contactFormRef = useRef<HTMLDivElement>(null)
  const moveFocus = useRef(false)
  const about = view === 'about'

  useEffect(() => {
    function onScroll() {
      if (window.scrollY > window.innerHeight * 0.4) {
        setSecondPageVisible(true)
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (moveFocus.current) {
      heading.current?.focus({ preventScroll: true })
      moveFocus.current = false
    }
  }, [view])

  function navigate(next: View) {
    if (next === view) {
      heading.current?.focus({ preventScroll: true })
      return
    }
    moveFocus.current = true
    setView(next)
  }

  function openContact() {
    contact.current?.showModal()
  }

  function scrollToContactForm() {
    if (!secondPageVisible) {
      setSecondPageVisible(true)
      setTimeout(() => {
        contactFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    } else {
      contactFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      {/* Page 1 — Figma layout: white bg, header top, heading+desc middle, ßhzm bottom */}
      <main
        className="flex min-h-dvh flex-col justify-between gap-14 overflow-x-clip bg-[#141414] px-5 pt-6 pb-[22px] text-white md:gap-10 md:px-[min(3.333vw,48px)] md:pt-[min(2.778vw,40px)] md:pb-0"
      >
        {/* Header */}
        <header className="flex flex-col gap-[21px] font-jakarta-medium text-[13px] leading-[1.4] font-medium md:-mr-[min(1.667vw,24px)] md:min-h-[min(2.292vw,33px)] md:flex-row md:items-center md:justify-between md:gap-0 md:text-[clamp(13px,1.042vw,15px)]">
          <button
            type="button"
            className={`${controls} ${underline} hidden font-jakarta-bold font-bold md:block`}
            aria-current={about ? 'page' : undefined}
            onClick={() => navigate(about ? 'interests' : 'about')}
          >
            Ja, ich bin&apos;s
          </button>

          <div className="flex items-center justify-between gap-3 max-[310px]:flex-wrap md:hidden">
            <a href={`mailto:${email}`} className={`${mobileTopControl} ${underline} font-jakarta-bold font-bold`}>
              {email}
            </a>
            <button type="button" className={mobileTopControl} onClick={() => onBackToSplash?.()}>
              Zur&uuml;ck
            </button>
          </div>

          <nav aria-label="Portfolio" className="flex flex-wrap items-center gap-x-6 gap-y-5 md:hidden">
            <button type="button" className={mobileNavControl} aria-haspopup="dialog" onClick={openContact}>
              Kontakt
            </button>
            <button type="button" className={`${mobileNavControl} ${underline} font-jakarta-bold font-bold`} onClick={() => navigate(about ? 'interests' : 'about')}>
              Ja, ich bin&apos;s
            </button>
          </nav>

          <nav aria-label="Portfolio" className="hidden w-[min(37.014vw,533px)] grid-cols-[1fr_auto_1fr] items-center md:grid">
            <button type="button" className={`${controls} col-start-2`} onClick={scrollToContactForm}>
              Kontakt
            </button>
            <button type="button" className={`${controls} justify-self-end`} onClick={() => onBackToSplash?.()}>
              Zur&uuml;ck
            </button>
          </nav>
        </header>

        {/* Heading + description */}
        <section
          key={view}
          aria-labelledby="portfolio-heading"
          className="flex animate-portfolio-in flex-col items-start gap-6 md:flex-row md:items-center md:justify-between"
        >
          <h1
            id="portfolio-heading"
            tabIndex={-1}
            ref={heading}
            className="w-full max-w-[350px] font-jakarta-bold text-[min(10.6vw,41px)] leading-[1.05] font-bold tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 md:max-w-[min(40.278vw,580px)] md:text-[min(4.8611vw,70px)]"
          >
            {about ? "Ja, ich bin's" : (
              <>
                <span className="md:hidden">Ich liebe Anime und Valorant.</span>
                <span className="hidden md:inline">Ich liebe Reisen<br />und Leben</span>
              </>
            )}
          </h1>
          <p className="w-full max-w-[333px] font-jakarta-regular text-[17px] leading-[1.52] tracking-[-0.0065em] md:max-w-[min(37.014vw,533px)] md:text-[min(1.528vw,22px)] md:leading-[1.47]">
            {about ? 'Ich bin \u00dfhzm.' : description}
          </p>
        </section>

        {/* ßhzm wordmark */}
        <div className="flex w-full justify-center pb-1.5 md:w-[min(67.292vw,969px)] md:h-[min(22.778vw,328px)] md:overflow-y-clip md:pb-0">
          <p className="font-poppins-semibold shrink-0 text-[clamp(0px,calc((100vw_-_40px)*0.357),120px)] leading-[1.15] font-semibold tracking-[-0.04em] whitespace-nowrap md:text-[min(24.306vw,350px)]">
            &#223;hzm
          </p>
        </div>

        <dialog
          ref={contact}
          aria-labelledby="contact-heading"
          className="m-auto w-[calc(100%_-_40px)] max-w-md border border-white/20 bg-[#141414] p-5 text-white backdrop:bg-black/60 open:animate-portfolio-in sm:p-8"
          style={{ isolation: 'isolate' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <h2 id="contact-heading" className="font-jakarta-bold text-2xl font-bold">Kontakt</h2>
            <form method="dialog">
              <button type="submit" className="min-h-11 cursor-pointer font-jakarta-medium text-sm font-medium">Zur&uuml;ck</button>
            </form>
          </div>
          <a href={`mailto:${email}`} className={`${underline} inline-flex min-h-11 max-w-full items-center font-jakarta-bold text-sm font-bold break-all`}>
            {email}
          </a>
        </dialog>
      </main>

      {/* Page 2 — grid background + contact form */}
      <section
        className={`relative w-full min-h-screen overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          secondPageVisible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        style={{
          backgroundColor: '#ffffff',
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      >
        {/* Contact form — top area */}
        <div
          ref={contactFormRef}
          className="relative z-10 px-5 md:px-[min(3.333vw,48px)] pt-16 md:pt-24 pb-48 md:pb-64 max-w-[560px]"
        >
          <h2 className="font-jakarta-bold text-2xl md:text-3xl font-bold tracking-[-0.03em] text-[#141414] mb-6">
            Contact me
          </h2>
          <ContactForm />
        </div>

        {/* ßhzm — anchored to bottom-left, cropped */}
        <div className="absolute bottom-0 left-0 leading-none select-none pointer-events-none">
          <p className="font-poppins-semibold font-semibold tracking-[-0.04em] text-[#141414] whitespace-nowrap"
            style={{ fontSize: 'clamp(120px, 22vw, 320px)', lineHeight: 1 }}>
            &#223;hzm
          </p>
        </div>
      </section>
    </>
  )
}
