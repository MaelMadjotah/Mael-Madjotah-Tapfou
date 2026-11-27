import { ArrowDownRight, Compass } from 'lucide-react';
import { HERO_FEATURE_IMAGE } from '../data/museumData';

interface HeroSectionProps {
  onEnterExhibition: () => void;
}

export function HeroSection({ onEnterExhibition }: HeroSectionProps) {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden border-b border-[#BDB7A9] bg-[#E8E3D8]"
    >
      {/* Monumental Exhibition Stage */}
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 lg:px-8 lg:pt-12 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Curatorial Welcome Column */}
          <div className="flex flex-col justify-between lg:col-span-6 py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
                Musée Numérique · Jardin de sculptures de la Dhuys · Chessy
              </p>

              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#292B28] sm:text-5xl xl:text-[3.5rem]">
                BIENVENUE DANS L&apos;UNIVERS DE JACQUES SERVIÈRES
              </h1>

              <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#354637] sm:text-2xl">
                « Quand la pierre traverse le temps, elle devient une œuvre d&apos;art. »
              </p>

              <div className="my-7 h-px w-24 bg-[#89897B]/60" />

              <div className="space-y-4 text-[15px] leading-relaxed text-[#292B28]/88 max-w-2xl">
                <p>
                  À travers ce site, nous vous invitons à découvrir l&apos;univers artistique de
                  Jacques Servières, peintre et sculpteur qui a donné une seconde vie aux pierres de
                  l&apos;ancien aqueduc de la Dhuys.
                </p>
                <p>
                  À partir de vestiges historiques, l&apos;artiste a créé une quarantaine de
                  sculptures monumentales en pierre, certaines pouvant atteindre près de quatre
                  mètres de hauteur.
                </p>
                <p>
                  Notre objectif est de vous faire découvrir son parcours, son savoir-faire, ses
                  inspirations et l&apos;histoire qui se cache derrière ses créations.
                </p>
                <p>
                  À travers une expérience immersive mêlant histoire, art et innovation numérique,
                  nous vous proposons de porter un nouveau regard sur la sculpture et de découvrir
                  comment la pierre peut traverser les époques, se transformer et transmettre des
                  émotions.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onEnterExhibition}
                className="inline-flex items-center gap-3 bg-[#354637] px-6 py-3.5 text-sm font-medium tracking-wider uppercase text-[#E8E3D8] transition-colors hover:bg-[#292B28] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354637]"
              >
                <span>ENTRER DANS L&apos;EXPOSITION</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#histoire"
                className="inline-flex items-center gap-2 border border-[#89897B] px-5 py-3.5 text-sm font-medium text-[#292B28] transition-colors hover:border-[#354637] hover:bg-[#BDB7A9]/25 whitespace-nowrap"
              >
                <Compass className="h-4 w-4 text-[#354637]" aria-hidden="true" />
                <span>Parcourir la chronologie</span>
              </a>
            </div>
          </div>

          {/* Monumental Sculpture Visual Anchor */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="relative flex-1 overflow-hidden border border-[#BDB7A9] bg-[#292B28] min-h-[380px] lg:min-h-[560px]">
              <img
                src={HERO_FEATURE_IMAGE}
                alt="Sculpture monumentale de Jacques Servières au Jardin de la Dhuys à Chessy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover animate-ken-burns"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#292B28]/85 via-[#292B28]/15 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-6 text-[#E8E3D8]">
                <p className="text-xs tracking-[0.16em] uppercase text-[#BDB7A9]">
                  De la pierre à l&apos;œuvre d&apos;art : une histoire qui reprend vie
                </p>
                <p className="mt-1 font-serif text-lg sm:text-xl text-[#E8E3D8]">
                  L&apos;Arche de la Ronde Céleste · Calcaire de l&apos;aqueduc de la Dhuys (1860–1987)
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Three Dimensions Exhibition Strip */}
        <div className="mt-12 grid grid-cols-1 gap-px border border-[#BDB7A9] bg-[#BDB7A9] md:grid-cols-3">
          <div className="bg-[#E8E3D8] p-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#68715A]">
              01 · L&apos;HISTOIRE
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#292B28]">
              Mémoire de l&apos;aqueduc
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#292B28]/80">
              Comprendre l&apos;origine des pierres de 1860, leur destruction en 1939 et leur
              renaissance sculptée dès 1987.
            </p>
          </div>

          <div className="bg-[#E8E3D8] p-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#68715A]">
              02 · L&apos;ART
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#292B28]">
              Monolithes d&apos;Angkor à Chessy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#292B28]/80">
              Admirer près de quarante sculptures monumentales et l&apos;œil du peintre observateur
              du quotidien.
            </p>
          </div>

          <div className="bg-[#E8E3D8] p-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#68715A]">
              03 · L&apos;IMMERSION
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#292B28]">
              Écouter, observer, imaginer
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#292B28]/80">
              Parcourir trois salles d&apos;exposition avec audioguide français, musiques khmères et
              réinterprétations visuelles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
