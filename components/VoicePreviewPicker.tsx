'use client';

import React from 'react';
import { Volume2, Square, Play } from 'lucide-react';
import type { VoicePreviewPickerProps } from '@/types';

const PREVIEW_TEXT = "Hello! I'm Echo, your mental health companion. How does this voice sound to you?";

export default function VoicePreviewPicker({
  voices,
  selectedVoiceURI,
  onSelectVoice,
  speakingId,
  speak,
  stopSpeaking,
  hasSynthesisSupport,
  previewId = 'voice-preview-sample',
}: VoicePreviewPickerProps) {
  if (!hasSynthesisSupport) return null;

  const readableVoices = voices.filter(v => v.lang.startsWith('en') || v.default).slice(0, 15);
  const isPreviewing = speakingId === previewId;

  const handleVoiceChange = (nextUri: string) => {
    onSelectVoice(nextUri);
    speak(PREVIEW_TEXT, previewId, nextUri);
  };

  const handleTogglePreview = () => {
    if (isPreviewing) {
      stopSpeaking();
    } else {
      speak(PREVIEW_TEXT, previewId, selectedVoiceURI);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '0.85rem 1rem',
        borderRadius: '14px',
        background: 'var(--echo-surface)',
        border: '1px solid var(--echo-border)',
        width: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--echo-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <Volume2 size={13} style={{ color: 'var(--echo-primary-light)' }} />
          <span>Choose Voice &amp; Listen Preview</span>
        </span>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <select
          aria-label="Select companion voice"
          value={selectedVoiceURI}
          onChange={(e) => handleVoiceChange(e.target.value)}
          style={{
            flex: '1 1 180px',
            minWidth: 0,
            padding: '0.5rem 0.75rem',
            borderRadius: '10px',
            fontSize: '0.8125rem',
            fontWeight: '600',
            background: 'var(--echo-bg)',
            color: 'var(--echo-text)',
            border: '1px solid var(--echo-border)',
            cursor: 'pointer',
          }}
        >
          {readableVoices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.name.replace(/Google |Microsoft |English |\(.*?\)/g, '').trim() || v.name} ({v.lang})
            </option>
          ))}
          {readableVoices.length === 0 && <option value="">Default System Voice</option>}
        </select>

        <button
          type="button"
          onClick={handleTogglePreview}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.5rem 0.9rem',
            borderRadius: '10px',
            border: '1px solid var(--echo-border)',
            background: isPreviewing ? 'rgba(239, 68, 68, 0.14)' : 'var(--echo-primary-low)',
            color: isPreviewing ? '#ef4444' : 'var(--echo-primary-light)',
            fontSize: '0.78rem',
            fontWeight: '700',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          {isPreviewing ? <Square size={12} /> : <Play size={12} />}
          <span>{isPreviewing ? 'Stop' : 'Preview'}</span>
        </button>
      </div>
    </div>
  );
}
