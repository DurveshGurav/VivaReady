'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useSpeechRecognition — Web Speech API wrapper with graceful fallback.
 * Returns { supported, listening, transcript, interim, start, stop, reset }.
 * When unsupported (Firefox, some Safari), supported=false and the UI
 * should show a plain textarea instead. No audio leaves the browser
 * beyond the browser vendor's own speech service.
 */
export function getSpeechRecognition() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function useSpeechRecognition({ lang = 'en-IN' } = {}) {
  const [supported] = useState(() => !!getSpeechRecognition());
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const recRef = useRef(null);

  const stop = useCallback(() => { try { recRef.current?.stop(); } catch {} setListening(false); }, []);
  const reset = useCallback(() => { setTranscript(''); setInterim(''); }, []);

  const start = useCallback(() => {
    const SR = getSpeechRecognition();
    if (!SR) return false;
    const rec = new SR();
    rec.lang = lang; rec.interimResults = true; rec.continuous = true;
    rec.onresult = (e) => {
      let fin = '', tmp = '';
      for (const r of e.results) (r.isFinal ? (fin += r[0].transcript) : (tmp += r[0].transcript));
      if (fin) setTranscript((t) => (t + ' ' + fin).trim());
      setInterim(tmp);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    try { rec.start(); setListening(true); return true; } catch { return false; }
  }, [lang]);

  useEffect(() => () => { try { recRef.current?.abort(); } catch {} }, []);
  return { supported, listening, transcript, interim, start, stop, reset, setTranscript };
}
