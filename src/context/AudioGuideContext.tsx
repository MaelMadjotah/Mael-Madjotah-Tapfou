import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { MUSEUM_ARTWORKS, type MuseumArtwork } from '../data/museumData';
import {
  buildYouTubeEmbedUrl,
  computeEffectiveMusicVolume,
  getNextArtwork,
} from '../utils/audioSync';
import { KhmerSoundEngine } from '../utils/khmerSoundEngine';

export type MusicSourceMode = 'ambient' | 'youtube';

interface AudioGuideContextValue {
  activeArtwork: MuseumArtwork | null;
  isPlaying: boolean;
  isNarrationPlaying: boolean;
  isNarrationLoading: boolean;
  isMuted: boolean;
  volume: number;
  musicSource: MusicSourceMode;
  showTranscript: boolean;
  audioNotice: string | null;
  openArtworkGuide: (artwork: MuseumArtwork, autoplay?: boolean) => void;
  togglePlayPause: () => void;
  replayNarration: () => void;
  stepArtwork: (direction: 1 | -1) => void;
  setVolume: (val: number) => void;
  toggleMute: () => void;
  setMusicSource: (mode: MusicSourceMode) => void;
  setShowTranscript: (show: boolean) => void;
  closeAudioGuide: () => void;
}

const AudioGuideContext = createContext<AudioGuideContextValue | null>(null);

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onError?: () => void;
          };
        },
      ) => YTPlayerInstance;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (vol: number) => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
}

