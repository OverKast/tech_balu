import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Database,
  Layers,
  Menu,
  Plug,
  Rocket,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'tech_balu – Enterprise Tech Power, Built for Small Business' },
      {
        name: 'description',
        content:
          'tech_balu integrates your software, engineers your data architecture, and launches advanced analytics — the technical force multiplier small and mid-sized businesses need to out-compete the giants.',
      },
    ],
  }),
  component: Home,
})

/* ────────────────────────────────────────────────────────────────────────── */

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const FRAMEWORKS = [
  'PostgreSQL',
  'Snowflake',
  'AWS',
  'Stripe',
  'HubSpot',
  'Salesforce',
  'Segment',
  'dbt',
  'Airflow',
  'Fivetran',
  'Looker',
  'Slack',
]

const SERVICES = [
  {
    icon: <Plug className="h-5 w-5" />,
    eyebrow: 'SERVICE 01',
    title: 'Software Environment Integration',
    description:
      'Seamlessly inject modern software tools into your existing business environment. We eliminate data silos, connect your apps, and automate repetitive workflows to maximize your team’s output.',
  },
  {
    icon: <Rocket className="h-5 w-5" />,
    eyebrow: 'SERVICE 02',
    title: 'Greenfield Enterprise Setup',
    description:
      'Starting from scratch or completely modernizing? We build secure, scalable IT and software environments from the ground up, tailored specifically to handle your future business growth.',
  },
  {
    icon: <Database className="h-5 w-5" />,
    eyebrow: 'SERVICE 03',
    title: 'Data Architecture & Analytics',
    description:
      'Turn raw data into a competitive weapon. We structure your company’s data pipeline and build custom, easy-to-read analytics dashboards so you can make fast, dominant business decisions.',
  },
]

const GOALS = [
  { value: 'integrate', label: 'Integrate Existing Tools' },
  { value: 'build', label: 'Build New Environment' },
  { value: 'analytics', label: 'Set Up Data & Analytics' },
]

/* ────────────────────────────────────────────────────────────────────────── */

function Home() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-dvh flex flex-col">
      <Header mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <main className="flex-1">
        <HeroSection />
        <FrameworksBar />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

/* ── Global Header & Navigation ──────────────────────────────────────────── */

