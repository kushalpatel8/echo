'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import BackButton from '@/components/BackButton';
import ThemeToggle from '@/components/ThemeToggle';
import { MessageSquare, Mic, Sparkles, ArrowRight, ShieldCheck, Clock, Heart } from 'lucide-react';

export default function AICompanionSelectorPage() {
  const [userName, setUserName] = useState<string>('friend');

  useEffect(() => {
    fetch('/api/users/me')
      .then(r => r.json())
      .then(d => {
        if (d.user?.name) {
          setUserName(d.user.name.split(' ')[0]);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--echo-bg)', color: 'var(--echo-text)', position: 'relative', overflowX: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Ambient Background Glow */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'radial-gradient(ellipse at top right, rgba(124, 58, 237, 0.14) 0%, transparent 55%), radial-gradient(ellipse at bottom left, rgba(6, 182, 212, 0.1) 0%, transparent 55%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Header */}
      <header style={{
        padding: '1rem 1.5rem',
        borderBottom: '1px solid var(--echo-border)',
        background: 'var(--echo-surface)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <BackButton />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem' }}>
              🤖
            </div>
            <div>
              <div style={{ fontWeight: '800', fontSize: '1.05rem', lineHeight: 1.2 }}>ECHO AI Companion</div>
              <div style={{ fontSize: '0.72rem', color: '#22c55e', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span className="status-dot online" style={{ width: '6px', height: '6px' }} />
                <span>24/7 Empathetic Support</span>
              </div>
            </div>
          </div>
        </div>

        <ThemeToggle />
      </header>

      {/* Main Mode Selection */}
      <main style={{
        flex: 1,
        position: 'relative',
        zIndex: 1,
        maxWidth: '980px',
        width: '100%',
        margin: '0 auto',
        padding: '3.5rem 1.5rem 5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3.25rem' }} className="animate-fade-in-up">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.4rem 1rem',
            borderRadius: '999px',
            background: 'var(--echo-primary-low)',
            border: '1px solid var(--echo-border)',
            color: 'var(--echo-primary-light)',
            fontSize: '0.78rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            marginBottom: '1.25rem',
          }}>
            <Sparkles size={14} />
            <span>Choose Your Experience</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(1.85rem, 5vw, 3rem)',
            fontWeight: '900',
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            marginBottom: '1rem',
          }}>
            Hi <span className="gradient-text">{userName}</span>, how would you like to talk today?
          </h1>

          <p style={{
            fontSize: 'clamp(0.95rem, 2.5vw, 1.125rem)',
            color: 'var(--echo-text-muted)',
            maxWidth: '620px',
            margin: '0 auto',
            lineHeight: 1.65,
          }}>
            Choose between a quiet text chat or an interactive live voice conversation. Both spaces are private, supportive, and available anytime.
          </p>
        </div>

        {/* Two Option Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '2rem',
          marginBottom: '2.75rem',
        }}>
          {/* Option 1: Chat Interaction */}
          <Link href="/companion/chat" style={{ textDecoration: 'none' }}>
            <div
              className="glass-panel echo-card"
              style={{
                padding: '2.5rem 2.25rem',
                borderRadius: '28px',
                border: '1px solid var(--echo-border)',
                background: 'var(--echo-surface)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.75rem',
                cursor: 'pointer',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: 'rgba(124, 58, 237, 0.14)',
                    border: '1px solid rgba(124, 58, 237, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#a78bfa',
                  }}>
                    <MessageSquare size={30} />
                  </div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    background: 'rgba(124, 58, 237, 0.12)',
                    color: '#a78bfa',
                    border: '1px solid rgba(124, 58, 237, 0.25)',
                  }}>
                    Text &amp; Read-Aloud
                  </span>
                </div>

                <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--echo-text)', marginBottom: '0.75rem' }}>
                  Chat Interaction
                </h2>
                <p style={{ color: 'var(--echo-text-muted)', lineHeight: 1.65, fontSize: '0.95rem', margin: 0 }}>
                  Write at your own pace in a calm, distraction-free messaging space. Includes quick prompts, optional voice playback, and microphone dictation.
                </p>
              </div>

              <div style={{
                paddingTop: '1.15rem',
                borderTop: '1px solid var(--echo-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: '700',
                fontSize: '0.95rem',
                color: '#a78bfa',
              }}>
                <span>Start Chat Session</span>
                <ArrowRight size={18} />
              </div>
            </div>
          </Link>

          {/* Option 2: Voice Interaction */}
          <Link href="/companion/voice" style={{ textDecoration: 'none' }}>
            <div
              className="glass-panel echo-card"
              style={{
                padding: '2.5rem 2.25rem',
                borderRadius: '28px',
                border: '1px solid var(--echo-border)',
                background: 'var(--echo-surface)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.75rem',
                cursor: 'pointer',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: 'rgba(6, 182, 212, 0.14)',
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#22d3ee',
                  }}>
                    <Mic size={30} />
                  </div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    background: 'rgba(6, 182, 212, 0.12)',
                    color: '#22d3ee',
                    border: '1px solid rgba(6, 182, 212, 0.25)',
                  }}>
                    Live Voice Mode
                  </span>
                </div>

                <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--echo-text)', marginBottom: '0.75rem' }}>
                  Voice Interaction
                </h2>
                <p style={{ color: 'var(--echo-text-muted)', lineHeight: 1.65, fontSize: '0.95rem', margin: 0 }}>
                  Have a natural, hands-free spoken conversation with Echo. Tap the glowing voice orb to speak aloud and hear Echo respond gently in real time.
                </p>
              </div>

              <div style={{
                paddingTop: '1.15rem',
                borderTop: '1px solid var(--echo-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: '700',
                fontSize: '0.95rem',
                color: '#22d3ee',
              }}>
                <span>Start Voice Session</span>
                <ArrowRight size={18} />
              </div>
            </div>
          </Link>
        </div>

        {/* Bottom Trust Strip */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.5rem', color: 'var(--echo-text-muted)', fontSize: '0.825rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={15} style={{ color: 'var(--echo-primary-light)' }} /> Private &amp; Non-Judgmental
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Clock size={15} style={{ color: 'var(--echo-primary-light)' }} /> Available 24/7
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Heart size={15} style={{ color: 'var(--echo-primary-light)' }} /> Switch Modes Anytime
          </span>
        </div>
      </main>
    </div>
  );
}