export function AudioGuideProvider({ children }: { children: React.ReactNode }) {
  const [activeArtwork, setActiveArtwork] = useState<MuseumArtwork | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isNarrationPlaying, setIsNarrationPlaying] = useState(false);
  const [isNarrationLoading, setIsNarrationLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.72);
  const [musicSource, setMusicSourceState] = useState<MusicSourceMode>('ambient');
  const [showTranscript, setShowTranscript] = useState(false);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const soundEngineRef = useRef<KhmerSoundEngine | null>(null);
  const narrationAudioRef = useRef<HTMLAudioElement | null>(null);
  const narrationBlobUrlRef = useRef<string | null>(null);
  const narrationCacheRef = useRef<Map<string, string>>(new Map());
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const playSessionRef = useRef(0);

  if (!soundEngineRef.current && typeof window !== 'undefined') {
    soundEngineRef.current = new KhmerSoundEngine();
  }

  const applyDucking = useCallback(
    (speaking: boolean, nextVol = volume, nextMuted = isMuted) => {
      const effective = computeEffectiveMusicVolume({
        baseMusicVolume: nextVol,
        isMuted: nextMuted,
        isNarrationSpeaking: speaking,
      });

      soundEngineRef.current?.setVolume(effective, speaking ? 0.45 : 1.1);

      if (ytPlayerRef.current) {
        try {
          if (nextMuted) {
            ytPlayerRef.current.mute();
          } else {
            ytPlayerRef.current.unMute();
            ytPlayerRef.current.setVolume(Math.round(effective * 100));
          }
        } catch {
          // Ignore YouTube iframe cross-origin timing errors
        }
      }

      if (narrationAudioRef.current) {
        narrationAudioRef.current.volume = nextMuted ? 0 : Math.max(0.2, nextVol);
      }
    },
    [volume, isMuted],
  );

  const stopNarration = useCallback(() => {
    if (narrationAudioRef.current) {
      narrationAudioRef.current.pause();
      narrationAudioRef.current.onended = null;
      narrationAudioRef.current.onerror = null;
      narrationAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsNarrationPlaying(false);
    setIsNarrationLoading(false);
    applyDucking(false);
  }, [applyDucking]);

  const stopAllMusic = useCallback(() => {
    soundEngineRef.current?.stop();
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // Ignore if not ready
      }
    }
  }, []);

  const speakWithBrowserFallback = useCallback(
    (text: string, sessionId: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setIsNarrationPlaying(false);
        applyDucking(false);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'fr-FR';
      utterance.rate = 0.92;
      utterance.pitch = 0.92;
      utterance.volume = isMuted ? 0 : Math.max(0.25, volume);

      const voices = window.speechSynthesis.getVoices();
      const frenchVoice =
        voices.find((v) => v.lang.startsWith('fr') && /thomas|henri|paul|audrey|denise/i.test(v.name)) ||
        voices.find((v) => v.lang.startsWith('fr'));
      if (frenchVoice) {
        utterance.voice = frenchVoice;
      }

      utterance.onstart = () => {
        if (playSessionRef.current !== sessionId) return;
        setIsNarrationPlaying(true);
        applyDucking(true);
      };
      utterance.onend = () => {
        if (playSessionRef.current !== sessionId) return;
        setIsNarrationPlaying(false);
        applyDucking(false);
      };
      utterance.onerror = () => {
        if (playSessionRef.current !== sessionId) return;
        setIsNarrationPlaying(false);
        applyDucking(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [applyDucking, isMuted, volume],
  );

  const playNarrationForArtwork = useCallback(
    async (artwork: MuseumArtwork) => {
      const sessionId = ++playSessionRef.current;
      stopNarration();
      setIsNarrationLoading(true);
      setAudioNotice(null);

      try {
        let audioUrl = narrationCacheRef.current.get(artwork.id);
        if (!audioUrl) {
          const response = await fetch('/api/narration-audio', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              mediaId: artwork.id,
              text: `${artwork.narrationTitle}. ${artwork.narrationText}`,
            }),
          });

          if (!response.ok) {
            throw new Error(`TTS HTTP ${response.status}`);
          }

          const blob = await response.blob();
          audioUrl = URL.createObjectURL(blob);
          narrationCacheRef.current.set(artwork.id, audioUrl);
          narrationBlobUrlRef.current = audioUrl;
        }

        if (playSessionRef.current !== sessionId) return;

        const audio = new Audio(audioUrl);
        audio.volume = isMuted ? 0 : Math.max(0.25, volume);
        narrationAudioRef.current = audio;

        audio.onplay = () => {
          if (playSessionRef.current !== sessionId) return;
          setIsNarrationLoading(false);
          setIsNarrationPlaying(true);
          applyDucking(true);
        };
        audio.onended = () => {
          if (playSessionRef.current !== sessionId) return;
          setIsNarrationPlaying(false);
          applyDucking(false);
        };
        audio.onerror = () => {
          if (playSessionRef.current !== sessionId) return;
          setIsNarrationLoading(false);
          speakWithBrowserFallback(artwork.narrationText, sessionId);
        };

        await audio.play();
      } catch {
        if (playSessionRef.current !== sessionId) return;
        setIsNarrationLoading(false);
        setAudioNotice('Voix de synthèse locale activée pour la lecture.');
        speakWithBrowserFallback(artwork.narrationText, sessionId);
      }
    },
    [applyDucking, isMuted, speakWithBrowserFallback, stopNarration, volume],
  );

  const startMusicForArtwork = useCallback(
    (artwork: MuseumArtwork, sourceMode: MusicSourceMode) => {
      const effective = computeEffectiveMusicVolume({
        baseMusicVolume: volume,
        isMuted,
        isNarrationSpeaking: true,
      });

      if (sourceMode === 'ambient') {
        if (ytPlayerRef.current) {
          try {
            ytPlayerRef.current.pauseVideo();
          } catch {
            // Ignore
          }
        }
        soundEngineRef.current?.start(artwork.music, effective);
      } else {
        soundEngineRef.current?.stop();
        if (ytPlayerRef.current) {
          try {
            ytPlayerRef.current.playVideo();
            ytPlayerRef.current.setVolume(Math.round(effective * 100));
          } catch {
            // Fallback to ambient if YT fails
            soundEngineRef.current?.start(artwork.music, effective);
          }
        }
      }
    },
    [isMuted, volume],
  );

  const openArtworkGuide = useCallback(
    (artwork: MuseumArtwork, autoplay = false) => {
      setActiveArtwork(artwork);
      setAudioNotice(null);
      if (autoplay) {
        setIsPlaying(true);
        startMusicForArtwork(artwork, musicSource);
        void playNarrationForArtwork(artwork);
      } else {
        stopNarration();
        stopAllMusic();
        setIsPlaying(false);
      }
    },
    [musicSource, playNarrationForArtwork, startMusicForArtwork, stopAllMusic, stopNarration],
  );

  const togglePlayPause = useCallback(() => {
    if (!activeArtwork) return;
    if (isPlaying) {
      playSessionRef.current += 1;
      stopNarration();
      stopAllMusic();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      startMusicForArtwork(activeArtwork, musicSource);
      void playNarrationForArtwork(activeArtwork);
    }
  }, [
    activeArtwork,
    isPlaying,
    musicSource,
    playNarrationForArtwork,
    startMusicForArtwork,
    stopAllMusic,
    stopNarration,
  ]);

  const replayNarration = useCallback(() => {
    if (!activeArtwork) return;
    setIsPlaying(true);
    startMusicForArtwork(activeArtwork, musicSource);
    void playNarrationForArtwork(activeArtwork);
  }, [activeArtwork, musicSource, playNarrationForArtwork, startMusicForArtwork]);

  const stepArtwork = useCallback(
    (direction: 1 | -1) => {
      const currentId = activeArtwork?.id ?? MUSEUM_ARTWORKS[0].id;
      const next = getNextArtwork(MUSEUM_ARTWORKS, currentId, direction);
      openArtworkGuide(next, isPlaying);
    },
    [activeArtwork, isPlaying, openArtworkGuide],
  );

  const setVolume = useCallback(
    (val: number) => {
      const clamped = Math.max(0, Math.min(1, val));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
      applyDucking(isNarrationPlaying, clamped, false);
    },
    [applyDucking, isMuted, isNarrationPlaying],
  );

  const toggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    applyDucking(isNarrationPlaying, volume, nextMuted);
  }, [applyDucking, isMuted, isNarrationPlaying, volume]);

  const setMusicSource = useCallback(
    (mode: MusicSourceMode) => {
      setMusicSourceState(mode);
      if (activeArtwork && isPlaying) {
        startMusicForArtwork(activeArtwork, mode);
      }
    },
    [activeArtwork, isPlaying, startMusicForArtwork],
  );

  const closeAudioGuide = useCallback(() => {
    playSessionRef.current += 1;
    stopNarration();
    stopAllMusic();
    setIsPlaying(false);
    setActiveArtwork(null);
  }, [stopAllMusic, stopNarration]);

  // Mount / update hidden YouTube IFrame Player API when YouTube mode is chosen
  useEffect(() => {
    if (typeof window === 'undefined' || !activeArtwork || musicSource !== 'youtube') {
      return;
    }

    const mountPlayer = () => {
      if (!ytContainerRef.current || !window.YT?.Player) return;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore
        }
      }
      ytContainerRef.current.innerHTML = '';
      const iframe = document.createElement('iframe');
      iframe.id = 'museum-yt-iframe';
      iframe.title = activeArtwork.music.title;
      iframe.src = buildYouTubeEmbedUrl(
        activeArtwork.music.youtubeVideoId,
        activeArtwork.music.youtubeStartSeconds,
        isPlaying,
      );
      iframe.allow = 'autoplay; encrypted-media';
      iframe.className = 'w-full h-full border-0';
      ytContainerRef.current.appendChild(iframe);

      ytPlayerRef.current = new window.YT.Player(iframe, {
        events: {
          onReady: (event) => {
            const eff = computeEffectiveMusicVolume({
              baseMusicVolume: volume,
              isMuted,
              isNarrationSpeaking: isNarrationPlaying,
            });
            event.target.setVolume(Math.round(eff * 100));
            if (isPlaying) {
              event.target.playVideo();
            }
          },
          onError: () => {
            setAudioNotice(
              'Lecture YouTube bloquée dans ce navigateur — ambiance sonore khmère activée.',
            );
            setMusicSourceState('ambient');
            if (isPlaying) {
              soundEngineRef.current?.start(activeArtwork.music, volume);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      mountPlayer();
      return;
    }

    const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
    window.onYouTubeIframeAPIReady = () => {
      mountPlayer();
    };
  }, [activeArtwork, musicSource]);

  useEffect(() => {
    return () => {
      soundEngineRef.current?.stop();
      if (narrationAudioRef.current) {
        narrationAudioRef.current.pause();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const value = useMemo<AudioGuideContextValue>(
    () => ({
      activeArtwork,
      isPlaying,
      isNarrationPlaying,
      isNarrationLoading,
      isMuted,
      volume,
      musicSource,
      showTranscript,
      audioNotice,
      openArtworkGuide,
      togglePlayPause,
      replayNarration,
      stepArtwork,
      setVolume,
      toggleMute,
      setMusicSource,
      setShowTranscript,
      closeAudioGuide,
    }),
    [
      activeArtwork,
      isPlaying,
      isNarrationPlaying,
      isNarrationLoading,
      isMuted,
      volume,
      musicSource,
      showTranscript,
      audioNotice,
      openArtworkGuide,
      togglePlayPause,
      replayNarration,
      stepArtwork,
      setVolume,
      toggleMute,
      setMusicSource,
      closeAudioGuide,
    ],
  );

  return (
    <AudioGuideContext.Provider value={value}>
      {children}
      {/* Hidden YouTube audio bridge container */}
      <div
        ref={ytContainerRef}
        aria-hidden="true"
        className="fixed -left-[9999px] -top-[9999px] w-64 h-36 pointer-events-none opacity-0"
      />
    </AudioGuideContext.Provider>
  );
}

export function useAudioGuide(): AudioGuideContextValue {
  const ctx = useContext(AudioGuideContext);
  if (!ctx) {
    throw new Error('useAudioGuide must be used within AudioGuideProvider');
  }
  return ctx;
}
