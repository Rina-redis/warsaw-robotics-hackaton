import React from 'react'
import { ArrowRight, Play, Globe2 } from 'lucide-react'

const schedule = [
  {
    day: 'Day 1 – Friday',
    title: 'Kick-off & start of the hack',
    items: [
      'Kick-off event in Warsaw',
      'Talks and challenge presentations by partners',
      'Team building and sponsor event',
      'Start of the hackathon in the evening',
    ],
  },
  {
    day: 'Day 2 – Saturday',
    title: 'Full day of hacking',
    items: [
      'Full hack-day on robotic systems',
      'Engage with participants and teams on site',
      'Robotics workshop with partners',
    ],
  },
  {
    day: 'Day 3 – Sunday',
    title: 'Final presentations & awards',
    items: [
      'Full hack-day and project completion',
      'Project submissions and jury evaluation',
      'Results and award ceremony with keynotes',
    ],
  },
]

const sponsorBenefits = [
  'Get unique robotic solutions tailored to your company',
  'Boost brand visibility within the robotics and academic community',
  'Scout future interns/talents and collaborators',
  'Be part of Generation Robotics, the robotics movement to connect talent across boarders',
]

const sponsorFormats = [
  {
    name: 'Challenge',
    description:
      'Host your own robotics challenge so that teams develop tailored robotic solutions for your company.',
  },
  {
    name: 'Workshop',
    description:
      'Host a hands-on workshop to empower attendees and test their skills across domains.',
  },
  {
    name: 'Keynote',
    description:
      'Share your vision for robotics and inspire participants with a keynote as part of the program.',
  },
]

const sponsorPackages = [
  {
    name: 'Hackathon Partner',
    price: '4 000 €',
    items: [
      'Recognition as Hackathon Partner sponsor',
      'Provide a challenge so teams work on your automation problem',
      'Keynote speech and challenge presence before and after the hackathon',
      'Access to talents and leads',
      'Large logo placement on the event website (300 × 100 px)',
      'Mention in pre- and post-event social media postings with larger logo size',
      'Dedicated post announcing the official partnership',
    ],
  },
  {
    name: 'Hackathon Starter',
    price: '1 500 €',
    items: [
      'Recognition as Hackathon Starter sponsor',
      'Short keynote at the end of the hackathon (10–15 minutes)',
      'Access to talents and leads',
      'Logo placement on the event website (150 × 50 px)',
      'Mention in pre- and post-event social media postings',
    ],
  },
  {
    name: 'Travel Sponsor',
    price: '300 € per team',
    items: [
      'Enable the event by covering travel for team members to Warsaw',
      'Connect with talents and leads you support',
      'Logo placement on the event website in a dedicated section (150 × 50 px)',
      'Recognition as a Hackathon mobility partner',
      'Mention in pre- and post-event social media postings',
    ],
  },
]

// Placeholder structure – extend with real data once sponsors are confirmed.
const coreSponsors = [
  {
    name: 'GenR',
    role: 'Host',
    contribution: 'Generation Robotics – initiative behind the Warsaw Robotics Hackathon.',
  },
  {
    name: 'Luma',
    role: 'Co-organizer',
    contribution: 'Co-organizing partner in Warsaw and key supporter of the hackathon.',
    highlight: true,
  },
]

function App() {
  const [page, setPage] = React.useState('home')

  return (
    <div className="min-h-screen bg-gradient-to-b from-genr-darkBlue via-black to-genr-darkAzure text-genr-lightGrey">
      <div className="pointer-events-none fixed inset-0 opacity-60">
        <div className="absolute -inset-[40%] bg-[radial-gradient(circle_at_top,_rgba(248,212,7,0.08),_transparent_60%)]" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-6 md:px-8">
        <Header page={page} setPage={setPage} />
        <main className="mt-8 flex-1">
          {page === 'home' ? <HomePage setPage={setPage} /> : <SponsorsPage />}
        </main>
        <Footer />
      </div>
    </div>
  )
}

