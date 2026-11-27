import { useState } from 'react';
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/museumData';

function ArchitecturalSchematic({ type }: { type: 'aqueduct-1860' | 'ruins-1939' }) {
  if (type === 'aqueduct-1860') {
    return (
      <div className="flex h-full min-h-[260px] flex-col justify-between bg-[#292B28] p-6 text-[#E8E3D8]">
        <div className="flex items-center justify-between text-xs tracking-widest uppercase text-[#BDB7A9]">
          <span>Plan schématique · 1860</span>
          <span>Aqueduc de la Dhuys → Ménilmontant</span>
        </div>
        <svg
          viewBox="0 0 420 170"
          className="my-4 w-full text-[#BDB7A9]"
          fill="none"
          aria-label="Schéma des arches de l'ancien aqueduc de la Dhuys en 1860"
        >
          <line x1="16" y1="32" x2="404" y2="32" stroke="currentColor" strokeWidth="1.5" />
          <line x1="16" y1="48" x2="404" y2="48" stroke="#68715A" strokeWidth="2" strokeDasharray="6 4" />
          <path
            d="M36 146 V92 A34 34 0 0 1 104 92 V146 M136 146 V92 A34 34 0 0 1 204 92 V146 M236 146 V92 A34 34 0 0 1 304 92 V146 M336 146 V92 A34 34 0 0 1 404 92 V146"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <line x1="16" y1="146" x2="404" y2="146" stroke="#89897B" strokeWidth="1" />
        </svg>
        <p className="text-xs leading-relaxed text-[#BDB7A9]">
          Représentation géométrique sobre des arches porteuses d&apos;eau. Aucune archive
          photographique inventée.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[260px] flex-col justify-between bg-[#292B28] p-6 text-[#E8E3D8]">
      <div className="flex items-center justify-between text-xs tracking-widest uppercase text-[#BDB7A9]">
        <span>Schéma des vestiges · 1939</span>
        <span>Dispersions calcaires à Chessy</span>
      </div>
      <svg
        viewBox="0 0 420 170"
        className="my-4 w-full text-[#BDB7A9]"
        fill="none"
        aria-label="Schéma des blocs calcaires fragmentés en 1939"
      >
        <polygon points="40,140 95,105 135,140" stroke="currentColor" strokeWidth="1.5" />
        <rect x="148" y="102" width="52" height="38" transform="rotate(-11 148 102)" stroke="currentColor" strokeWidth="1.5" />
        <rect x="225" y="110" width="64" height="30" transform="rotate(7 225 110)" stroke="#68715A" strokeWidth="1.75" />
        <polygon points="315,140 345,88 388,140" stroke="currentColor" strokeWidth="1.5" />
        <line x1="16" y1="142" x2="404" y2="142" stroke="#89897B" strokeWidth="1" />
      </svg>
      <p className="text-xs leading-relaxed text-[#BDB7A9]">
        Blocs d&apos;appareil brisés en 1939 et préservés sur place jusqu&apos;à leur redécouverte
        artistique.
      </p>
    </div>
  );
}

export function HistoryTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active: TimelineEntry = TIMELINE_ENTRIES[activeIndex];

  return (
    <section
      id="histoire"
      className="border-b border-[#BDB7A9] bg-[#BDB7A9]/22 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#89897B]/40 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
              Chapitre 01 · Genèse du site
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl lg:text-5xl">
              Histoire de l&apos;aqueduc et naissance des sculptures
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#292B28]/80">
            De l&apos;ouvrage hydraulique du XIXe siècle au jardin monumental de Chessy, chaque bloc
            porte la trace matérielle du siècle dernier.
          </p>
        </div>

        {/* Chronology Selector Strip */}
        <div
          role="tablist"
          aria-label="Frise chronologique de la Dhuys"
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {TIMELINE_ENTRIES.map((entry, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={entry.year}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col items-start border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354637] ${
                  selected
                    ? 'border-[#354637] bg-[#354637] text-[#E8E3D8]'
                    : 'border-[#BDB7A9] bg-[#E8E3D8] text-[#292B28] hover:border-[#68715A]'
                }`}
              >
                <span
                  className={`font-serif text-2xl font-semibold tabular-nums ${
                    selected ? 'text-[#E8E3D8]' : 'text-[#354637]'
                  }`}
                >
                  {entry.year}
                </span>
                <span
                  className={`mt-1 text-xs font-medium tracking-[0.12em] uppercase ${
                    selected ? 'text-[#BDB7A9]' : 'text-[#68715A]'
                  }`}
                >
                  {entry.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Timeline Plate */}
        <div className="mt-8 grid grid-cols-1 items-stretch border border-[#BDB7A9] bg-[#E8E3D8] lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#68715A]">
                {active.year} · {active.subtitle}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl">
                {active.year} – {active.title}
              </h3>
              <div className="my-6 h-px w-16 bg-[#89897B]" />
              <p className="text-base leading-relaxed text-[#292B28]/90 max-w-prose">
                {active.description}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#BDB7A9]/70 pt-4 text-xs text-[#68715A]">
              <span>{active.mediaNote}</span>
              <span className="tabular-nums font-medium text-[#292B28]">
                {activeIndex + 1} / {TIMELINE_ENTRIES.length}
              </span>
            </div>
          </div>

          <div className="border-t border-[#BDB7A9] lg:col-span-6 lg:border-t-0 lg:border-l">
            {active.imageUrl ? (
              <figure className="relative h-full min-h-[300px] bg-[#292B28]">
                <img
                  src={active.imageUrl}
                  alt={`${active.year} - ${active.title}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </figure>
            ) : (
              <ArchitecturalSchematic type={active.schematicType ?? 'aqueduct-1860'} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
