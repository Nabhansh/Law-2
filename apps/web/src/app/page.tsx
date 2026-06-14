'use client';

import React, { useState, useEffect, useRef } from 'react';
import ThreeBackground from '../components/ThreeBackground';

const GOLD = '#C9A96E';
const GOLD_LIGHT = '#E8C98A';
const DARK_BG = '#07070F';
const CARD_BG = '#0D0D1A';
const BORDER = 'rgba(201,169,110,0.18)';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Expertise', 'Cases', 'Recognition', 'Contact'];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 2rem',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(7,7,15,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? `1px solid ${BORDER}` : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: 38,
            height: 38,
            border: `1px solid ${GOLD}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'serif',
            color: GOLD,
            fontSize: '14px',
            letterSpacing: '1px',
            fontWeight: 600,
          }}
        >
          AM
        </div>
        <div>
          <div style={{ color: '#fff', fontSize: '13px', fontWeight: 600, letterSpacing: '2px' }}>
            ARJUN MALHOTRA
          </div>
          <div style={{ color: GOLD, fontSize: '9px', letterSpacing: '3px', fontWeight: 400 }}>
            SENIOR ADVOCATE
          </div>
        </div>
      </div>

      <div
        style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}
        className="hidden md:flex"
      >
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              color: 'rgba(255,255,255,0.65)',
              fontSize: '12px',
              letterSpacing: '2px',
              fontWeight: 500,
              textDecoration: 'none',
              textTransform: 'uppercase',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.color = GOLD;
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.65)';
            }}
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          style={{
            background: 'transparent',
            border: `1px solid ${GOLD}`,
            color: GOLD,
            fontSize: '11px',
            letterSpacing: '2px',
            padding: '10px 24px',
            fontWeight: 600,
            cursor: 'pointer',
            textDecoration: 'none',
            transition: 'all 0.2s',
            textTransform: 'uppercase',
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.background = GOLD;
            (e.target as HTMLElement).style.color = '#07070F';
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.background = 'transparent';
            (e.target as HTMLElement).style.color = GOLD;
          }}
        >
          Consult Now
        </a>
      </div>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: GOLD }}
        className="md:hidden"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{ width: '22px', height: '1.5px', background: GOLD, display: 'block' }}
            />
          ))}
        </div>
      </button>

      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '72px',
            left: 0,
            right: 0,
            background: 'rgba(7,7,15,0.98)',
            borderBottom: `1px solid ${BORDER}`,
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
          }}
          className="md:hidden"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '12px',
                letterSpacing: '2px',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Divider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
      <div style={{ width: '32px', height: '1px', background: GOLD }} />
      <div
        style={{
          width: '6px',
          height: '6px',
          border: `1px solid ${GOLD}`,
          transform: 'rotate(45deg)',
        }}
      />
      <div style={{ width: '32px', height: '1px', background: GOLD }} />
    </div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div
      style={{
        padding: '2rem 2.5rem',
        border: `1px solid ${BORDER}`,
        textAlign: 'center',
        background: CARD_BG,
        flex: '1 1 160px',
      }}
    >
      <div
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontFamily: "'Playfair Display', Georgia, serif",
          color: GOLD,
          fontWeight: 700,
          lineHeight: 1,
          marginBottom: '8px',
        }}
      >
        {number}
      </div>
      <div
        style={{
          fontSize: '10px',
          letterSpacing: '2.5px',
          color: 'rgba(255,255,255,0.45)',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
    </div>
  );
}

function PracticeCard({
  number,
  title,
  description,
  areas,
}: {
  number: string;
  title: string;
  description: string;
  areas: string[];
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(201,169,110,0.05)' : CARD_BG,
        border: `1px solid ${hovered ? GOLD : BORDER}`,
        padding: '2.5rem',
        transition: 'all 0.35s ease',
        cursor: 'default',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <div style={{ fontSize: '11px', color: GOLD, letterSpacing: '3px', fontWeight: 600 }}>
        {number}
      </div>
      <div
        style={{
          fontSize: '1.35rem',
          fontFamily: "'Playfair Display', Georgia, serif",
          color: '#fff',
          fontWeight: 600,
          lineHeight: 1.3,
        }}
      >
        {title}
      </div>
      <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
        {description}
      </div>
      <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {areas.map((a) => (
          <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '1px', background: GOLD, flexShrink: 0 }} />
            <span
              style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.5px' }}
            >
              {a}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseCard({
  year,
  title,
  court,
  outcome,
}: {
  year: string;
  title: string;
  court: string;
  outcome: string;
}) {
  return (
    <div
      style={{
        borderTop: `1px solid ${BORDER}`,
        padding: '1.75rem 0',
        display: 'grid',
        gridTemplateColumns: '80px 1fr auto',
        gap: '1.5rem',
        alignItems: 'start',
      }}
    >
      <div style={{ fontSize: '13px', color: GOLD, fontWeight: 600, paddingTop: '2px' }}>
        {year}
      </div>
      <div>
        <div
          style={{
            fontSize: '1rem',
            fontFamily: "'Playfair Display', Georgia, serif",
            color: '#fff',
            fontWeight: 600,
            marginBottom: '4px',
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' }}>
          {court}
        </div>
      </div>
      <div
        style={{
          fontSize: '10px',
          letterSpacing: '1.5px',
          color: GOLD,
          border: `1px solid ${BORDER}`,
          padding: '4px 12px',
          whiteSpace: 'nowrap',
          textTransform: 'uppercase',
        }}
      >
        {outcome}
      </div>
    </div>
  );
}

function TestimonialCard({ quote, name, title }: { quote: string; name: string; title: string }) {
  return (
    <div
      style={{
        background: CARD_BG,
        border: `1px solid ${BORDER}`,
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
      }}
    >
      <div
        style={{
          fontSize: '2.5rem',
          color: GOLD,
          lineHeight: 1,
          opacity: 0.6,
          fontFamily: 'serif',
        }}
      >
        "
      </div>
      <div
        style={{
          fontSize: '15px',
          color: 'rgba(255,255,255,0.7)',
          lineHeight: 1.8,
          fontStyle: 'italic',
        }}
      >
        {quote}
      </div>
      <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: '1rem' }}>
        <div style={{ fontSize: '13px', color: '#fff', fontWeight: 600 }}>{name}</div>
        <div style={{ fontSize: '11px', color: GOLD, letterSpacing: '1px', marginTop: '4px' }}>
          {title}
        </div>
      </div>
    </div>
  );
}

export default function LawyerPortfolio() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    matter: 'Commercial Dispute',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Your inquiry has been received. The Chambers will respond within 24 hours.');
  };

  const practices = [
    {
      number: '01',
      title: 'Constitutional & Public Law',
      description:
        'Representing individuals and institutions in landmark constitutional matters before the Supreme Court and High Courts of India.',
      areas: [
        'Article 32 & 226 Writ Petitions',
        'Fundamental Rights Advocacy',
        'Public Interest Litigation',
        'Presidential Reference Opinions',
      ],
    },
    {
      number: '02',
      title: 'Corporate & Commercial Law',
      description:
        "End-to-end legal counsel for India's most complex corporate transactions, regulatory challenges, and M&A disputes.",
      areas: [
        'Mergers & Acquisitions',
        'SEBI & RBI Regulatory',
        'NCLT / NCLAT Representation',
        'Corporate Restructuring',
      ],
    },
    {
      number: '03',
      title: 'International Arbitration',
      description:
        'Securing decisive outcomes in high-value international commercial arbitrations under ICC, SIAC, and UNCITRAL rules.',
      areas: [
        'ICC & SIAC Proceedings',
        'Investment Treaty Arbitration',
        'Cross-border Enforcement',
        'Emergency Arbitrator Applications',
      ],
    },
    {
      number: '04',
      title: 'Criminal & White-Collar Defence',
      description:
        'Vigorous, strategic defence in complex economic offences, regulatory investigations, and high-profile criminal trials.',
      areas: [
        'CBI & ED Investigations',
        'Anti-Money Laundering Defence',
        'PMLA & FEMA Matters',
        'Bail & Anticipatory Bail',
      ],
    },
  ];

  const cases = [
    {
      year: '2024',
      title: 'Union of India v. Reliance Infrastructure Ltd.',
      court: 'Supreme Court of India',
      outcome: 'Prevailed',
    },
    {
      year: '2023',
      title: 'In Re: Fundamental Right to Privacy — PIL',
      court: 'Constitution Bench (9-J)',
      outcome: 'Landmark',
    },
    {
      year: '2022',
      title: 'HDFC Asset Management — SEBI Investigation',
      court: 'Securities Appellate Tribunal',
      outcome: 'Acquitted',
    },
    {
      year: '2021',
      title: 'Cross-Border M&A Arbitration — Singapore Seat',
      court: 'SIAC (ICC Rules)',
      outcome: 'Awarded',
    },
    {
      year: '2020',
      title: 'State of Maharashtra v. Sharma & Co.',
      court: 'Bombay High Court',
      outcome: 'Prevailed',
    },
  ];

  const testimonials = [
    {
      quote:
        "Arjun's grasp of constitutional nuance is unparalleled. He turned what seemed like an unwinnable PIL into a landmark Supreme Court judgment that changed policy for millions.",
      name: 'Dr. Meera Krishnaswamy',
      title: 'Former Secretary, Ministry of Law & Justice',
    },
    {
      quote:
        'In fifteen years of complex M&A transactions, I have never encountered a counsel who combines commercial acuity with legal precision the way Arjun does. An absolute force in the courtroom.',
      name: 'Rahul Singhania',
      title: 'Managing Director, Apex Capital Advisors',
    },
    {
      quote:
        'Our SIAC arbitration involved opposing counsel from three continents. Arjun commanded the proceedings with a quiet authority that ultimately secured a full award in our favour.',
      name: 'Priya Venkataraman',
      title: 'General Counsel, TechNova Global Ltd.',
    },
  ];

  const awards = [
    { label: 'Chambers & Partners', value: 'Band 1', sub: 'Constitutional Law · 2024' },
    { label: 'Legal 500 Asia Pacific', value: 'Tier 1', sub: 'Dispute Resolution · 2023' },
    { label: 'IFLR1000', value: 'Highly Regarded', sub: 'Capital Markets · 2023' },
    { label: "Who's Who Legal", value: 'Global Leader', sub: 'Arbitration · 2022' },
  ];

  const credentials = [
    'Advocate on Record — Supreme Court of India',
    "Barrister-at-Law — Lincoln's Inn, London",
    'NLSIU Bangalore — B.A. LL.B. (Hons.) — Gold Medalist',
    'Senior Advocate — Bar Council of Delhi',
  ];

  return (
    <>
      <style jsx global>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: ${DARK_BG}; color: #fff; font-family: 'Inter', system-ui, sans-serif; overflow-x: hidden; }
        ::selection { background: rgba(201,169,110,0.3); color: #fff; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-1 { animation: fadeUp 1s ease 0.2s both; }
        .anim-2 { animation: fadeUp 1s ease 0.5s both; }
        .anim-3 { animation: fadeUp 1s ease 0.7s both; }
        .anim-4 { animation: fadeUp 1s ease 0.9s both; }
      `}</style>

      <div style={{ background: DARK_BG, minHeight: '100vh', color: '#fff' }}>
        <Navbar />

        {/* HERO */}
        <section
          ref={heroRef}
          style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 2rem',
            overflow: 'hidden',
          }}
        >
          <ThreeBackground />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '1px',
              background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
            }}
          />

          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              width: '100%',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <div
              className="anim-2"
              style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '2rem' }}
            >
              <div style={{ width: '40px', height: '1px', background: GOLD }} />
              <span
                style={{
                  fontSize: '11px',
                  letterSpacing: '4px',
                  color: GOLD,
                  textTransform: 'uppercase',
                  fontWeight: 500,
                }}
              >
                Senior Advocate · Supreme Court of India
              </span>
            </div>

            <h1
              className="anim-1"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(3rem, 9vw, 8rem)',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-1px',
                color: '#fff',
                marginBottom: '1.5rem',
                maxWidth: '800px',
              }}
            >
              Arjun
              <br />
              <span style={{ color: GOLD }}>Malhotra</span>
            </h1>

            <p
              className="anim-2"
              style={{
                fontSize: 'clamp(15px, 2vw, 18px)',
                color: 'rgba(255,255,255,0.55)',
                maxWidth: '520px',
                lineHeight: 1.8,
                marginBottom: '3rem',
              }}
            >
              Two decades commanding the highest courts of India. Specialising in constitutional
              law, complex commercial disputes, and international arbitration.
            </p>

            <div
              className="anim-3"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '4.5rem' }}
            >
              <a
                href="#contact"
                style={{
                  background: GOLD,
                  color: '#07070F',
                  padding: '16px 40px',
                  fontSize: '12px',
                  letterSpacing: '2.5px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = GOLD_LIGHT;
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = GOLD;
                }}
              >
                Request Consultation
              </a>
              <a
                href="#expertise"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: 'rgba(255,255,255,0.75)',
                  padding: '16px 40px',
                  fontSize: '12px',
                  letterSpacing: '2.5px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  const el = e.target as HTMLElement;
                  el.style.borderColor = GOLD;
                  el.style.color = GOLD;
                }}
                onMouseLeave={(e) => {
                  const el = e.target as HTMLElement;
                  el.style.borderColor = 'rgba(255,255,255,0.2)';
                  el.style.color = 'rgba(255,255,255,0.75)';
                }}
              >
                View Practice Areas
              </a>
            </div>

            <div className="anim-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '0' }}>
              {[
                { number: '24+', label: 'Years in Practice' },
                { number: '500+', label: 'Cases Argued' },
                { number: '94%', label: 'Success Rate' },
                { number: '12k Cr+', label: 'Value Represented' },
              ].map((s) => (
                <StatCard key={s.label} number={s.number} label={s.label} />
              ))}
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '1px',
              background: `linear-gradient(90deg, transparent, ${BORDER}, transparent)`,
            }}
          />
        </section>

        {/* ABOUT */}
        <section style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '5rem',
              alignItems: 'center',
            }}
          >
            <div>
              <Divider />
              <div
                style={{
                  fontSize: '10px',
                  letterSpacing: '4px',
                  color: GOLD,
                  textTransform: 'uppercase',
                  marginBottom: '1.5rem',
                }}
              >
                About the Chambers
              </div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.15,
                  marginBottom: '1.5rem',
                }}
              >
                A Legacy of
                <br />
                <span style={{ color: GOLD }}>Fearless Advocacy</span>
              </h2>
              <p
                style={{
                  fontSize: '15px',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.85,
                  marginBottom: '1.5rem',
                }}
              >
                Enrolled as an Advocate on Record at the Supreme Court of India, Arjun Malhotra has
                appeared in over 500 matters across apex courts, High Courts, and international
                arbitral tribunals. His practice is defined by intellectual rigour, strategic
                foresight, and an unflinching commitment to justice.
              </p>
              <p
                style={{
                  fontSize: '15px',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.85,
                  marginBottom: '2.5rem',
                }}
              >
                A graduate of the National Law School of India University (NLSIU), Bangalore, and a
                Barrister-at-Law from the Honourable Society of Lincoln Inn, London, he brings a
                uniquely global perspective to Indian jurisprudence.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {credentials.map((item) => (
                  <div
                    key={item}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}
                  >
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        background: GOLD,
                        flexShrink: 0,
                        marginTop: '6px',
                      }}
                    />
                    <span
                      style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <div
                style={{
                  width: '100%',
                  aspectRatio: '3/4',
                  background: `linear-gradient(135deg, ${CARD_BG} 0%, #121220 100%)`,
                  border: `1px solid ${BORDER}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{ position: 'absolute', inset: '24px', border: `1px solid ${BORDER}` }}
                />
                <div style={{ textAlign: 'center', zIndex: 1, padding: '2rem' }}>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '5rem',
                      color: GOLD,
                      opacity: 0.15,
                      fontWeight: 900,
                      lineHeight: 1,
                      marginBottom: '1rem',
                    }}
                  >
                    AM
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      letterSpacing: '4px',
                      color: GOLD,
                      textTransform: 'uppercase',
                    }}
                  >
                    Chambers of
                  </div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.5rem',
                      color: '#fff',
                      fontWeight: 600,
                      marginTop: '8px',
                    }}
                  >
                    Arjun Malhotra
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: '2px',
                      marginTop: '6px',
                    }}
                  >
                    Est. 2001 · New Delhi
                  </div>
                  <div
                    style={{
                      marginTop: '2rem',
                      padding: '1rem',
                      background: 'rgba(201,169,110,0.06)',
                      border: `1px solid ${BORDER}`,
                      fontSize: '12px',
                      color: 'rgba(255,255,255,0.45)',
                      fontStyle: 'italic',
                      lineHeight: 1.6,
                    }}
                  >
                    "Fiat justitia ruat caelum"
                    <br />
                    <span style={{ fontSize: '10px', color: GOLD, letterSpacing: '1px' }}>
                      Let justice be done, though the heavens fall.
                    </span>
                  </div>
                </div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  width: '30px',
                  height: '30px',
                  border: `1px solid ${GOLD}`,
                  borderLeft: 'none',
                  borderBottom: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: '-8px',
                  width: '30px',
                  height: '30px',
                  border: `1px solid ${GOLD}`,
                  borderRight: 'none',
                  borderTop: 'none',
                }}
              />
            </div>
          </div>
        </section>

        {/* EXPERTISE */}
        <section
          id="expertise"
          style={{
            background: '#09090F',
            borderTop: `1px solid ${BORDER}`,
            borderBottom: `1px solid ${BORDER}`,
            padding: '8rem 2rem',
          }}
        >
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '5rem' }}>
              <Divider />
              <div
                style={{
                  fontSize: '10px',
                  letterSpacing: '4px',
                  color: GOLD,
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                Practice Areas
              </div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.15,
                }}
              >
                Areas of Excellence
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5px',
                background: BORDER,
              }}
            >
              {practices.map((p) => (
                <div key={p.number} style={{ background: '#09090F' }}>
                  <PracticeCard {...p} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NOTABLE CASES */}
        <section id="cases" style={{ padding: '8rem 2rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '5rem',
                alignItems: 'start',
              }}
            >
              <div style={{ position: 'sticky', top: '100px' }}>
                <Divider />
                <div
                  style={{
                    fontSize: '10px',
                    letterSpacing: '4px',
                    color: GOLD,
                    textTransform: 'uppercase',
                    marginBottom: '1rem',
                  }}
                >
                  Notable Matters
                </div>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 700,
                    color: '#fff',
                    lineHeight: 1.15,
                    marginBottom: '1.5rem',
                  }}
                >
                  Landmark
                  <br />
                  <span style={{ color: GOLD }}>Victories</span>
                </h2>
                <p
                  style={{
                    fontSize: '14px',
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.8,
                    maxWidth: '300px',
                  }}
                >
                  A selection of precedent-setting matters demonstrating breadth of expertise across
                  the Indian legal landscape.
                </p>
              </div>

              <div>
                {cases.map((c) => (
                  <CaseCard key={c.title} {...c} />
                ))}
                <div
                  style={{
                    borderTop: `1px solid ${BORDER}`,
                    paddingTop: '2rem',
                    marginTop: '0.5rem',
                  }}
                >
                  <a
                    href="#contact"
                    style={{
                      fontSize: '12px',
                      color: GOLD,
                      letterSpacing: '2px',
                      textDecoration: 'none',
                      textTransform: 'uppercase',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <span>Request Full Case Portfolio</span>
                    <span>&#8594;</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RECOGNITION */}
        <section
          id="recognition"
          style={{
            background: '#09090F',
            borderTop: `1px solid ${BORDER}`,
            borderBottom: `1px solid ${BORDER}`,
            padding: '8rem 2rem',
          }}
        >
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
                <Divider />
              </div>
              <div
                style={{
                  fontSize: '10px',
                  letterSpacing: '4px',
                  color: GOLD,
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                Recognition & Honours
              </div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.15,
                }}
              >
                Acclaimed by Peers & Institutions
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1px',
                background: BORDER,
                marginBottom: '6rem',
              }}
            >
              {awards.map((award) => (
                <div
                  key={award.label}
                  style={{
                    background: '#09090F',
                    padding: '2.5rem 2rem',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.5rem',
                      color: GOLD,
                      fontWeight: 700,
                    }}
                  >
                    {award.value}
                  </div>
                  <div style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>
                    {award.label}
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: '1px',
                    }}
                  >
                    {award.sub}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {testimonials.map((t) => (
                <TestimonialCard key={t.name} {...t} />
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: '8rem 2rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '5rem',
                alignItems: 'start',
              }}
            >
              <div>
                <Divider />
                <div
                  style={{
                    fontSize: '10px',
                    letterSpacing: '4px',
                    color: GOLD,
                    textTransform: 'uppercase',
                    marginBottom: '1rem',
                  }}
                >
                  Get in Touch
                </div>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 700,
                    color: '#fff',
                    lineHeight: 1.15,
                    marginBottom: '1.5rem',
                  }}
                >
                  Retain Counsel.
                  <br />
                  <span style={{ color: GOLD }}>Begin Your Case.</span>
                </h2>
                <p
                  style={{
                    fontSize: '15px',
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.8,
                    marginBottom: '3rem',
                  }}
                >
                  All inquiries are treated with absolute confidentiality. Initial consultations are
                  available in person at Chambers or via a secure video conference.
                </p>

                {[
                  { label: 'Email', value: 'chamber@adv-malhotra.in' },
                  { label: 'Phone', value: '+91 11 4050 7890' },
                  { label: 'Chambers', value: '14, Bhagwan Das Road, New Delhi - 110 001' },
                  { label: 'Hours', value: 'Mon - Sat, 10:00 AM - 6:00 PM IST' },
                ].map((info) => (
                  <div
                    key={info.label}
                    style={{
                      display: 'flex',
                      gap: '1.5rem',
                      marginBottom: '1.5rem',
                      paddingBottom: '1.5rem',
                      borderBottom: `1px solid ${BORDER}`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: '10px',
                        letterSpacing: '2px',
                        color: GOLD,
                        textTransform: 'uppercase',
                        minWidth: '60px',
                        paddingTop: '2px',
                      }}
                    >
                      {info.label}
                    </div>
                    <div
                      style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}
                    >
                      {info.value}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: CARD_BG,
                  border: `1px solid ${BORDER}`,
                  padding: '3rem',
                }}
              >
                <div
                  style={{
                    fontSize: '11px',
                    letterSpacing: '3px',
                    color: GOLD,
                    textTransform: 'uppercase',
                    marginBottom: '2rem',
                    fontWeight: 600,
                  }}
                >
                  Consultation Request
                </div>

                <form
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                >
                  {[
                    {
                      label: 'Full Name',
                      key: 'name',
                      type: 'text',
                      placeholder: 'Your full name',
                    },
                    {
                      label: 'Email Address',
                      key: 'email',
                      type: 'email',
                      placeholder: 'your@email.com',
                    },
                  ].map((field) => (
                    <div key={field.key}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '10px',
                          letterSpacing: '2px',
                          color: 'rgba(255,255,255,0.4)',
                          textTransform: 'uppercase',
                          marginBottom: '8px',
                        }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        value={formData[field.key as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        style={{
                          width: '100%',
                          background: '#07070F',
                          border: `1px solid ${BORDER}`,
                          color: '#fff',
                          fontSize: '14px',
                          padding: '12px 16px',
                          outline: 'none',
                          fontFamily: 'inherit',
                        }}
                        onFocus={(e) => {
                          (e.target as HTMLElement).style.borderColor = GOLD;
                        }}
                        onBlur={(e) => {
                          (e.target as HTMLElement).style.borderColor = BORDER;
                        }}
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '10px',
                        letterSpacing: '2px',
                        color: 'rgba(255,255,255,0.4)',
                        textTransform: 'uppercase',
                        marginBottom: '8px',
                      }}
                    >
                      Nature of Matter
                    </label>
                    <select
                      value={formData.matter}
                      onChange={(e) => setFormData({ ...formData, matter: e.target.value })}
                      style={{
                        width: '100%',
                        background: '#07070F',
                        border: `1px solid ${BORDER}`,
                        color: '#fff',
                        fontSize: '14px',
                        padding: '12px 16px',
                        outline: 'none',
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                      }}
                    >
                      {[
                        'Commercial Dispute',
                        'Constitutional Matter',
                        'International Arbitration',
                        'Criminal Defence',
                        'Corporate Advisory',
                      ].map((o) => (
                        <option key={o} value={o} style={{ background: '#07070F' }}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '10px',
                        letterSpacing: '2px',
                        color: 'rgba(255,255,255,0.4)',
                        textTransform: 'uppercase',
                        marginBottom: '8px',
                      }}
                    >
                      Brief Description
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your legal matter and any urgency..."
                      rows={5}
                      style={{
                        width: '100%',
                        background: '#07070F',
                        border: `1px solid ${BORDER}`,
                        color: '#fff',
                        fontSize: '14px',
                        padding: '12px 16px',
                        outline: 'none',
                        fontFamily: 'inherit',
                        resize: 'vertical',
                      }}
                      onFocus={(e) => {
                        (e.target as HTMLElement).style.borderColor = GOLD;
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLElement).style.borderColor = BORDER;
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      background: GOLD,
                      color: '#07070F',
                      border: 'none',
                      padding: '16px',
                      fontSize: '11px',
                      letterSpacing: '3px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.background = GOLD_LIGHT;
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.background = GOLD;
                    }}
                  >
                    Submit Inquiry
                  </button>

                  <p
                    style={{
                      fontSize: '11px',
                      color: 'rgba(255,255,255,0.3)',
                      textAlign: 'center',
                      lineHeight: 1.6,
                    }}
                  >
                    All communications are strictly privileged and confidential under the Advocates
                    Act, 1961.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          style={{
            borderTop: `1px solid ${BORDER}`,
            background: '#050508',
            padding: '3rem 2rem',
          }}
        >
          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1.5rem',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.1rem',
                  color: GOLD,
                  fontWeight: 600,
                }}
              >
                Arjun Malhotra
              </div>
              <div
                style={{
                  fontSize: '10px',
                  color: 'rgba(255,255,255,0.35)',
                  letterSpacing: '2px',
                  marginTop: '4px',
                }}
              >
                SENIOR ADVOCATE · SUPREME COURT OF INDIA
              </div>
            </div>
            <div
              style={{
                fontSize: '11px',
                color: 'rgba(255,255,255,0.25)',
                textAlign: 'center',
                lineHeight: 1.7,
              }}
            >
              &copy; 2026 Chambers of Arjun Malhotra. All rights reserved.
              <br />
              Bar Council of Delhi · Enrolment No. D/2001/XXXX · Advocate on Record No. AOR/XXXX
            </div>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {['Disclaimer', 'Privacy Policy', 'Bar Council Rules'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    fontSize: '11px',
                    color: 'rgba(255,255,255,0.35)',
                    textDecoration: 'none',
                    letterSpacing: '0.5px',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = GOLD;
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.35)';
                  }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
