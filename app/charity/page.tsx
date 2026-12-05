'use client';

import { useState } from 'react';
import Link from 'next/link';
import BackButton from '@/components/BackButton';
import { Globe, Heart, ShieldCheck, Zap, Sparkles, FileText, Bot, Users, Lock, Clock } from 'lucide-react';
import { ROOM_THEMES, type RoomTheme } from '@/moodthemes';

export default function CharityPage() {
  const [roomTheme, setRoomTheme] = useState<RoomTheme>('celestial');
  const currentTheme = ROOM_THEMES[roomTheme];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--echo-bg)',
        color: 'var(--echo-text)',
        position: 'relative',
        overflowX: 'hidden',
        transition: 'background-color 0.5s ease',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Dynamic Ambient Background Glows */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: currentTheme.bgGrad,
          pointerEvents: 'none',
          transition: 'background 1s ease',
          zIndex: 0,
        }}
      />

      <style>{`
        .charity-header {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--echo-border);
          background: var(--echo-surface);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          position: sticky;
          top: 0;
          z-index: 50;
        }

        .charity-header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .charity-theme-selector {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--echo-surface-2);
          padding: 0.35rem 0.5rem;
          borderRadius: 999px;
          border: 1px solid var(--echo-border);
        }

        @media (max-width: 640px) {
          .charity-header {
            flex-direction: column;
            align-items: center;
            padding: 0.75rem 1rem;
            gap: 0.75rem;
          }

          .charity-header-left {
            width: 100%;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
          }

          .charity-back-container {
            display: none !important;
          }

          .charity-header-left a {
            justify-content: center;
            width: 100%;
          }

          .charity-theme-selector {
            display: flex !important;
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* Header */}
      <header className="charity-header">
        <div className="charity-header-left">
          <div className="charity-back-container">
            <BackButton />
          </div>
          <Link href="/" className="hide-desktop" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 4px 15px ${currentTheme.glow}`,
              }}
            >
              <Globe size={18} style={{ color: '#fff' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontWeight: '800', fontSize: '1.125rem', letterSpacing: '-0.01em', color: 'var(--echo-text)', lineHeight: '1.2' }}>
                ECHO Mission
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--echo-text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', lineHeight: '1.2', marginTop: '0.15rem' }}>
                <span className="status-dot online" style={{ width: '6px', height: '6px' }} />
                <span>Global Wellbeing Support</span>
              </div>
            </div>
          </Link>
        </div>

        <div className="charity-theme-selector" style={{ borderRadius: '999px' }}>
          <span style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--echo-text-muted)', paddingLeft: '0.5rem' }} className="hide-mobile">
            Mood:
          </span>
          {(Object.keys(ROOM_THEMES) as RoomTheme[]).map(key => {
            const t = ROOM_THEMES[key];
            const isSelected = roomTheme === key;
            const isExtra = key === 'ocean' || key === 'aurora';
            return (
              <button
                key={key}
                onClick={() => setRoomTheme(key)}
                className={isExtra ? 'hide-mobile' : ''}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '999px',
                  border: 'none',
                  background: isSelected ? t.primary : 'transparent',
                  color: isSelected ? '#fff' : 'var(--echo-text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: isSelected ? '700' : '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {t.name.split(' ')[0]} {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Container */}
      <main style={{ flex: 1, padding: '3.5rem 1.5rem', maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>

        {/* Hero Section */}
        <div className="glass" style={{
          padding: 'clamp(1.75rem, 4vw, 3rem) clamp(1.25rem, 4vw, 2.5rem)', borderRadius: '28px',
          border: '1px solid var(--echo-border)', background: 'var(--echo-surface)',
          boxShadow: `0 25px 60px rgba(0,0,0,0.12), 0 0 40px ${currentTheme.glow}`,
          marginBottom: '3.5rem', position: 'relative', overflow: 'hidden',
          textAlign: 'center'
        }}>
          <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '220px', height: '220px', background: `radial-gradient(circle, ${currentTheme.primary} 0%, transparent 70%)`, opacity: 0.12, filter: 'blur(35px)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.35rem 0.875rem',
                borderRadius: '999px',
                background: 'var(--echo-surface-2)',
                color: currentTheme.primary,
                fontSize: '0.75rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1rem',
                border: `1px solid ${currentTheme.primary}30`
              }}
            >
              <Sparkles size={13} />
              <span>Open-Access Mental Healthcare Mission</span>
            </div>

            <h1 style={{
              fontSize: 'clamp(1.75rem, 4.5vw, 2.75rem)',
              fontWeight: '900',
              lineHeight: '1.15',
              letterSpacing: '-0.03em',
              marginBottom: '1.15rem',
              color: 'var(--echo-text)'
            }}>
              Our <span
                key={roomTheme}
                style={{
                  background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent'
                }}
              >
                Mission
              </span> for Accessible Healing
            </h1>

            <p style={{
              fontSize: 'clamp(0.95rem, 3vw, 1.15rem)',
              color: 'var(--echo-text-muted)',
              lineHeight: '1.7',
              maxWidth: '760px',
              margin: '0 auto 2rem'
            }}>
              At ECHO, we believe compassionate mental healthcare is a fundamental human right not a luxury. Every contribution keeps our entire sanctuary free for patients worldwide: from 24/7 AI companions and peer volunteer listeners to verified doctor consultations, digitally signed prescriptions, and guided recovery plans.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              {[
                { icon: <Heart size={14} />, label: '100% Free for Patients' },
                { icon: <Lock size={14} />, label: 'Strict Email & PII Privacy' },
                { icon: <ShieldCheck size={14} />, label: 'AI-Moderated Safe Space' },
              ].map(pill => (
                <div
                  key={pill.label}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '999px',
                    background: 'var(--echo-surface-2)',
                    border: '1px solid var(--echo-border)',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    color: 'var(--echo-text)',
                  }}
                >
                  <span style={{ color: currentTheme.primary, display: 'inline-flex' }}>{pill.icon}</span>
                  <span>{pill.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          {/* Card 1: Our Mission */}
          <div
            className="glass"
            style={{
              padding: '2.5rem 2rem',
              borderRadius: '28px',
              border: '1px solid var(--echo-border)',
              background: 'var(--echo-surface)',
              boxShadow: `0 15px 35px rgba(0, 0, 0, 0.1), 0 0 20px ${currentTheme.glow}`,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(90deg, ${currentTheme.primary}, ${currentTheme.secondary})` }} />

            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: `${currentTheme.primary}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
              color: currentTheme.primary
            }}>
              <Heart size={28} />
            </div>

            <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--echo-text)' }}>What We Stand For</h2>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: 'var(--echo-text-muted)',
              lineHeight: '1.7',
            }}>
              <li style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: currentTheme.primary, fontWeight: 'bold' }}>✓</span>
                <span><strong style={{ color: 'var(--echo-text)' }}>Zero-Cost Care Access</strong>: Anyone can speak with an AI companion, connect with peer volunteers, or consult verified doctors without paywalls.</span>
              </li>
              <li style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: currentTheme.primary, fontWeight: 'bold' }}>✓</span>
                <span><strong style={{ color: 'var(--echo-text)' }}>Digital Telehealth Prescriptions</strong>: Doctors issue signed prescriptions on official Echo letterhead directly to patient chats with zero consultation fees.</span>
              </li>
              <li style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: currentTheme.primary, fontWeight: 'bold' }}>✓</span>
                <span><strong style={{ color: 'var(--echo-text)' }}>Confidentiality First</strong>: Patient email addresses remain strictly masked from helpers, ensuring true anonymity throughout treatment and task tracking.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: currentTheme.primary, fontWeight: 'bold' }}>✓</span>
                <span><strong style={{ color: 'var(--echo-text)' }}>Proactive Safety Guardrails</strong>: Real-time AI moderation protects every conversation with automated enforcement against harmful behavior.</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Why ECHO is Needed */}
          <div
            className="glass"
            style={{
              padding: '2.5rem 2rem',
              borderRadius: '28px',
              border: '1px solid var(--echo-border)',
              background: 'var(--echo-surface)',
              boxShadow: `0 15px 35px rgba(0, 0, 0, 0.1), 0 0 20px ${currentTheme.glow}`,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(90deg, ${currentTheme.secondary}, ${currentTheme.primary})` }} />

            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: `${currentTheme.secondary}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
              color: currentTheme.secondary
            }}>
              <ShieldCheck size={28} />
            </div>

            <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--echo-text)' }}>Why Your Support Matters</h2>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: 'var(--echo-text-muted)',
              lineHeight: '1.7',
            }}>
              <li style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: currentTheme.secondary, fontWeight: 'bold' }}>✦</span>
                <span><strong style={{ color: 'var(--echo-text)' }}>Removing Cost Barriers</strong>: Traditional therapy and clinical consultations price out millions who urgently need compassionate care.</span>
              </li>
              <li style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: currentTheme.secondary, fontWeight: 'bold' }}>✦</span>
                <span><strong style={{ color: 'var(--echo-text)' }}>No Months-Long Waitlists</strong>: Live presence tracking connects users to active helpers right away alongside 24/7 AI grounding.</span>
              </li>
              <li style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: currentTheme.secondary, fontWeight: 'bold' }}>✦</span>
                <span><strong style={{ color: 'var(--echo-text)' }}>Overcoming Social Stigma</strong>: Privacy-safe accounts and anonymous community reflections let people seek help without fear of judgment.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: currentTheme.secondary, fontWeight: 'bold' }}>✦</span>
                <span><strong style={{ color: 'var(--echo-text)' }}>Care Through Every Hour</strong>: Mental distress does not follow clinic schedules, ECHO remains open through late-night crises.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Where Contributions Go */}
        <div style={{ marginBottom: '4.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2rem)', fontWeight: '900', color: 'var(--echo-text)', marginBottom: '0.6rem', letterSpacing: '-0.02em' }}>
              How Your Contribution Sustains ECHO
            </h2>
            <p style={{ color: 'var(--echo-text-muted)', maxWidth: '620px', margin: '0 auto', fontSize: '0.975rem', lineHeight: '1.6' }}>
              Support directly powers the cloud infrastructure, clinical tools, and safety systems that keep help free for every user.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {[
              {
                icon: <Bot size={22} />,
                title: '24/7 AI & Safety Engines',
                desc: 'Funds Echo conversational companions, Echo workout generation, and real-time 3-strike chat moderation.',
              },
              {
                icon: <FileText size={22} />,
                title: 'Telehealth & Prescriptions',
                desc: 'Supports verified doctor consultations, signed PDF prescription generation, and structured patient care tasks.',
              },
              {
                icon: <Clock size={22} />,
                title: 'Live Presence & Messaging',
                desc: 'Maintains sub-second Redis presence tracking, secure chat storage, and responsive community spaces.',
              },
              {
                icon: <Users size={22} />,
                title: 'Community & Sanctuary Media',
                desc: 'Sustains cloud media streaming, calming audio discourses, facial mood analytics, and relaxation experiences.',
              },
            ].map(item => (
              <div
                key={item.title}
                className="glass"
                style={{
                  padding: '1.75rem 1.5rem',
                  borderRadius: '22px',
                  border: '1px solid var(--echo-border)',
                  background: 'var(--echo-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: `${currentTheme.primary}15`,
                  color: currentTheme.primary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--echo-text)', margin: 0 }}>{item.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--echo-text-muted)', lineHeight: '1.6', margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Donation Scan Area */}
        <div
          className="glass"
          style={{
            textAlign: 'center',
            padding: 'clamp(2.25rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 2rem)',
            background: 'var(--echo-surface)',
            border: '1px solid var(--echo-border)',
            maxWidth: '720px',
            margin: '0 auto',
            borderRadius: '32px',
            boxShadow: `0 20px 50px rgba(0, 0, 0, 0.15), 0 0 30px ${currentTheme.glow}`,
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '150px', height: '150px', background: `radial-gradient(circle, ${currentTheme.primary} 0%, transparent 70%)`, opacity: 0.15, filter: 'blur(20px)' }} />

          <h3 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '1rem', color: 'var(--echo-text)', letterSpacing: '-0.01em' }}>
            Support Our <span
              key={roomTheme}
              style={{
                background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent'
              }}
            >
              Cause
            </span>
          </h3>

          <p style={{ color: 'var(--echo-text-muted)', marginBottom: '2.25rem', lineHeight: '1.65', fontSize: '1rem', maxWidth: '520px', margin: '0 auto 2.25rem' }}>
            Every contribution no matter the size helps keep AI support, verified clinical consultations, and community wellness tools 100% free for those who need them most.
          </p>

          <div style={{
            background: 'white',
            padding: '1.25rem',
            borderRadius: '24px',
            display: 'inline-block',
            boxShadow: '0 20px 45px rgba(0,0,0,0.2)',
            marginBottom: '2rem',
            transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            cursor: 'pointer'
          }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.06) rotate(1.5deg)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/qr.jpg"
              alt="Donation QR Code"
              style={{ width: '220px', height: '220px', borderRadius: '12px', display: 'block' }}
            />
          </div>

          <div style={{ fontSize: '0.875rem', color: 'var(--echo-text-muted)', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <Zap size={14} style={{ color: currentTheme.primary }} />
            <span>Scan with any UPI / payment app • Direct Platform Sustainability</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        padding: '3rem 1.5rem',
        borderTop: '1px solid var(--echo-border)',
        textAlign: 'center',
        color: 'var(--echo-text-muted)',
        fontSize: '0.875rem',
        background: 'var(--echo-surface)',
        backdropFilter: 'blur(10px)',
        marginTop: '5rem',
        position: 'relative',
        zIndex: 1
      }}>
        <p>© 2026 ECHO Mental Health Platform. Supporting global wellbeing. 💜</p>
      </footer>
    </div>
  );
}