function Header({ page, setPage }) {
  const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleNav = (target) => {
    if (target === 'sponsors') {
      setPage('sponsors')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setPage('home')
      window.requestAnimationFrame(() => {
        if (target === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          scrollToId(target)
        }
      })
    }
  }

  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <button
        type="button"
        onClick={() => handleNav('top')}
        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-left"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-genr-oliveYellow/60 bg-black">
          <Globe2 className="h-4 w-4 text-genr-oliveYellow" />
        </div>
        <div className="leading-tight">
          <p className="font-heading text-sm font-semibold text-white tracking-wide">
            Warsaw Robotics Hackathon
          </p>
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
            Hosted by GenR &amp; Luma
          </p>
        </div>
      </button>

      <nav className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs backdrop-blur">
        <div className="flex flex-wrap gap-2">
          <NavButton
            active={page === 'home'}
            onClick={() => handleNav('top')}
          >
            Hackathon
          </NavButton>
          <NavButton onClick={() => handleNav('schedule')}>Schedule</NavButton>
          <NavButton onClick={() => handleNav('video')}>Partner video</NavButton>
          <NavButton
            active={page === 'sponsors'}
            onClick={() => handleNav('sponsors')}
          >
            Sponsors
          </NavButton>
        </div>
        <button
          type="button"
          onClick={() => handleNav('sponsors')}
          className="primary-btn"
        >
          Register the Team
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </nav>
    </header>
  )
}

function NavButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`nav-link ${active ? 'text-white' : ''}`}
    >
      {children}
    </button>
  )
}

function HomePage({ setPage }) {
  return (
    <div className="space-y-20 md:mt-4">
      <HeroSection />
      <TeamsSection />
      <ScheduleSection />
      <MainSponsorsSection />
      <SponsorsHighlightSection setPage={setPage} />
      <VideoSection />
    </div>
  )
}

