'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import BackButton from '@/components/BackButton';
import { useVoice } from '@/hooks/useVoice';
import { VoiceHeaderControls } from '@/components/VoiceControls';
import VoicePreviewPicker from '@/components/VoicePreviewPicker';
import { Mic, MicOff, MessageSquare, Volume2, Square, Sparkles, RefreshCw } from 'lucide-react';
import type { CompanionMessage as Message } from '@/types';

export default function AICompanionVoicePage() {
  const { user, isLoaded } = useUser();
  const [userName, setUserName] = useState<string>(user?.username || 'friend');
  const [messages, setMessages] = useState<Message[]>([]);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [thinking, setThinking] = useState(false);
  const [handsFree, setHandsFree] = useState(true);
  const [showTranscript, setShowTranscript] = useState(true);

  const latestTranscriptRef = useRef('');
  const wasListeningRef = useRef(false);
  const wasSpeakingRef = useRef(false);
  const manualStopRef = useRef(false);
  const messagesRef = useRef<Message[]>([]);

  const {
    voices,
    settings,
    updateSettings,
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
    messagesRef.current = messages;
  }, [messages]);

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

  const sendVoiceTurn = useCallback(async (spokenText: string) => {
    const clean = spokenText.trim();
    if (!clean) return;

    const userMsg: Message = { role: 'user', content: clean };
    const nextHistory = [...messagesRef.current, userMsg];
    setMessages(nextHistory);
    setLiveTranscript('');
    latestTranscriptRef.current = '';
    setThinking(true);

    try {
      const res = await fetch('/api/ai-companion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextHistory }),
      });
      const data = await res.json();
      const replyText = data.message || "I'm here with you. Take your time.";
      const updated = [...nextHistory, { role: 'assistant' as const, content: replyText }];
      setMessages(updated);
      setThinking(false);

      if (hasSynthesisSupport) {
        manualStopRef.current = false;
        speak(replyText, `voice-msg-${updated.length - 1}`);
      }
    } catch {
      const fallback = "I'm having a little trouble connecting right now, please try speaking again.";
      const updated = [...nextHistory, { role: 'assistant' as const, content: fallback }];
      setMessages(updated);
      setThinking(false);
      if (hasSynthesisSupport) {
        manualStopRef.current = false;
        speak(fallback, `voice-msg-${updated.length - 1}`);
      }
    }
  }, [hasSynthesisSupport, speak]);

  // Detect end of user speech recognition turn and auto-send
  useEffect(() => {
    if (wasListeningRef.current && !isListening) {
      const captured = latestTranscriptRef.current.trim();
      if (captured && !manualStopRef.current) {
        sendVoiceTurn(captured);
      } else {
        setLiveTranscript('');
      }
    }
    wasListeningRef.current = isListening;
  }, [isListening, sendVoiceTurn]);

  const beginListening = useCallback(() => {
    if (!hasSpeechSupport || thinking) return;
    if (speakingId !== null) {
      manualStopRef.current = true;
      stopSpeaking();
    }
    manualStopRef.current = false;
    latestTranscriptRef.current = '';
    setLiveTranscript('');
    startListening((text) => {
      latestTranscriptRef.current = text;
      setLiveTranscript(text);
    });
  }, [hasSpeechSupport, thinking, speakingId, stopSpeaking, startListening]);

  // Hands-free mode: resume listening once Echo finishes speaking
  useEffect(() => {
    if (wasSpeakingRef.current && speakingId === null) {
      if (handsFree && !manualStopRef.current && hasSpeechSupport && !thinking) {
        const timer = setTimeout(() => {
          beginListening();
        }, 450);
        return () => clearTimeout(timer);
      }
    }
    wasSpeakingRef.current = speakingId !== null;
  }, [speakingId, handsFree, hasSpeechSupport, thinking, beginListening]);

  const handleOrbToggle = () => {
    if (speakingId !== null) {
      manualStopRef.current = true;
      stopSpeaking();
      return;
    }
    if (isListening) {
      stopListening();
      return;
    }
    beginListening();
  };

  const handleResetSession = () => {
    manualStopRef.current = true;
    stopSpeaking();
    stopListening();
    setMessages([]);
    setLiveTranscript('');
    latestTranscriptRef.current = '';
  };

  const isSpeaking = speakingId !== null;
  const statusLabel = isListening
    ? 'Listening to you...'
    : thinking
      ? 'Echo is thinking...'
      : isSpeaking
        ? 'Echo is speaking...'
        : 'Tap the orb to speak';

  const lastAssistantMessage = [...messages].reverse().find(m => m.role === 'assistant')?.content;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--echo-bg)', color: 'var(--echo-text)', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient Background Glow */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'radial-gradient(circle at 50% 35%, rgba(124, 58, 237, 0.16) 0%, transparent 55%), radial-gradient(circle at bottom right, rgba(6, 182, 212, 0.12) 0%, transparent 55%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <style>{`
        @keyframes echoVoicePulse {
          0%, 100% { transform: scale(1); opacity: 0.45; }
          50% { transform: scale(1.18); opacity: 0.85; }
        }
        @keyframes echoVoiceRing {
          0% { transform: scale(0.95); opacity: 0.65; }
          100% { transform: scale(1.55); opacity: 0; }
        }
      `}</style>

      {/* Header */}
      <header style={{
        padding: '1rem 1.5rem',
        borderBottom: '1px solid var(--echo-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        background: 'var(--echo-surface)',
        flexWrap: 'wrap',
        position: 'relative',
        zIndex: 10,
      }}>
        <BackButton />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 'fit-content' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <Mic size={19} />
          </div>
          <div>
            <div style={{ fontWeight: '700' }}>ECHO AI • Voice Mode</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--echo-text-muted)' }}>
              Natural voice conversation with Echo
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginLeft: 'auto', flexWrap: 'wrap' }}>
          <Link href="/companion/chat" style={{ textDecoration: 'none' }}>
            <button
              type="button"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.9rem',
                borderRadius: '999px',
                border: '1px solid var(--echo-border)',
                background: 'var(--echo-surface-2)',
                color: 'var(--echo-text)',
                fontSize: '0.78rem',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              <MessageSquare size={14} />
              <span>Switch to Chat</span>
            </button>
          </Link>
          <VoiceHeaderControls
            voices={voices}
            settings={settings}
            updateSettings={updateSettings}
            speak={speak}
            stopSpeaking={stopSpeaking}
            speakingId={speakingId}
            hasSynthesisSupport={hasSynthesisSupport}
          />
        </div>
      </header>

      {/* Main Voice Stage */}
      <main style={{
        flex: 1,
        position: 'relative',
        zIndex: 1,
        maxWidth: '860px',
        width: '100%',
        margin: '0 auto',
        padding: '2.5rem 1.5rem 3rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '2rem',
      }}>
        {/* Top Greeting & Controls */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.35rem 0.9rem',
            borderRadius: '999px',
            background: 'var(--echo-primary-low)',
            border: '1px solid var(--echo-border)',
            fontSize: '0.75rem',
            fontWeight: '700',
            color: 'var(--echo-primary-light)',
            marginBottom: '0.85rem',
          }}>
            <Sparkles size={13} />
            <span>Voice Sanctuary</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: '900', letterSpacing: '-0.02em', margin: '0 0 0.5rem' }}>
            Speak freely, {userName}
          </h1>
          <p style={{ color: 'var(--echo-text-muted)', fontSize: '0.95rem', margin: 0 }}>
            {hasSpeechSupport
              ? 'Share whatever is on your heart. Echo listens and speaks back gently.'
              : 'Speech recognition is not supported in this browser. Try Chrome or Edge, or switch to Chat Mode.'}
          </p>
        </div>

        {/* Center Interactive Voice Orb */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', width: '100%' }}>
          <div style={{ position: 'relative', width: '210px', height: '210px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {(isListening || isSpeaking) && (
              <>
                <span
                  style={{
                    position: 'absolute',
                    inset: '8px',
                    borderRadius: '50%',
                    border: `2px solid ${isListening ? '#22c55e' : 'var(--echo-primary)'}`,
                    animation: 'echoVoiceRing 2s ease-out infinite',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    inset: '8px',
                    borderRadius: '50%',
                    border: `2px solid ${isListening ? '#22c55e' : '#06b6d4'}`,
                    animation: 'echoVoiceRing 2s ease-out 0.8s infinite',
                  }}
                />
              </>
            )}

            <button
              type="button"
              onClick={handleOrbToggle}
              disabled={!hasSpeechSupport || thinking}
              aria-label={statusLabel}
              style={{
                width: '156px',
                height: '156px',
                borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.2)',
                background: isListening
                  ? 'linear-gradient(135deg, #16a34a, #06b6d4)'
                  : isSpeaking
                    ? 'linear-gradient(135deg, #06b6d4, #7c3aed)'
                    : 'linear-gradient(135deg, #7c3aed, #ec4899)',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                cursor: !hasSpeechSupport || thinking ? 'not-allowed' : 'pointer',
                boxShadow: isListening
                  ? '0 0 45px rgba(34, 197, 94, 0.45)'
                  : isSpeaking
                    ? '0 0 45px rgba(6, 182, 212, 0.45)'
                    : '0 15px 40px rgba(124, 58, 237, 0.35)',
                transition: 'all 0.3s ease',
                animation: (isListening || thinking || isSpeaking) ? 'echoVoicePulse 2.2s ease-in-out infinite' : 'none',
                position: 'relative',
                zIndex: 2,
              }}
            >
              {isListening ? (
                <Mic size={42} />
              ) : isSpeaking ? (
                <Square size={34} />
              ) : thinking ? (
                <Volume2 size={38} />
              ) : (
                <Mic size={42} />
              )}
              <span style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.04em' }}>
                {isListening ? 'LISTENING' : isSpeaking ? 'STOP AUDIO' : thinking ? 'THINKING' : 'TAP TO TALK'}
              </span>
            </button>
          </div>

          <div style={{ textAlign: 'center', minHeight: '3.25rem', maxWidth: '600px' }}>
            <div style={{
              fontSize: '0.875rem',
              fontWeight: '700',
              color: isListening ? '#22c55e' : isSpeaking ? '#06b6d4' : 'var(--echo-primary-light)',
              marginBottom: '0.4rem',
            }}>
              {statusLabel}
            </div>
            {liveTranscript ? (
              <div className="glass" style={{ padding: '0.75rem 1.25rem', borderRadius: '14px', fontSize: '0.95rem', color: 'var(--echo-text)', border: '1px solid var(--echo-border)' }}>
                &ldquo;{liveTranscript}&rdquo;
              </div>
            ) : lastAssistantMessage ? (
              <div style={{ fontSize: '0.95rem', color: 'var(--echo-text-muted)', lineHeight: '1.6' }}>
                {lastAssistantMessage}
              </div>
            ) : null}
          </div>

          {/* Voice Action Controls */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => setHandsFree(v => !v)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '999px',
                border: `1px solid ${handsFree ? 'var(--echo-primary)' : 'var(--echo-border)'}`,
                background: handsFree ? 'var(--echo-primary-low)' : 'var(--echo-surface)',
                color: handsFree ? 'var(--echo-primary-light)' : 'var(--echo-text-muted)',
                fontSize: '0.8rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              {handsFree ? <Mic size={14} /> : <MicOff size={14} />}
              <span>Hands-Free Auto-Listen: {handsFree ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowTranscript(v => !v)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '999px',
                border: '1px solid var(--echo-border)',
                background: 'var(--echo-surface)',
                color: 'var(--echo-text-muted)',
                fontSize: '0.8rem',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              {showTranscript ? 'Hide Transcript' : 'Show Transcript'} ({messages.length})
            </button>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleResetSession}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '999px',
                  border: '1px solid var(--echo-border)',
                  background: 'var(--echo-surface)',
                  color: 'var(--echo-text-muted)',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <RefreshCw size={13} />
                <span>New Session</span>
              </button>
            )}
          </div>

          {/* Signed-in Voice Selector & Live Preview */}
          {isLoaded && user && (
            <div style={{ width: '100%', maxWidth: '480px' }}>
              <VoicePreviewPicker
                voices={voices}
                selectedVoiceURI={settings.selectedVoiceURI}
                onSelectVoice={(uri) => updateSettings({ selectedVoiceURI: uri })}
                speakingId={speakingId}
                speak={speak}
                stopSpeaking={stopSpeaking}
                hasSynthesisSupport={hasSynthesisSupport}
                previewId="companion-voice-preview"
              />
            </div>
          )}
        </div>

        {/* Conversation Transcript Box */}
        {showTranscript && messages.length > 0 && (
          <div
            className="glass"
            style={{
              width: '100%',
              maxHeight: '240px',
              overflowY: 'auto',
              padding: '1.25rem',
              borderRadius: '20px',
              border: '1px solid var(--echo-border)',
              background: 'var(--echo-surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            {messages.map((m, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <span style={{ fontSize: '0.68rem', fontWeight: '700', color: 'var(--echo-text-muted)', marginBottom: '0.2rem' }}>
                  {m.role === 'user' ? 'You' : 'ECHO'}
                </span>
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '0.6rem 0.95rem',
                    borderRadius: '14px',
                    background: m.role === 'user' ? 'var(--echo-primary-low)' : 'var(--echo-surface-2)',
                    border: '1px solid var(--echo-border)',
                    fontSize: '0.875rem',
                    lineHeight: '1.5',
                    color: 'var(--echo-text)',
                  }}
                >
                  {m.content}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
