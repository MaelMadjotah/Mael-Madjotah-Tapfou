import { Eye, Headphones, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import { useState } from 'react';
import { MUSEUM_ARTWORKS, type AngleView } from '../data/museumData';
import { useAudioGuide } from '../context/AudioGuideContext';

const MULTI_ANGLE_WORKS = MUSEUM_ARTWORKS.filter(
  (item) => (item.angles && item.angles.length > 0) || item.id === 'media-3' || item.id === 'media-6',
);

export function RoomThreePerspectives() {
  const [workIndex, setWorkIndex] = useState(0);
  const [angleIndex, setAngleIndex] = useState(0);
  const [manualZoom, setManualZoom] = useState(1);

  const { openArtworkGuide } = useAudioGuide();

  const currentWork = MULTI_ANGLE_WORKS[workIndex];
  const fallbackViews: AngleView[] = [
    {
      id: `${currentWork.id}-orbital`,
      label: 'Rotation vidéo 360° réelle',
      caption:
        'Exploration circulaire capturée sur le site (caméra / drone) permettant de découvrir toutes les faces de la pierre.',
      type: 'video',
      src: currentWork.mediaUrl,
    },
  ];
  const views = currentWork.angles && currentWork.angles.length > 0 ? currentWork.angles : fallbackViews;
  const activeView = views[Math.min(angleIndex, views.length - 1)];

  const handleSelectWork = (idx: number) => {
    setWorkIndex(idx);
    setAngleIndex(0);
    setManualZoom(1);
  };

  const handleSelectAngle = (idx: number) => {
    setAngleIndex(idx);
    const view = views[idx];
    setManualZoom(view.zoomScale ?? 1);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[#BDB7A9] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
            Espace 3 · Un autre regard sur les sculptures
          </p>
          <h3 className="mt-2 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl">
            AU-DELÀ DU PREMIER REGARD
          </h3>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#292B28]/80">
          Explorez les œuvres sous plusieurs perspectives : vues d&apos;ensemble, profils, vues
          arrière, gros plans sur les reliefs et séquences orbitales filmées sur site, sans
          modélisation 3D artificielle.
        </p>
      </div>

      {/* Sculpture Selection Strip */}
      <div className="flex flex-wrap gap-2">
        {MULTI_ANGLE_WORKS.map((work, idx) => {
          const active = idx === workIndex;
          return (
            <button
              key={work.id}
              type="button"
              onClick={() => handleSelectWork(idx)}
              className={`border px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-[#354637] bg-[#354637] text-[#E8E3D8]'
                  : 'border-[#BDB7A9] bg-[#E8E3D8] text-[#292B28] hover:border-[#68715A]'
              }`}
            >
              {work.title}
            </button>
          );
        })}
      </div>

      {/* Interactive Perspective Workbench */}
      <div className="grid grid-cols-1 items-stretch border border-[#BDB7A9] bg-[#E8E3D8] lg:grid-cols-12">
        {/* Visual Inspection Viewport */}
        <div className="relative flex flex-col justify-between bg-[#292B28] lg:col-span-8">
          <div className="relative flex-1 min-h-[460px] sm:min-h-[540px] overflow-hidden flex items-center justify-center bg-[#292B28]">
            {activeView.type === 'video' ? (
              <video
                key={activeView.src}
                src={activeView.src}
                controls
                loop
                muted
                playsInline
                autoPlay
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                key={activeView.id}
                src={activeView.src}
                alt={`${currentWork.title} — ${activeView.label}`}
                referrerPolicy="no-referrer"
                style={{
                  objectPosition: activeView.objectPosition ?? '50% 50%',
                  transform: `scale(${manualZoom})`,
                  transformOrigin: activeView.objectPosition ?? '50% 50%',
                }}
                className={`h-full w-full transition-transform duration-500 ease-out ${
                  manualZoom > 1.05 ? 'object-cover' : 'object-contain max-h-[560px]'
                }`}
              />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#89897B]/30 bg-[#292B28] px-4 py-3 text-xs text-[#E8E3D8]">
            <div className="flex items-center gap-2 text-[#BDB7A9]">
              {activeView.type === 'video' ? (
                <RotateCw className="h-4 w-4 text-[#BDB7A9]" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4 text-[#BDB7A9]" aria-hidden="true" />
              )}
              <span>{activeView.label}</span>
            </div>

            {activeView.type === 'image' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setManualZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                  aria-label="Dézoomer le détail"
                  className="inline-flex items-center gap-1 border border-[#89897B]/60 px-2.5 py-1.5 hover:bg-[#354637] cursor-pointer"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>-</span>
                </button>
                <span className="tabular-nums w-12 text-center text-[#BDB7A9]">
                  {Math.round(manualZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setManualZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))))}
                  aria-label="Zoomer sur les détails"
                  className="inline-flex items-center gap-1 border border-[#89897B]/60 px-2.5 py-1.5 hover:bg-[#354637] cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>+</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Angle Navigation Rail & Observations */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#68715A]">
              Angles &amp; Détails disponibles
            </p>
            <h4 className="mt-2 font-serif text-2xl font-medium text-[#292B28]">
              {currentWork.title}
            </h4>

            <div className="mt-5 space-y-2">
              {views.map((view, idx) => {
                const selected = idx === angleIndex;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => handleSelectAngle(idx)}
                    className={`w-full border p-3.5 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#354637] bg-[#354637] text-[#E8E3D8]'
                        : 'border-[#BDB7A9] bg-[#BDB7A9]/15 text-[#292B28] hover:border-[#68715A]'
                    }`}
                  >
                    <p className="text-xs font-medium uppercase tracking-wider">{view.label}</p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        selected ? 'text-[#E8E3D8]/85' : 'text-[#292B28]/75'
                      }`}
                    >
                      {view.caption}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 border-t border-[#BDB7A9] pt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[#68715A]">
              Points d&apos;observation
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[#292B28]/85">
              {currentWork.sculptureDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#354637]" aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => openArtworkGuide(currentWork, true)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#354637] px-4 py-2.5 text-xs font-medium text-[#E8E3D8] hover:bg-[#292B28] transition-colors cursor-pointer"
            >
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>Audioguide · {currentWork.music.title}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