function HeroSection() {
  return (
    <section
      id="top"
      className="grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center"
    >
      <div className="space-y-6">
        <span className="pill">
          <span className="h-1.5 w-1.5 rounded-full bg-genr-oliveYellow" />
          Warsaw, Poland · 23–25 January
        </span>

        <div>
          <h1 className="font-heading text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            Warsaw Robotics Hackathon
          </h1>
          <p className="mt-4 max-w-xl text-sm text-genr-lightGrey/85 md:text-base">
            A three-day robotics hackathon in Warsaw hosted by GenR and Luma. Teams work with industrial
            robotic systems and camera modules to tackle real-world tasks and challenges provided by
            sponsoring companies.
          </p>
        </div>

        <div className="grid gap-3 text-xs text-genr-lightGrey/80 sm:grid-cols-3">
          <HeroStat
            label="Robotic systems"
            value="YAM, SO-ARM, R1"
            detail="Robotic arms and mobile platforms on-site"
          />
          <HeroStat
            label="Vision"
            value="D405 & Arducam"
            detail="Industrial camera modules for perception"
          />
          <HeroStat
            label="Community"
            value="Eastern Europe"
            detail="Strengthening the regional robotics community"
          />
        </div>
      </div>

      <div className="section-card relative overflow-hidden">
        <div className="pointer-events-none absolute -left-16 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,_rgba(248,212,7,0.35),_transparent_60%)]" />
        <div className="relative space-y-5">
          <div>
            <p className="section-heading">Robotic systems &amp; hardware</p>
            <p className="mt-2 text-sm text-genr-lightGrey/85">
              The hackathon uses industrial robotic arms and mobile platforms together with camera modules
              for perception. Teams can prototype robotic solutions on real hardware.
            </p>
          </div>
          <div className="grid gap-3 text-xs text-genr-lightGrey/80 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/50 p-3">
              <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
                Robotic systems
              </p>
              <p className="mt-1 font-semibold text-white">
                YAM Arms · SO-ARM100/101 · IQR R1s Galaxea
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/50 p-3">
              <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
                Camera modules
              </p>
              <p className="mt-1 font-semibold text-white">D405 · Arducam</p>
            </div>
          </div>

          <div className="rounded-2xl border border-genr-oliveYellow/50 bg-genr-oliveYellow/10 p-3 text-xs text-genr-lightGrey/90">
            <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-oliveYellow">
              Co-organized with Luma
            </p>
            <p className="mt-1">
              Luma is the main co-organizing partner in Warsaw and plays a key role in making the Warsaw
              Robotics Hackathon possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroStat({ label, value, detail }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-genr-lightGrey/60">{label}</dt>
      <dd className="mt-1 text-lg font-semibold text-white">{value}</dd>
      <p className="mt-0.5 text-[0.7rem] text-genr-lightGrey/70">{detail}</p>
    </div>
  )
}

function TeamsSection() {
  return (
    <section
      id="teams"
      className="section-card grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start"
    >
      <div>
        <p className="section-heading">For teams &amp; student groups</p>
        <h2 className="section-title">Join the Warsaw Robotics Hackathon.</h2>
        <p className="mt-4 text-sm text-genr-lightGrey/85">
          Teams of students and young engineers work together on robotic systems and camera modules to
          explore new solutions for real tasks. The hackathon is a chance to experiment, learn and connect
          with the robotics community in Warsaw.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href="mailto:outreach@robotum.info?subject=Team%20Application%20%E2%80%93%20Warsaw%20Robotics%20Hackathon"
            className="primary-btn"
          >
            Sign up your team
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="space-y-4 text-sm text-genr-lightGrey/85">
        <div className="rounded-2xl border border-white/10 bg-black/50 p-4">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
            What teams can expect
          </p>
          <ul className="mt-2 space-y-1.5 text-xs">
            <li className="flex gap-2">
              <span className="mt-1 h-1 w-1 rounded-full bg-genr-oliveYellow" />
              <span>Work directly on industrial robotic arms and camera systems.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1 w-1 rounded-full bg-genr-oliveYellow" />
              <span>Collaborate with other participants and partners on-site in Warsaw.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1 w-1 rounded-full bg-genr-oliveYellow" />
              <span>Present results during the final session with jury and partners.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function ScheduleSection() {
  return (
    <section id="schedule" className="section-card">
      <p className="section-heading">Schedule</p>
      <h2 className="section-title">Three days of robotics in Warsaw.</h2>
      <p className="mt-4 max-w-2xl text-sm text-genr-lightGrey/85">
        The hackathon runs from Friday to Sunday. Below is the draft schedule based on the Warsaw
        information sheet.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {schedule.map((block) => (
          <article
            key={block.day}
            className="flex flex-col rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-genr-lightGrey/85"
          >
            <p className="text-[0.8rem] font-semibold text-white">{block.day}</p>
            <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
              {block.title}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs">
              {block.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-1 w-1 rounded-full bg-genr-oliveYellow" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}



function MainSponsorsSection() {
  return (
    <section id="sponsors-main" className="section-card">
      <p className="section-heading">Our sponsors</p>
      <h2 className="section-title">Co-organizer and sponsors.</h2>
      <p className="mt-4 max-w-2xl text-sm text-genr-lightGrey/85">
        The section below highlights our co-organizer and shows the three main sponsoring tiers with logo
        placeholders and sizes according to the Warsaw information sheet.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start">
        {/* Co-organizer highlight */}
        <div className="rounded-3xl border border-genr-oliveYellow/60 bg-genr-oliveYellow/10 p-4 text-xs text-genr-lightGrey/90">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-oliveYellow">
            Co-organizer
          </p>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex h-10 w-28 items-center justify-center rounded-xl border border-dashed border-genr-oliveYellow/70 bg-black/60 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-genr-lightGrey/90">
              Luma
            </div>
          </div>
          <p className="mt-3 text-[0.75rem]">
            Luma is the main co-organizing partner in Warsaw and plays a central role in making the Warsaw
            Robotics Hackathon possible.
          </p>
        </div>

        {/* Sponsoring tiers with logo placeholders */}
        <div className="grid gap-4 text-xs text-genr-lightGrey/85 md:grid-cols-3">
          {sponsorPackages.map((pkg) => {
            const logoSize = pkg.name === 'Hackathon Partner' ? '300 × 100 px' : '150 × 50 px'
            return (
              <article
                key={pkg.name}
                className="flex flex-col rounded-2xl border border-white/10 bg-black/40 p-4"
              >
                <p className="text-lg uppercase tracking-[0.16em] text-white font-semibold">
                  {pkg.name + "s"}
                </p>
                <div className="mt-3 flex h-10 w-full items-center justify-center rounded-xl border border-dashed border-white/30 bg-black/60 text-[0.6rem] uppercase tracking-[0.16em] text-genr-lightGrey/70">
                  Logo placeholder · {logoSize}
                </div>
                <p className="mt-2 text-[0.7rem] text-genr-lightGrey/75">
                  Logo slot reserved for sponsors in this tier. Details on benefits and visibility are
                  described on the sponsors page.
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function SponsorsHighlightSection({ setPage }) {
  return (
    <section id="sponsors-highlight" className="section-card grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div>
        <p className="section-heading">Sponsors &amp; partners</p>
        <h2 className="section-title">How sponsors support the Warsaw Robotics Hackathon.</h2>
        <p className="mt-4 text-sm text-genr-lightGrey/85">
          Sponsors enable travel, hardware and organization. In return, they receive tailored robotic
          solutions, visibility and access to talents within the robotics and academic community.
        </p>

        <div className="mt-4 grid gap-3 text-xs text-genr-lightGrey/85">
          {sponsorBenefits.map((benefit) => (
            <div key={benefit} className="flex gap-2">
              <span className="mt-1 h-1 w-1 rounded-full bg-genr-oliveYellow" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setPage('sponsors')}
            className="primary-btn"
          >
            More about sponsorship
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="mailto:outreach@robotum.info?subject=Sponsorship%20%E2%80%93%20Warsaw%20Robotics%20Hackathon"
            className="secondary-btn"
          >
            Contact us
          </a>
        </div>
      </div>

      <div className="space-y-4 text-sm text-genr-lightGrey/85">
        <div className="rounded-2xl border border-white/10 bg-black/50 p-4">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
            Core sponsors
          </p>
          <div className="mt-3 space-y-3 text-xs">
            {coreSponsors.map((sponsor) => (
              <div
                key={sponsor.name}
                className={`flex items-start justify-between gap-3 rounded-2xl border px-3 py-2 ${sponsor.highlight
                    ? 'border-genr-oliveYellow/60 bg-genr-oliveYellow/10'
                    : 'border-white/10 bg-white/5'
                  }`}
              >
                <div>
                  <p className="text-[0.8rem] font-semibold text-white">{sponsor.name}</p>
                  <p className="text-[0.7rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
                    {sponsor.role}
                  </p>
                  <p className="mt-1 text-[0.75rem] text-genr-lightGrey/85">{sponsor.contribution}</p>
                </div>
                <div className="flex h-8 w-16 items-center justify-center rounded-xl border border-dashed border-white/30 bg-black/40 text-[0.6rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
                  Logo
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-xs">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
            Roles of industry partners
          </p>
          <p className="mt-2 text-genr-lightGrey/85">
            On the sponsor page you can explore how each partner participates – for example as Challenge
            host, Workshop host or Keynote partner. The company names and their roles are aligned with the
            sponsoring formats presented in the Warsaw information sheet.
          </p>
        </div>
      </div>
    </section>
  )
}

function VideoSection() {
  return (
    <section id="video" className="section-card">
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="flex-1 space-y-3">
          <p className="section-heading">Partner video / vlog</p>
          <h2 className="section-title">Space for a video created by industrial partners.</h2>
          <p className="mt-2 text-sm text-genr-lightGrey/85">
            This section can host a video or vlog-post created by industrial partners. It can show how
            they work with robotics, give insights into their challenges or recap the hackathon from their
            perspective.
          </p>
          <p className="text-[0.75rem] text-genr-lightGrey/70">
            Technical note: in the final version this placeholder can be replaced with an embedded video
            player (for example via YouTube or Vimeo).
          </p>
        </div>

        <div className="flex-1">
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-genr-darkAzure via-black to-genr-oliveYellow/30">
            <button
              type="button"
              className="group absolute inset-0 flex flex-col items-center justify-center gap-3"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-genr-oliveYellow text-genr-darkBlue shadow-soft-card transition group-hover:scale-105">
                  <Play className="ml-0.5 h-5 w-5" />
                </span>
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-genr-lightGrey/80">
                Partner video placeholder
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function SponsorsPage() {
  return (
    <div className="space-y-20 md:mt-6">
      <section className="section-card">
        <p className="section-heading">Sponsors</p>
        <h1 className="section-title">Sponsorship for the Warsaw Robotics Hackathon.</h1>
        <p className="mt-4 max-w-2xl text-sm text-genr-lightGrey/85">
          Sponsorship makes the Warsaw Robotics Hackathon possible by supporting travel, hardware and
          organization. In return, sponsors receive unique robotic solutions, visibility and direct access
          to talents.
        </p>
        <div className="mt-5 flex flex-wrap gap-4">
          <a
            href="mailto:outreach@robotum.info?subject=Sponsor%20Registration%20%E2%80%93%20Warsaw%20Robotics%20Hackathon"
            className="primary-btn"
          >
            Register as sponsor
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="mailto:outreach@robotum.info?subject=Sponsorship%20Details%20%E2%80%93%20Warsaw%20Robotics%20Hackathon"
            className="secondary-btn"
          >
            Request details
          </a>
        </div>
      </section>

      <section className="section-card grid gap-8 md:grid-cols-2 md:items-start">
        <div>
          <p className="section-heading">Benefits as a sponsor</p>
          <h2 className="section-title">Why companies support the hackathon.</h2>
          <div className="mt-4 space-y-2 text-sm text-genr-lightGrey/85">
            {sponsorBenefits.map((benefit) => (
              <div key={benefit} className="flex gap-2 text-xs">
                <span className="mt-1 h-1 w-1 rounded-full bg-genr-oliveYellow" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="section-heading">Sponsoring formats (selection)</p>
          <div className="mt-4 space-y-3 text-sm text-genr-lightGrey/85">
            {sponsorFormats.map((format) => (
              <div
                key={format.name}
                className="rounded-2xl border border-white/10 bg-black/50 p-4 text-xs"
              >
                <p className="text-[0.8rem] font-semibold text-white">{format.name}</p>
                <p className="mt-1 text-genr-lightGrey/85">{format.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-card">
        <p className="section-heading">Sponsorship packages</p>
        <h2 className="section-title">Overview of available packages.</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3 text-xs text-genr-lightGrey/85">
          {sponsorPackages.map((pkg) => (
            <article
              key={pkg.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-black/40 p-4"
            >
              <p className="text-[0.7rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
                {pkg.name}
              </p>
              <p className="mt-1 text-lg font-semibold text-white">{pkg.price}</p>
              <ul className="mt-3 space-y-1.5">
                {pkg.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1 w-1 rounded-full bg-genr-oliveYellow" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-card grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start">
        <div>
          <p className="section-heading">Logo placement</p>
          <h2 className="section-title">Logo sizes according to the information sheet.</h2>
          <p className="mt-4 max-w-xl text-sm text-genr-lightGrey/85">
            The logo placements on the website mirror the Warsaw information sheet: large logos for main
            partners and smaller logos for starter and travel sponsors.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-genr-lightGrey/70">
            <span className="rounded-xl bg-black/60 px-3 py-1">300 × 100 px</span>
            <span className="rounded-xl bg-black/60 px-3 py-1">150 × 50 px</span>
            <span className="rounded-xl bg-black/60 px-3 py-1">150 × 50 px</span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/50 p-4 text-xs text-genr-lightGrey/85">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-genr-lightGrey/60">
            Next steps
          </p>
          <p className="mt-2">
            For details on sponsorship and tailored offerings, please get in touch. The final selection
            of sponsors and the detailed schedule will be aligned individually based on the sponsoring
            packages.
          </p>
          <a
            href="mailto:outreach@robotum.info?subject=Sponsorship%20Details%20%E2%80%93%20Warsaw%20Robotics%20Hackathon"
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-medium text-genr-lightGrey/90 hover:bg-white/10"
          >
            Contact outreach@robotum.info
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  )
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 pt-6 text-[0.75rem] text-genr-lightGrey/70">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} GenR &amp; Luma – Warsaw Robotics Hackathon. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href="mailto:outreach@robotum.info" className="underline-offset-2 hover:underline">
            outreach@robotum.info
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-genr-lightGrey/40 md:block" />
          <p>Details subject to updates with partners.</p>
        </div>
      </div>
    </footer>
  )
}

export default App
