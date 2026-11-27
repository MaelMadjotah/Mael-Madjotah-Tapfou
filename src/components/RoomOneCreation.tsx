import { Maximize2, Pause, Play, Volume2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { MUSEUM_ARTWORKS, type MuseumArtwork } from '../data/museumData';
import { useAudioGuide } from '../context/AudioGuideContext';

const ROOM_ONE_VIDEOS = MUSEUM_ARTWORKS.filter((item) => item.mediaType === 'video');

export function RoomOneCreation() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { activeArtwork, isPlaying, openArtworkGuide } = useAudioGuide();

  const current: MuseumArtwork = ROOM_ONE_VIDEOS[selectedIndex];
  const isCurrentAudioActive = activeArtwork?.id === current.id && isPlaying;

  const handleSelectVideo = (idx: number) => {
    setSelectedIndex(idx);
    setIsVideoPlaying(false);
  };

  const handleToggleVideoPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsVideoPlaying(true);
    } else {
      vid.pause();
      setIsVideoPlaying(false);
    }
  };

  const handleFullscreen = () => {
    const el = stageRef.current || videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  const handleLaunchAudioWithVideo = () => {
    if (videoRef.current && videoRef.current.paused) {
      // Mute raw video track if any so Cambodian soundtrack & French voiceover stay clear
      videoRef.current.muted = true;
      void videoRef.current.play();
      setIsVideoPlaying(true);
    }
    openArtworkGuide(current, true);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[#BDB7A9] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
            Espace 1 · La naissance des sculptures
          </p>
          <h3 className="mt-2 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl">
            DE LA PIERRE À LA CRÉATION
          </h3>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#292B28]/80">
          Trois séquences filmées révèlent la métamorphose des blocs calcaires bruts en silhouettes
          monumentales, accompagnées chacune d&apos;une musique cambodgienne et d&apos;un récit
          audio.
        </p>
      </div>

      {/* Video Selector Tabs */}
      <div
        role="tablist"
        aria-label="Films de l'espace De la pierre à la création"
        className="grid grid-cols-1 gap-3 md:grid-cols-3"
      >
        {ROOM_ONE_VIDEOS.map((video, idx) => {
          const active = idx === selectedIndex;
          return (
            <button
              key={video.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectVideo(idx)}
              className={`flex flex-col items-start border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354637] ${
                active
                  ? 'border-[#354637] bg-[#354637] text-[#E8E3D8]'
                  : 'border-[#BDB7A9] bg-[#E8E3D8] text-[#292B28] hover:border-[#68715A]'
              }`}
            >
              <span
                className={`text-xs tracking-widest uppercase tabular-nums ${
                  active ? 'text-[#BDB7A9]' : 'text-[#68715A]'
                }`}
              >
                Film 0{idx + 1} · Média {video.mediaNumber}
              </span>
              <span className="mt-1 font-serif text-xl font-medium">{video.title}</span>
              <span
                className={`mt-1 text-xs ${
                  active ? 'text-[#E8E3D8]/80' : 'text-[#292B28]/70'
                }`}
              >
                {video.music.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Monumental Video Stage */}
      <div className="grid grid-cols-1 items-stretch border border-[#BDB7A9] bg-[#292B28] text-[#E8E3D8] lg:grid-cols-12">
        <div
          ref={stageRef}
          className="relative lg:col-span-8 bg-black flex flex-col justify-between"
        >
          <video
            key={current.id}
            ref={videoRef}
            src={current.mediaUrl}
            controls
            playsInline
            muted
            loop
            onPlay={() => setIsVideoPlaying(true)}
            onPause={() => setIsVideoPlaying(false)}
            className="aspect-video w-full h-full object-cover bg-black"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#89897B]/30 bg-[#292B28] px-4 py-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleVideoPlay}
                className="inline-flex items-center gap-2 bg-[#354637] px-3.5 py-2 text-xs font-medium text-[#E8E3D8] hover:bg-[#68715A] transition-colors cursor-pointer"
              >
                {isVideoPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause vidéo</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lire la vidéo</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleLaunchAudioWithVideo}
                className="inline-flex items-center gap-2 border border-[#89897B] px-3.5 py-2 text-xs font-medium text-[#E8E3D8] hover:border-[#E8E3D8] transition-colors cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isCurrentAudioActive
                    ? 'Audioguide en cours'
                    : 'Synchroniser narration & musique'}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Afficher la vidéo en plein écran"
              className="inline-flex items-center gap-1.5 border border-[#89897B]/60 px-3 py-2 text-xs text-[#BDB7A9] hover:text-[#E8E3D8] transition-colors cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Plein écran</span>
            </button>
          </div>
        </div>

        {/* Curatorial Wall Note for the Film */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4 bg-[#E8E3D8] text-[#292B28]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#68715A]">
              {current.dimensionsNote}
            </p>
            <h4 className="mt-2 font-serif text-2xl font-medium text-[#292B28]">
              {current.title}
            </h4>
            <p className="mt-1 text-sm italic text-[#354637]">{current.subtitle}</p>

            <div className="my-5 h-px w-14 bg-[#89897B]" />

            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#68715A]">
              Récit imaginaire · {current.narrationTitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#292B28]/88">
              {current.narrationText}
            </p>
          </div>

          <div className="mt-6 border-t border-[#BDB7A9] pt-4 text-xs">
            <p className="font-medium uppercase tracking-wider text-[#68715A]">
              Musique associée ({current.music.tradition})
            </p>
            <p className="mt-1 font-serif text-base font-medium text-[#292B28]">
              {current.music.title}
            </p>
            <p className="text-[#292B28]/75">{current.music.ensemble}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
              {current.music.officialLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#68715A] underline-offset-4 hover:text-[#354637]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
