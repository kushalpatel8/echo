'use client';

import React, { useState, useEffect } from 'react';
import { Wind, Sparkles, RefreshCw, Play, Pause } from 'lucide-react';

interface DailySerenityWidgetProps {
  role: 'user' | 'doctor' | 'volunteer';
  primaryColor: string;
  secondaryColor: string;
  glowColor: string;
}

const AFFIRMATIONS: Record<'user' | 'doctor' | 'volunteer', string[]> = {
  user: [
    'You do not have to carry everything at once. One gentle breath at a time is enough.',
    'Healing is not linear, and even small quiet steps forward deserve celebration.',
    'Your feelings are valid, your voice matters, and you are never walking alone here.',
    'Rest is not weakness—it is how your mind and heart rebuild strength.',
    'Today, give yourself the same kindness you so freely offer to others.',
  ],
  doctor: [
    'Your calm clinical presence brings clarity to minds navigating heavy storms.',
    'Every thoughtful prescription and gentle word restores hope in someone’s life.',
    'Remember to protect your own peace while caring so deeply for your patients.',
    'Compassionate medicine heals far beyond symptoms—thank you for your dedication.',
  ],
  volunteer: [
    'Sometimes just being a steady, non-judgmental listener saves someone’s entire day.',
    'Your empathy turns lonely midnight hours into moments of warmth and connection.',
    'Thank you for holding space with patience, kindness, and genuine heart.',
    'Small acts of listening ripple outward in ways you may never fully see.',
  ],
};

type BreathPhase = 'Inhale' | 'Hold' | 'Exhale';

export default function DailySerenityWidget({
  role,
  primaryColor,
  secondaryColor,
  glowColor,
}: DailySerenityWidgetProps) {
  const quotes = AFFIRMATIONS[role];
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('Inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    if (!isBreathing) {
      setPhase('Inhale');
      setSecondsLeft(4);
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhase((curr) => {
          if (curr === 'Inhale') {
            setSecondsLeft(4);
            return 'Hold';
          }
          if (curr === 'Hold') {
            setSecondsLeft(6);
            return 'Exhale';
          }
          setSecondsLeft(4);
          return 'Inhale';
        });
        return 4;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isBreathing]);

  const orbScale = !isBreathing
    ? 1
    : phase === 'Inhale'
      ? 1.26
      : phase === 'Hold'
        ? 1.26
        : 0.9;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}
    >
      {/* Interactive 4-4-6 Breathing Orb */}
      <div
        className="glass"
        style={{
          padding: '1.5rem 1.75rem',
          borderRadius: '24px',
          border: '1px solid var(--echo-border)',
          background: 'var(--echo-surface)',
          boxShadow: `0 12px 35px rgba(0,0,0,0.08), 0 0 24px ${glowColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.7rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: primaryColor,
              marginBottom: '0.45rem',
            }}
          >
            <Wind size={13} />
            <span>4-4-6 Mindful Pause</span>
          </div>
          <h3
            style={{
              fontSize: '1.125rem',
              fontWeight: '800',
              color: 'var(--echo-text)',
              margin: '0 0 0.35rem',
            }}
          >
            {isBreathing ? `${phase} slowly (${secondsLeft}s)` : 'Take a Calming Breath'}
          </h3>
          <p
            style={{
              fontSize: '0.825rem',
              color: 'var(--echo-text-muted)',
              lineHeight: '1.55',
              margin: '0 0 1rem',
            }}
          >
            {isBreathing
              ? 'Follow the glowing orb rhythm to settle your nervous system.'
              : 'Reset your focus anytime with a guided 4s inhale, 4s hold, 6s exhale.'}
          </p>
          <button
            type="button"
            onClick={() => setIsBreathing((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.5rem 1.1rem',
              borderRadius: '999px',
              border: 'none',
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              color: '#fff',
              fontWeight: '700',
              fontSize: '0.8rem',
              cursor: 'pointer',
              boxShadow: `0 6px 18px ${glowColor}`,
            }}
          >
            {isBreathing ? <Pause size={13} /> : <Play size={13} />}
            <span>{isBreathing ? 'Pause Guide' : 'Start Breathing'}</span>
          </button>
        </div>

        {/* Breathing Orb Visual */}
        <div
          style={{
            width: '92px',
            height: '92px',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, ${secondaryColor}, ${primaryColor})`,
              opacity: isBreathing ? 0.32 : 0.18,
              filter: 'blur(8px)',
              transform: `scale(${orbScale})`,
              transition: 'transform 1.1s ease-in-out, opacity 0.6s ease',
            }}
          />
          <div
            style={{
              width: '66px',
              height: '66px',
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${primaryColor}33, ${secondaryColor}33)`,
              border: `2px solid ${primaryColor}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isBreathing ? '1rem' : '1.4rem',
              fontWeight: '800',
              color: 'var(--echo-text)',
              transform: `scale(${orbScale})`,
              transition: 'transform 1.1s ease-in-out',
              boxShadow: `0 0 20px ${glowColor}`,
            }}
          >
            {isBreathing ? `${secondsLeft}s` : '🫧'}
          </div>
        </div>
      </div>

      {/* Daily Affirmation Reflection Card */}
      <div
        className="glass"
        style={{
          padding: '1.5rem 1.75rem',
          borderRadius: '24px',
          border: '1px solid var(--echo-border)',
          background: 'var(--echo-surface)',
          boxShadow: `0 12px 35px rgba(0,0,0,0.08), 0 0 24px ${glowColor}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '0.85rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
          }}
        />
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.6rem',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.7rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: secondaryColor,
              }}
            >
              <Sparkles size={13} />
              <span>Daily Sanctuary Reflection</span>
            </div>
            <button
              type="button"
              onClick={() => setQuoteIdx((i) => (i + 1) % quotes.length)}
              title="Next reflection"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                padding: '0.3rem 0.65rem',
                borderRadius: '999px',
                border: '1px solid var(--echo-border)',
                background: 'var(--echo-surface-2)',
                color: 'var(--echo-text-muted)',
                fontSize: '0.72rem',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              <RefreshCw size={11} />
              <span>New</span>
            </button>
          </div>
          <p
            style={{
              fontSize: '0.975rem',
              fontWeight: '600',
              fontStyle: 'italic',
              lineHeight: '1.65',
              color: 'var(--echo-text)',
              margin: 0,
            }}
          >
            &ldquo;{quotes[quoteIdx]}&rdquo;
          </p>
        </div>
        <div
          style={{
            fontSize: '0.75rem',
            color: 'var(--echo-text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: primaryColor,
              display: 'inline-block',
            }}
          />
          <span>Echo Mindful Sanctuary • Always here with you</span>
        </div>
      </div>
    </div>
  );
}
