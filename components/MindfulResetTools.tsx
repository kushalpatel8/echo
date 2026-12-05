'use client';

import React, { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw, Sparkles, CheckCircle2, Eye, Hand, Ear, Wind as NoseIcon, Coffee } from 'lucide-react';
import type { MindfulResetToolsProps } from '@/types';

const GROUNDING_STEPS = [
  { count: 5, sense: 'See', prompt: 'Notice 5 calm details around you', icon: <Eye size={15} />, color: '#60a5fa' },
  { count: 4, sense: 'Touch', prompt: 'Feel 4 textures (chair, fabric, air)', icon: <Hand size={15} />, color: '#34d399' },
  { count: 3, sense: 'Hear', prompt: 'Listen for 3 gentle background sounds', icon: <Ear size={15} />, color: '#a78bfa' },
  { count: 2, sense: 'Smell', prompt: 'Notice 2 subtle scents in the air', icon: <NoseIcon size={15} />, color: '#f472b6' },
  { count: 1, sense: 'Taste', prompt: 'Acknowledge 1 grounding taste or breath', icon: <Coffee size={15} />, color: '#fbbf24' },
];

export default function MindfulResetTools({
  primaryColor,
  secondaryColor,
  glowColor,
}: MindfulResetToolsProps) {
  // Quiet Meditation Timer
  const [durationSec, setDurationSec] = useState(180);
  const [remainingSec, setRemainingSec] = useState(180);
  const [timerRunning, setTimerRunning] = useState(false);

  // 5-4-3-2-1 Grounding checklist
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!timerRunning) return;
    if (remainingSec <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = setInterval(() => {
      setRemainingSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, remainingSec]);

  const selectDuration = (sec: number) => {
    setTimerRunning(false);
    setDurationSec(sec);
    setRemainingSec(sec);
  };

  const mins = Math.floor(remainingSec / 60);
  const secs = remainingSec % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const progressPct = durationSec > 0 ? Math.round(((durationSec - remainingSec) / durationSec) * 100) : 0;

  const completedGrounding = Object.values(checkedSteps).filter(Boolean).length;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2.5rem',
      }}
    >
      {/* Card 1: Quiet Sanctuary Timer */}
      <div
        className="glass"
        style={{
          padding: '1.75rem',
          borderRadius: '24px',
          border: '1px solid var(--echo-border)',
          background: 'var(--echo-surface)',
          boxShadow: `0 14px 36px rgba(0,0,0,0.1), 0 0 24px ${glowColor}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1.25rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})` }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.07em', color: primaryColor, marginBottom: '0.25rem' }}>
              <Timer size={13} />
              <span>Quiet Mind Timer</span>
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--echo-text)', margin: 0 }}>
              Unplug &amp; Just Be
            </h3>
          </div>

          <div style={{ display: 'flex', gap: '0.35rem' }}>
            {[
              { label: '1m', sec: 60 },
              { label: '3m', sec: 180 },
              { label: '5m', sec: 300 },
            ].map((opt) => {
              const active = durationSec === opt.sec;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => selectDuration(opt.sec)}
                  style={{
                    padding: '0.3rem 0.65rem',
                    borderRadius: '999px',
                    border: `1px solid ${active ? primaryColor : 'var(--echo-border)'}`,
                    background: active ? `${primaryColor}22` : 'var(--echo-surface-2)',
                    color: active ? primaryColor : 'var(--echo-text-muted)',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Countdown Display + Progress Bar */}
        <div style={{ textAlign: 'center', padding: '0.75rem 0' }}>
          <div style={{ fontSize: '2.75rem', fontWeight: '900', letterSpacing: '0.04em', color: remainingSec === 0 ? '#22c55e' : 'var(--echo-text)', lineHeight: 1 }}>
            {remainingSec === 0 ? 'Peaceful ✨' : formattedTime}
          </div>
          <div style={{ marginTop: '0.85rem', height: '6px', borderRadius: '999px', background: 'var(--echo-surface-2)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                transition: 'width 0.6s ease',
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={() => {
              if (remainingSec === 0) setRemainingSec(durationSec);
              setTimerRunning((r) => !r);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.6rem 1.35rem',
              borderRadius: '999px',
              border: 'none',
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              color: '#fff',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: `0 6px 18px ${glowColor}`,
            }}
          >
            {timerRunning ? <Pause size={14} /> : <Play size={14} />}
            <span>{timerRunning ? 'Pause' : remainingSec === 0 ? 'Restart' : 'Start Stillness'}</span>
          </button>

          <button
            type="button"
            onClick={() => selectDuration(durationSec)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.6rem 1rem',
              borderRadius: '999px',
              border: '1px solid var(--echo-border)',
              background: 'var(--echo-surface-2)',
              color: 'var(--echo-text-muted)',
              fontSize: '0.8rem',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Card 2: 5-4-3-2-1 Sensory Grounding */}
      <div
        className="glass"
        style={{
          padding: '1.75rem',
          borderRadius: '24px',
          border: '1px solid var(--echo-border)',
          background: 'var(--echo-surface)',
          boxShadow: `0 14px 36px rgba(0,0,0,0.1), 0 0 24px ${glowColor}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.9rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${secondaryColor}, ${primaryColor})` }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.07em', color: secondaryColor, marginBottom: '0.25rem' }}>
              <Sparkles size={13} />
              <span>5-4-3-2-1 Grounding</span>
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--echo-text)', margin: 0 }}>
              Anchor to the Present
            </h3>
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: completedGrounding === 5 ? '#22c55e' : 'var(--echo-text-muted)' }}>
            {completedGrounding}/5
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          {GROUNDING_STEPS.map((step) => {
            const done = !!checkedSteps[step.count];
            return (
              <button
                key={step.count}
                type="button"
                onClick={() => setCheckedSteps((prev) => ({ ...prev, [step.count]: !prev[step.count] }))}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.65rem',
                  padding: '0.55rem 0.85rem',
                  borderRadius: '12px',
                  border: `1px solid ${done ? 'rgba(34,197,94,0.4)' : 'var(--echo-border)'}`,
                  background: done ? 'rgba(34,197,94,0.1)' : 'var(--echo-surface-2)',
                  color: 'var(--echo-text)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
                  <span style={{ color: done ? '#22c55e' : step.color, display: 'inline-flex', flexShrink: 0 }}>
                    {step.icon}
                  </span>
                  <span style={{ fontSize: '0.825rem', fontWeight: '600', textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.75 : 1 }}>
                    <strong style={{ color: done ? '#22c55e' : step.color }}>{step.count} {step.sense}:</strong> {step.prompt}
                  </span>
                </div>
                <CheckCircle2 size={16} style={{ color: done ? '#22c55e' : 'var(--echo-border)', flexShrink: 0 }} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
