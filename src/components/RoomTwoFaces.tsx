import { ChevronLeft, ChevronRight, Expand, Headphones, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { MUSEUM_ARTWORKS, type MuseumArtwork } from '../data/museumData';
import { useAudioGuide } from '../context/AudioGuideContext';

const COLLECTION_A_PHOTOS = MUSEUM_ARTWORKS.filter((item) => item.mediaType === 'image');
const COLLECTION_B_PAIRS = COLLECTION_A_PHOTOS.filter((item) => Boolean(item.reimagined));

export function RoomTwoFaces() {
  const [collectionTab, setCollectionTab] = useState<'A' | 'B'>('A');
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxArtwork, setLightboxArtwork] = useState<MuseumArtwork | null>(null);
  const [compareMode, setCompareMode] = useState<'side-by-side' | 'focus-ai'>('side-by-side');

  const { activeArtwork, isPlaying, openArtworkGuide } = useAudioGuide();

  const currentPhoto = COLLECTION_A_PHOTOS[activePhotoIndex];

  const handleStepPhoto = (dir: 1 | -1) => {
    setActivePhotoIndex(
      (prev) => (prev + dir + COLLECTION_A_PHOTOS.length) % COLLECTION_A_PHOTOS.length,
    );
  };

  return (
    <div className="space-y-10">
      {/* Room Header & Collection Switcher */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#BDB7A9] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
            Espace 2 · Les œuvres et leur réinterprétation
          </p>
          <h3 className="mt-2 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl">
            LES VISAGES DE LA PIERRE
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Collections de l'espace 2"
          className="inline-flex border border-[#89897B] bg-[#BDB7A9]/25 p-1 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={collectionTab === 'A'}
            onClick={() => setCollectionTab('A')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              collectionTab === 'A'
                ? 'bg-[#354637] text-[#E8E3D8]'
                : 'text-[#292B28] hover:text-[#354637]'
            }`}
          >
            Collection A · Sculptures originales
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={collectionTab === 'B'}
            onClick={() => setCollectionTab('B')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              collectionTab === 'B'
                ? 'bg-[#354637] text-[#E8E3D8]'
                : 'text-[#292B28] hover:text-[#354637]'
            }`}
          >
            Collection B · Sculptures réinventées
          </button>
        </div>
      </div>

      {/* COLLECTION A — ORIGINAL SCULPTURES */}
      {collectionTab === 'A' && (
        <div className="space-y-8">
          {/* Active Artwork Curatorial Plate */}
          <div className="grid grid-cols-1 items-stretch border border-[#BDB7A9] bg-[#E8E3D8] lg:grid-cols-12">
            {/* Artwork Frame */}
            <div className="relative bg-[#292B28] lg:col-span-7 flex flex-col justify-between">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[460px] overflow-hidden flex items-center justify-center bg-[#292B28]">
                <img
                  key={currentPhoto.id}
                  src={currentPhoto.mediaUrl}
                  alt={currentPhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[540px] w-full object-contain transition-transform duration-500"
                />

                <button
                  type="button"
                  onClick={() => setLightboxArtwork(currentPhoto)}
                  aria-label={`Agrandir la photographie ${currentPhoto.title}`}
                  className="absolute right-4 top-4 inline-flex items-center gap-2 bg-[#292B28]/85 px-3 py-2 text-xs font-medium text-[#E8E3D8] border border-[#89897B]/50 hover:bg-[#354637] transition-colors cursor-pointer"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Agrandir</span>
                </button>
              </div>

              {/* Navigation Arrows Bar */}
              <div className="flex items-center justify-between border-t border-[#89897B]/30 bg-[#292B28] px-4 py-3 text-xs text-[#E8E3D8]">
                <button
                  type="button"
                  onClick={() => handleStepPhoto(-1)}
                  aria-label="Œuvre précédente"
                  className="inline-flex items-center gap-1.5 border border-[#89897B]/60 px-3 py-1.5 hover:bg-[#354637] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Précédente</span>
                </button>

                <span className="tabular-nums text-[#BDB7A9]">
                  Œuvre {activePhotoIndex + 1} / {COLLECTION_A_PHOTOS.length} · Média{' '}
                  {currentPhoto.mediaNumber}
                </span>

                <button
                  type="button"
                  onClick={() => handleStepPhoto(1)}
                  aria-label="Œuvre suivante"
                  className="inline-flex items-center gap-1.5 border border-[#89897B]/60 px-3 py-1.5 hover:bg-[#354637] transition-colors cursor-pointer"
                >
                  <span>Suivante</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Artwork Metadata + Audio Story Sheet */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#68715A]">
                  <span>{currentPhoto.dimensionsNote}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentPhoto.yearNote}</span>
                </div>

                <h4 className="mt-2 font-serif text-3xl font-medium text-[#292B28]">
                  {currentPhoto.title}
                </h4>
                <p className="mt-1 text-sm italic text-[#354637]">{currentPhoto.subtitle}</p>

                <div className="my-5 h-px w-16 bg-[#89897B]" />

                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#68715A]">
                    Récit artistique imaginé · {currentPhoto.narrationTitle}
                  </p>
                  <p className="text-sm leading-relaxed text-[#292B28]/90">
                    {currentPhoto.narrationText}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-[#BDB7A9]/70 pt-4 text-xs text-[#292B28]/80">
                  {currentPhoto.sculptureDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#354637]" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Associated Music & Audioguide Launch */}
              <div className="mt-6 border-t border-[#BDB7A9] pt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#68715A]">
                  Musique associée · {currentPhoto.music.tradition}
                </p>
                <p className="mt-1 font-serif text-lg font-medium text-[#292B28]">
                  {currentPhoto.music.title}
                </p>
                <p className="text-xs text-[#292B28]/75">{currentPhoto.music.ensemble}</p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openArtworkGuide(currentPhoto, true)}
                    className="inline-flex items-center gap-2 bg-[#354637] px-4 py-2.5 text-xs font-medium text-[#E8E3D8] hover:bg-[#292B28] transition-colors cursor-pointer"
                  >
                    <Headphones className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {activeArtwork?.id === currentPhoto.id && isPlaying
                        ? 'Audioguide en lecture'
                        : 'Écouter le récit & la musique'}
                    </span>
                  </button>

                  {currentPhoto.music.officialLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#354637] underline underline-offset-4 hover:text-[#292B28]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Gallery Strip */}
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.14em] uppercase text-[#68715A]">
              Parcourir les {COLLECTION_A_PHOTOS.length} photographies originales
            </p>
            <div className="flex gap-4 overflow-x-auto pb-3">
              {COLLECTION_A_PHOTOS.map((item, idx) => {
                const selected = idx === activePhotoIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`group flex w-48 shrink-0 flex-col border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#354637] bg-[#354637] text-[#E8E3D8]'
                        : 'border-[#BDB7A9] bg-[#E8E3D8] text-[#292B28] hover:border-[#68715A]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#292B28]">
                      <img
                        src={item.mediaUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3">
                      <span
                        className={`text-[11px] tabular-nums uppercase tracking-wider ${
                          selected ? 'text-[#BDB7A9]' : 'text-[#68715A]'
                        }`}
                      >
                        Média {item.mediaNumber}
                      </span>
                      <p className="mt-0.5 line-clamp-1 font-serif text-base font-medium">
                        {item.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* COLLECTION B — AI REIMAGINED LIVING SCULPTURES */}
      {collectionTab === 'B' && (
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-4 border border-[#89897B]/60 bg-[#BDB7A9]/25 p-5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#354637]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Galerie d&apos;évocation par intelligence artificielle</span>
              </div>
              <p className="text-sm text-[#292B28]/88">
                Interprétation artistique imaginée à partir des sculptures originales de Jacques
                Servières. Ces créations ne constituent ni des documents historiques, ni les
                intentions confirmées de l&apos;artiste.
              </p>
            </div>

            <div className="inline-flex shrink-0 border border-[#89897B] bg-[#E8E3D8] p-1">
              <button
                type="button"
                onClick={() => setCompareMode('side-by-side')}
                className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  compareMode === 'side-by-side'
                    ? 'bg-[#354637] text-[#E8E3D8]'
                    : 'text-[#292B28]'
                }`}
              >
                Comparaison côte à côte
              </button>
              <button
                type="button"
                onClick={() => setCompareMode('focus-ai')}
                className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  compareMode === 'focus-ai' ? 'bg-[#354637] text-[#E8E3D8]' : 'text-[#292B28]'
                }`}
              >
                Pleine image IA
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {COLLECTION_B_PAIRS.map((item) => {
              if (!item.reimagined) return null;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border border-[#BDB7A9] bg-[#E8E3D8]"
                >
                  <div
                    className={
                      compareMode === 'side-by-side'
                        ? 'grid grid-cols-2 gap-px bg-[#BDB7A9]'
                        : 'block bg-[#292B28]'
                    }
                  >
                    {compareMode === 'side-by-side' && (
                      <figure className="relative bg-[#292B28]">
                        <img
                          src={item.mediaUrl}
                          alt={`Sculpture originale : ${item.title}`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="h-72 w-full object-cover"
                        />
                        <figcaption className="bg-[#292B28]/90 px-3 py-1.5 text-[11px] uppercase tracking-wider text-[#BDB7A9]">
                          Pierre originale · Média {item.mediaNumber}
                        </figcaption>
                      </figure>
                    )}

                    <figure className="relative bg-[#292B28]">
                      <img
                        src={item.reimagined.imageUrl}
                        alt={`Réinterprétation réaliste : ${item.reimagined.title}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className={`${
                          compareMode === 'side-by-side' ? 'h-72' : 'h-88'
                        } w-full object-cover`}
                      />
                      <figcaption className="bg-[#354637]/95 px-3 py-1.5 text-[11px] uppercase tracking-wider text-[#E8E3D8]">
                        Évocation vivante (IA)
                      </figcaption>
                    </figure>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-serif text-2xl font-medium text-[#292B28]">
                          {item.reimagined.title}
                        </h4>
                        <p className="text-xs text-[#68715A]">
                          D&apos;après « {item.title} » · Musique : {item.music.title}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openArtworkGuide(item, true)}
                        aria-label={`Écouter le récit de ${item.reimagined.title}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#354637] text-[#354637] hover:bg-[#354637] hover:text-[#E8E3D8] transition-colors cursor-pointer"
                      >
                        <Headphones className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#292B28]/85">
                      {item.narrationText}
                    </p>

                    <p className="mt-4 border-t border-[#BDB7A9]/70 pt-3 text-xs italic text-[#68715A]">
                      {item.reimagined.interpretationNote}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Lightbox Modal for Enlarged Sculpture Viewing */}
      {lightboxArtwork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vue agrandie : ${lightboxArtwork.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292B28]/92 p-4 sm:p-8"
        >
          <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-[#89897B] bg-[#292B28] text-[#E8E3D8]">
            <div className="flex items-center justify-between border-b border-[#89897B]/40 px-5 py-3.5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#BDB7A9]">
                  Média {lightboxArtwork.mediaNumber} · {lightboxArtwork.dimensionsNote}
                </p>
                <h4 className="font-serif text-xl font-medium">{lightboxArtwork.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxArtwork(null)}
                aria-label="Fermer l'agrandissement"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#89897B]/60 text-[#E8E3D8] hover:bg-[#354637] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-black/40">
              <img
                src={lightboxArtwork.mediaUrl}
                alt={lightboxArtwork.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#89897B]/40 px-5 py-3 text-xs text-[#BDB7A9]">
              <span>{lightboxArtwork.material}</span>
              <button
                type="button"
                onClick={() => openArtworkGuide(lightboxArtwork, true)}
                className="inline-flex items-center gap-2 bg-[#354637] px-3.5 py-2 text-[#E8E3D8] hover:bg-[#68715A] cursor-pointer"
              >
                <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Écouter le récit audio</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
