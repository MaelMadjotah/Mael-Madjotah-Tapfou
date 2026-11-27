import {
  ChevronRight,
  ExternalLink,
  FileText,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useAudioGuide } from '../context/AudioGuideContext';

export function AudioGuideBar() {
  const {
    activeArtwork,
    isPlaying,
    isNarrationPlaying,
    isNarrationLoading,
    isMuted,
    volume,
    musicSource,
    showTranscript,
    audioNotice,
    togglePlayPause,
    replayNarration,
    stepArtwork,
    setVolume,
    toggleMute,
    setMusicSource,
    setShowTranscript,
    closeAudioGuide,
  } = useAudioGuide();

  if (!activeArtwork) {
    return null;
  }

  return (
    <aside
      aria-label="Lecteur audioguide du musée"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#89897B] bg-[#292B28] text-[#E8E3D8] shadow-2xl"
    >
      {/* Optional Narration Transcript Panel */}
      {showTranscript && (
        <div className="border-b border-[#89897B]/40 bg-[#292B28] px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 md:flex-row md:items-start md:justify-between">
            <div className="max-w-4xl">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#BDB7A9]">
                {activeArtwork.narrationTitle} ·{' '}
                {isNarrationLoading
                  ? 'Préparation de la voix off…'
                  : isNarrationPlaying
                    ? 'Voix off active · Musique atténuée'
                    : isPlaying
                      ? 'Musique traditionnelle en cours'
                      : 'Audioguide en pause'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#E8E3D8]/90 sm:text-sm">
                {activeArtwork.narrationText}
              </p>
              {audioNotice && (
                <p className="mt-1 text-[11px] text-[#BDB7A9]">{audioNotice}</p>
              )}
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2 pt-1">
              <div className="inline-flex border border-[#89897B]/60 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setMusicSource('ambient')}
                  className={`px-2.5 py-1 cursor-pointer ${
                    musicSource === 'ambient'
                      ? 'bg-[#354637] text-[#E8E3D8]'
                      : 'text-[#BDB7A9] hover:text-[#E8E3D8]'
                  }`}
                >
                  Ambiance khmère
                </button>
                <button
                  type="button"
                  onClick={() => setMusicSource('youtube')}
                  className={`px-2.5 py-1 cursor-pointer ${
                    musicSource === 'youtube'
                      ? 'bg-[#354637] text-[#E8E3D8]'
                      : 'text-[#BDB7A9] hover:text-[#E8E3D8]'
                  }`}
                >
                  YouTube officiel
                </button>
              </div>

              <a
                href={activeArtwork.music.youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-[#89897B]/60 px-2.5 py-1 text-[11px] text-[#BDB7A9] hover:text-[#E8E3D8]"
              >
                <span>Source audio</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Audio Controls Row */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <div className="min-w-0 flex-1">
          <p className="truncate font-serif text-base font-medium text-[#E8E3D8] sm:text-lg">
            {activeArtwork.title}
          </p>
          <p className="truncate text-xs text-[#BDB7A9]">
            {activeArtwork.music.title} — {activeArtwork.music.ensemble}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Mettre en pause' : 'Lire la narration et la musique'}
            className="inline-flex h-10 w-10 items-center justify-center bg-[#354637] text-[#E8E3D8] hover:bg-[#68715A] transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={replayNarration}
            aria-label="Relire la narration"
            title="Relire la narration"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#89897B]/60 text-[#E8E3D8] hover:bg-[#354637] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => stepArtwork(1)}
            aria-label="Passer à l'œuvre suivante"
            title="Œuvre suivante"
            className="inline-flex h-10 items-center gap-1 border border-[#89897B]/60 px-3 text-xs font-medium text-[#E8E3D8] hover:bg-[#354637] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="hidden sm:inline">Suivante</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="hidden md:flex items-center gap-2 border-l border-[#89897B]/40 pl-3">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Réactiver le son' : 'Couper le son'}
              className="inline-flex h-9 w-9 items-center justify-center text-[#BDB7A9] hover:text-[#E8E3D8] cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <label htmlFor="museum-audio-volume" className="sr-only">
              Volume de l&apos;audioguide
            </label>
            <input
              id="museum-audio-volume"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-20 accent-[#68715A] cursor-pointer"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowTranscript(!showTranscript)}
            aria-label={showTranscript ? 'Masquer le récit' : 'Afficher le récit'}
            aria-expanded={showTranscript}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#89897B]/60 text-[#BDB7A9] hover:text-[#E8E3D8] cursor-pointer"
          >
            <FileText className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={closeAudioGuide}
            aria-label="Fermer l'audioguide"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#89897B]/60 text-[#BDB7A9] hover:text-[#E8E3D8] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