function Header({
  mobileOpen,
  setMobileOpen,
}: {
  mobileOpen: boolean
  setMobileOpen: (v: boolean) => void
}) {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-5 lg:px-12">
        {/* Logo — terminal-style wordmark */}
        <Link
          to="/"
          className="flex items-center font-mono text-base font-semibold tracking-tight text-foreground sm:text-lg"
          aria-label="tech_balu home"
        >
          <span>tech_balu</span>
          <span
            aria-hidden="true"
            className="ml-[1px] inline-block h-[1em] w-[0.55em] translate-y-[0.05em] bg-emerald-400 shadow-[0_0_6px_2px_rgba(16,185,129,0.7)] animate-cursor-blink"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 active:scale-[0.98]"
          >
            Claim Your Tech Advantage
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-secondary md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden border-b md:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 pb-5 pt-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                Claim Your Tech Advantage
                <ArrowRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ── Terminal-Style Wordmark (reusable in header + footer) ───────────────── */

function TechBaluWordmark({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center font-mono font-semibold tracking-tight ${className}`}
      aria-label="tech_balu"
    >
      <span>tech_balu</span>
      <span
        aria-hidden="true"
        className="ml-[1px] inline-block h-[1em] w-[0.55em] translate-y-[0.05em] bg-emerald-400 shadow-[0_0_6px_2px_rgba(16,185,129,0.7)] animate-cursor-blink"
      />
    </span>
  )
}

/* ── Section 1: Hero ─────────────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-screen-2xl px-6 py-20 md:py-28 lg:px-12 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border bg-secondary/40 px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            Force Multiplier for Small & Mid-Market Businesses
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Enterprise Tech Power.{' '}
            <span className="text-primary">Built for Small Business.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            We integrate your software, engineer your data architecture, and launch advanced analytics. Get the technological force multiplier you need to out-compete the industry giants.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              Claim Your Tech Advantage
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-lg border bg-background/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all hover:bg-secondary active:scale-[0.98]"
            >
              Explore the Services
            </a>
          </motion.div>
        </motion.div>

        {/* Terminal / Stack Mock */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto mt-16 max-w-4xl"
        >
          <StackMock />
        </motion.div>
      </div>
    </section>
  )
}

function StackMock() {
  const lines: { prompt?: string; cmd?: string; out?: string; muted?: boolean }[] = [
    { prompt: '$', cmd: 'tech_balu deploy --tier enterprise' },
    { out: '› connecting data sources (CRM, ERP, ads, billing)…', muted: true },
    { out: '› engineering warehouse schema…', muted: true },
    { out: '› wiring attribution + forecasting models…', muted: true },
    { out: '✓ stack online. dashboards live at /insights', muted: false },
    { prompt: '$', cmd: 'ready for growth.' },
  ]
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-lg">
      <div className="flex items-center gap-2 border-b bg-secondary/40 px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full border border-red-400/30 bg-red-400/20" />
          <div className="h-2.5 w-2.5 rounded-full border border-amber-400/30 bg-amber-400/20" />
          <div className="h-2.5 w-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/20" />
        </div>
        <span className="ml-3 font-mono text-[11px] font-medium text-muted-foreground">
          ~/tech_balu — deployment.log
        </span>
      </div>
      <div className="space-y-1 px-5 py-5 font-mono text-[13px] leading-relaxed">
        {lines.map((l, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2">
            {l.prompt && <span className="text-emerald-400">{l.prompt}</span>}
            {l.cmd && <span className="text-foreground">{l.cmd}</span>}
            {l.out && (
              <span className={l.muted ? 'text-muted-foreground' : 'text-emerald-500'}>
                {l.out}
              </span>
            )}
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-emerald-400">$</span>
          <span className="inline-block h-[1em] w-[0.55em] translate-y-[0.1em] bg-emerald-400 shadow-[0_0_6px_2px_rgba(16,185,129,0.7)] animate-cursor-blink" />
        </div>
      </div>
    </div>
  )
}

/* ── Section 2: Frameworks Bar ───────────────────────────────────────────── */

function FrameworksBar() {
  return (
    <section className="border-y">
      <div className="mx-auto max-w-screen-2xl px-6 py-10 lg:px-12">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Core Frameworks We Deploy &amp; Optimize
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {FRAMEWORKS.map((name) => (
            <span
              key={name}
              className="text-sm font-semibold tracking-tight text-muted-foreground/60 transition-colors hover:text-muted-foreground/90"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Section 3: Services ─────────────────────────────────────────────────── */

function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-screen-2xl px-6 py-24 lg:px-12">
      <FadeUp>
        <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Services
        </span>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Enterprise-Grade Services for Growing Businesses
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          Three practices, one outcome: a stack that gives your team the same operational leverage as companies ten times your size.
        </p>
      </FadeUp>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <FadeUp key={s.title} delay={i * 0.08}>
            <ServiceCard {...s} />
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

function ServiceCard({
  icon,
  eyebrow,
  title,
  description,
}: {
  icon: React.ReactNode
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="group relative flex h-full flex-col rounded-xl border bg-card/60 p-6 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md">
      <span className="font-mono text-[11px] font-medium tracking-widest text-muted-foreground">
        {eyebrow}
      </span>
      <div className="mt-3 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border bg-secondary text-accent transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
          {icon}
        </span>
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <div className="mt-6 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
        Discuss this service
        <ArrowRight className="h-3 w-3" />
      </div>
    </div>
  )
}

/* ── Section 4: About ────────────────────────────────────────────────────── */

function AboutSection() {
  return (
    <section id="about" className="border-t bg-secondary/30">
      <div className="mx-auto grid max-w-screen-2xl gap-12 px-6 py-24 lg:grid-cols-[10fr_14fr] lg:gap-16 lg:px-12">
        <FadeUp>
          <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            About tech_balu
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Leveling the Playing Field for Mid-Market Businesses
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              The biggest companies win because they have better systems, not just bigger budgets. We founded this company to disrupt that dynamic.
            </p>
            <p>
              We deliver enterprise-grade data architecture, seamless integrations, and deep business intelligence to small and mid-sized enterprises.
            </p>
            <p>
              We give you the technical force multiplier required to scale efficiently and dominate your market.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Pillar icon={<Layers className="h-4 w-4" />} label="Systems over size" />
            <Pillar icon={<Plug className="h-4 w-4" />} label="Integrations that stick" />
            <Pillar icon={<Database className="h-4 w-4" />} label="Decisions backed by data" />
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

function Pillar({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border bg-card/60 px-3 py-2.5">
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-accent">
        {icon}
      </span>
      <span className="text-sm font-medium text-foreground">{label}</span>
    </div>
  )
}

/* ── Section 5: Contact ──────────────────────────────────────────────────── */

function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [goal, setGoal] = useState(GOALS[0].value)

  return (
    <section id="contact" className="bg-primary">
      <div className="mx-auto max-w-screen-2xl px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Build Your Competitive Advantage
            </h2>
            <p className="mt-3 text-base text-primary-foreground/70">
              Let’s discuss your current setup and map out your new technical infrastructure.
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <form
              className="mx-auto mt-10 flex max-w-xl flex-col gap-3 text-left"
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
            >
              <Field
                label="Full Name"
                name="name"
                type="text"
                placeholder="Jane Cooper"
                required
                variant="dark"
              />
              <Field
                label="Company Name"
                name="company"
                type="text"
                placeholder="Acme Industries"
                required
                variant="dark"
              />
              <Field
                label="Email Address"
                name="email"
                type="email"
                placeholder="jane@acme.com"
                required
                variant="dark"
              />
              <Field
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="(555) 123-4567"
                required
                variant="dark"
              />

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary-foreground/70">
                  Primary Business Goal
                </span>
                <select
                  name="goal"
                  required
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground outline-none transition-colors focus:border-primary-foreground/50 focus:bg-primary-foreground/15"
                >
                  {GOALS.map((g) => (
                    <option key={g.value} value={g.value} className="text-foreground">
                      {g.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary-foreground/70">
                  Tell us about your current software stack and challenges:
                </span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="e.g. Today we run X, Y, Z. Our biggest pain is…"
                  className="w-full resize-y rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 outline-none transition-colors focus:border-primary-foreground/50 focus:bg-primary-foreground/15"
                />
              </label>

              <button
                type="submit"
                disabled={submitted}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary shadow-sm transition-all hover:bg-primary-foreground/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitted ? 'Request Received' : 'Send the Brief'}
                {!submitted && <Send className="h-4 w-4" />}
              </button>

              <p className="text-xs text-primary-foreground/50">
                We read every submission and respond within one business day.
              </p>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
  variant = 'light',
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
  variant?: 'light' | 'dark'
}) {
  const isDark = variant === 'dark'
  return (
    <label className="block">
      <span
        className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${
          isDark ? 'text-primary-foreground/70' : 'text-muted-foreground'
        }`}
      >
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className={
          isDark
            ? 'w-full rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 outline-none transition-colors focus:border-primary-foreground/50 focus:bg-primary-foreground/15'
            : 'w-full rounded-lg border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30'
        }
      />
    </label>
  )
}

/* ── Footer ──────────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="border-t bg-secondary/30" id="footer">
      <div className="mx-auto flex max-w-screen-2xl flex-col items-center gap-4 px-6 py-10 text-center lg:px-12">
        <TechBaluWordmark className="text-xl sm:text-2xl" />
        <p className="max-w-md text-sm text-muted-foreground">
          Enterprise-grade data architecture, integrations, and analytics — built for small and mid-sized businesses that want to out-compete, not catch up.
        </p>
        <p className="text-xs text-muted-foreground/60">
          &copy; {new Date().getFullYear()} tech_balu. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

/* ── Reusable Components ─────────────────────────────────────────────────── */

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  )
}
