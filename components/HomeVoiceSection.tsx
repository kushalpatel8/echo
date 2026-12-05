'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { useVoice } from '@/hooks/useVoice';
import { Mic, Volume2, Square, Sparkles } from 'lucide-react';
import type { CompanionMessage } from '@/types';

export default function HomeVoiceSection() {
  const { user, isLoaded } = useUser();
  const [liveTranscript, setLiveTranscript] = useState('');
  const [replyText, setReplyText] = useState('');
  const [thinking, setThinking] = useState(false);
  const [history, setHistory] = useState<CompanionMessage[]>([]);

  const latestTranscriptRef = useRef('');
  const wasListeningRef = useRef(false);
  const manualStopRef = useRef(false);
  const historyRef = useRef<CompanionMessage[]>([]);

  const {
    speakingId,
    speak,
    stopSpeaking,
    isListening,
    startListening,
    stopListening,
    hasSpeechSupport,
    hasSynthesisSupport,
  } = useVoice();

  useEffect(() => {
    historyRef.current = history;
  }, [history]);

  const handleSpokenTurn = useCallback(async (spoken: string) => {
    const clean = spoken.trim();
    if (!clean) return;

    setLiveTranscript(clean);

    const userMsg: CompanionMessage = { role: 'user', content: clean };
    const nextHistory = [...historyRef.current, userMsg];
    setHistory(nextHistory);
    setThinking(true);

    try {
      const res = await fetch('/api/ai-companion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextHistory }),
      });
      if (!res.ok) throw new Error('Companion unavailable');
      const data = await res.json();
      const aiReply = data.message || "I'm here with you. Take a gentle breath.";
      setHistory([...nextHistory, { role: 'assistant', content: aiReply }]);
      setReplyText(aiReply);
      setThinking(false);

      if (hasSynthesisSupport) {
        manualStopRef.current = false;
        speak(aiReply, `home-voice-${nextHistory.length}`);
      }
    } catch {
      const fallback = "I'm here with you. Please try speaking again in a moment.";
      setReplyText(fallback);
      setThinking(false);
      if (hasSynthesisSupport) {
        manualStopRef.current = false;
        speak(fallback, 'home-voice-fallback');
      }
    }
  }, [hasSynthesisSupport, speak]);

  useEffect(() => {
    if (wasListeningRef.current && !isListening) {
      const captured = latestTranscriptRef.current.trim();
      latestTranscriptRef.current = '';
      if (captured && !manualStopRef.current) {
        handleSpokenTurn(captured);
      }
    }
    wasListeningRef.current = isListening;
  }, [isListening, handleSpokenTurn]);

  const handleOrbClick = () => {
    if (speakingId !== null) {
      manualStopRef.current = true;
      stopSpeaking();
      return;
    }
    if (isListening) {
      stopListening();
      return;
    }

    if (!hasSpeechSupport) {
      const fallbackMsg = 'Voice input works best in Chrome or Edge. You can also explore our full Chat or Voice Companion anytime.';
      setReplyText(fallbackMsg);
      if (hasSynthesisSupport) {
        speak(fallbackMsg, 'home-no-stt');
      }
      return;
    }

    manualStopRef.current = false;
    latestTranscriptRef.current = '';
    setLiveTranscript('');
    startListening((text) => {
      latestTranscriptRef.current = text;
      setLiveTranscript(text);
    });
  };

  const isSpeaking = speakingId !== null;
  const statusText = isListening
    ? 'Listening to you...'
    : thinking
      ? 'Echo is thinking...'
      : isSpeaking
        ? 'Echo is speaking...'
        : 'Tap the orb to speak';

  return (
    <section style={{ padding: '2rem 1.5rem 3rem', position: 'relative', zIndex: 1 }}>
      <style>{`
        @keyframes homeOrbRing {
          0% { transform: scale(0.95); opacity: 0.65; }
          100% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>

      <div
        className="glass-panel"
        style={{
          maxWidth: '1160px',
          margin: '0 auto',
          padding: 'clamp(1.75rem, 4vw, 3rem)',
          borderRadius: '28px',
          border: '1px solid var(--echo-border)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Left Copy & Actions */}
        <div>
          <div
            className="glass-light"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.4rem 0.95rem',
              borderRadius: '999px',
              marginBottom: '1.15rem',
              fontSize: '0.8rem',
              fontWeight: '700',
              color: 'var(--echo-primary-light)',
              border: '1px solid rgba(var(--echo-primary-rgb), 0.25)',
            }}
          >
            <Sparkles size={14} />
            <span>Interactive Voice Companion</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '900',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              marginBottom: '1rem',
              color: 'var(--echo-text)',
            }}
          >
            Prefer Speaking? <span className="gradient-text">Talk to Echo Live</span>
          </h2>

          <p
            style={{
              color: 'var(--echo-text-muted)',
              fontSize: '1.025rem',
              lineHeight: 1.65,
              marginBottom: 0,
              maxWidth: '520px',
            }}
          >
            Sometimes typing feels like too much. Tap the glowing voice orb to speak what&apos;s on your mind out loud Echo listens gently and responds with calm spoken guidance.
          </p>
        </div>

        {/* Right Interactive Voice Orb */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.15rem',
            padding: '1.25rem',
            borderRadius: '22px',
            background: 'var(--echo-surface-2)',
            border: '1px solid var(--echo-border)',
          }}
        >
          <div
            style={{
              fontSize: '0.8rem',
              lineHeight: 1.45,
              textAlign: 'center',
              color: 'var(--echo-text-muted)',
              background: 'var(--echo-surface)',
              border: '1px solid var(--echo-border)',
              borderRadius: '12px',
              padding: '0.55rem 0.9rem',
              width: '100%',
              maxWidth: '400px',
            }}
          >
            {isLoaded && user ? (
              <span>
                Want to customize &amp; preview different voices?{' '}
                <Link href="/companion/voice" style={{ color: 'var(--echo-primary-light)', fontWeight: '700', textDecoration: 'underline' }}>
                  Open Voice Mode
                </Link>
              </span>
            ) : (
              <span>
                If you want to interact with different voices, please{' '}
                <Link href="/sign-in" style={{ color: 'var(--echo-primary-light)', fontWeight: '700', textDecoration: 'underline' }}>
                  sign in
                </Link>{' '}
                or{' '}
                <Link href="/sign-up" style={{ color: 'var(--echo-primary-light)', fontWeight: '700', textDecoration: 'underline' }}>
                  create an account
                </Link>
                .
              </span>
            )}
          </div>

          <div style={{ position: 'relative', width: '164px', height: '164px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {(isListening || isSpeaking) && (
              <>
                <span
                  style={{
                    position: 'absolute',
                    inset: '6px',
                    borderRadius: '50%',
                    border: `2px solid ${isListening ? '#22c55e' : 'var(--echo-primary-light)'}`,
                    animation: 'homeOrbRing 1.9s ease-out infinite',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    inset: '6px',
                    borderRadius: '50%',
                    border: `2px solid ${isListening ? '#22c55e' : 'var(--echo-secondary)'}`,
                    animation: 'homeOrbRing 1.9s ease-out 0.75s infinite',
                  }}
                />
              </>
            )}

            <button
              type="button"
              onClick={handleOrbClick}
              disabled={thinking}
              aria-label={statusText}
              style={{
                width: '126px',
                height: '126px',
                borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.22)',
                background: isListening
                  ? 'linear-gradient(135deg, #16a34a, #06b6d4)'
                  : isSpeaking
                    ? 'linear-gradient(135deg, #06b6d4, #7c3aed)'
                    : 'linear-gradient(135deg, var(--echo-primary), var(--echo-secondary))',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                cursor: thinking ? 'not-allowed' : 'pointer',
                boxShadow: isListening
                  ? '0 0 36px rgba(34, 197, 94, 0.45)'
                  : '0 12px 32px rgba(var(--echo-primary-rgb), 0.35)',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                position: 'relative',
                zIndex: 2,
              }}
            >
              {isSpeaking ? <Square size={28} /> : thinking ? <Volume2 size={30} /> : <Mic size={32} />}
              <span style={{ fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.05em' }}>
                {isListening ? 'LISTENING' : isSpeaking ? 'STOP' : thinking ? 'THINKING' : 'TAP TO TALK'}
              </span>
            </button>
          </div>

          <div style={{ textAlign: 'center', width: '100%', maxWidth: '400px' }}>
            <div
              style={{
                fontSize: '0.8125rem',
                fontWeight: '700',
                color: isListening ? '#22c55e' : 'var(--echo-primary-light)',
                marginBottom: '0.35rem',
              }}
            >
              {statusText}
            </div>

            {liveTranscript && (
              <div
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--echo-text)',
                  background: 'var(--echo-surface)',
                  border: '1px solid var(--echo-border)',
                  borderRadius: '12px',
                  padding: '0.55rem 0.85rem',
                  marginBottom: replyText ? '0.45rem' : 0,
                }}
              >
                You: &ldquo;{liveTranscript}&rdquo;
              </div>
            )}

            {replyText && (
              <div
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--echo-text-muted)',
                  lineHeight: 1.5,
                }}
              >
                {replyText}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
