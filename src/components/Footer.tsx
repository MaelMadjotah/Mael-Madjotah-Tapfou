import { X } from 'lucide-react';
import { useState } from 'react';
import { MUSEUM_ARTWORKS } from '../data/museumData';

export function Footer() {
  const [modalTab, setModalTab] = useState<'credits' | 'legal' | null>(null);

  return (
    <footer className="bg-[#292B28] text-[#E8E3D8] pt-14 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#89897B]/30 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl font-medium text-[#E8E3D8]">Jacques Servières</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#BDB7A9]">
              Musée numérique immersif dédié aux sculptures monumentales du Jardin de la Dhuys à
              Chessy et à l&apos;œuvre peinte de Jacques Servières.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#89897B]">
              Mention relative aux créations numériques : les œuvres de la « Collection B – Les
              sculptures réinventées » ainsi que les récits audio associés sont des interprétations
              artistiques imaginées à partir des sculptures originales. Elles ne représentent ni des
              archives historiques ni les explications officielles de l&apos;artiste.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#BDB7A9]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8E3D8]/85">
              <li>
                <a href="#accueil" className="hover:text-[#BDB7A9] transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#histoire" className="hover:text-[#BDB7A9] transition-colors">
                  L&apos;histoire de la Dhuys
                </a>
              </li>
              <li>
                <a href="#artiste" className="hover:text-[#BDB7A9] transition-colors">
                  L&apos;artiste
                </a>
              </li>
              <li>
                <a href="#galerie" className="hover:text-[#BDB7A9] transition-colors">
                  Accès à la galerie
                </a>
              </li>
              <li>
                <a href="#equipe" className="hover:text-[#BDB7A9] transition-colors">
                  Présentation de l&apos;équipe
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#BDB7A9] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#BDB7A9]">
              Mentions &amp; Crédits
            </p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm">
              <button
                type="button"
                onClick={() => setModalTab('credits')}
                className="text-left text-[#E8E3D8]/90 underline decoration-[#68715A] underline-offset-4 hover:text-[#BDB7A9] cursor-pointer"
              >
                Crédits des photographies, vidéos et musiques
              </button>
              <button
                type="button"
                onClick={() => setModalTab('legal')}
                className="text-left text-[#E8E3D8]/90 underline decoration-[#68715A] underline-offset-4 hover:text-[#BDB7A9] cursor-pointer"
              >
                Mentions légales &amp; Interprétations IA
              </button>
            </div>
            <p className="mt-6 text-xs text-[#89897B]">
              Conception éditoriale : Mael Madjotah Tapfou, Faty Hassak, Kaoutar Mani (EMCD Paris).
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#89897B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Musée Numérique Jacques Servières · Projet EMCD Paris</p>
          <p>De la pierre à l&apos;œuvre d&apos;art : une histoire qui reprend vie.</p>
        </div>
      </div>

      {/* Credits & Legal Modal */}
      {modalTab && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            modalTab === 'credits'
              ? 'Crédits des photographies, vidéos et musiques'
              : 'Mentions légales'
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292B28]/90 p-4"
        >
          <div className="max-h-[86vh] w-full max-w-3xl overflow-y-auto border border-[#89897B] bg-[#E8E3D8] p-6 text-[#292B28] sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#BDB7A9] pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#68715A]">
                  Documentation officielle du musée
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium">
                  {modalTab === 'credits'
                    ? 'Crédits des photographies, vidéos et musiques'
                    : 'Mentions légales & Interprétations IA'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalTab(null)}
                aria-label="Fermer la fenêtre"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#89897B] hover:bg-[#354637] hover:text-[#E8E3D8] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {modalTab === 'credits' ? (
              <div className="mt-6 space-y-4 text-sm">
                <p className="text-[#292B28]/85">
                  Les photographies et vidéos originales des sculptures sont issues des archives
                  fournies pour le projet. Les enregistrements musicaux cambodgiens (Pinpeat, Mohori
                  et musique de cour khmère) sont référencés vers leurs éditions officielles :
                </p>
                <ul className="divide-y divide-[#BDB7A9] border-y border-[#BDB7A9]">
                  {MUSEUM_ARTWORKS.map((art) => (
                    <li key={art.id} className="py-3">
                      <p className="font-medium text-[#292B28]">
                        Média {art.mediaNumber} · {art.title}
                      </p>
                      <p className="text-xs text-[#68715A]">
                        Musique : {art.music.title} — {art.music.ensemble} ({art.music.tradition})
                      </p>
                      <div className="mt-1 flex flex-wrap gap-4 text-xs">
                        {art.music.officialLinks.map((lnk) => (
                          <a
                            key={lnk.url}
                            href={lnk.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#354637] underline underline-offset-4"
                          >
                            {lnk.label}
                          </a>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#292B28]/88">
                <p>
                  <strong>Éditeur du projet :</strong> Projet étudiant conçu et réalisé par Mael
                  Madjotah Tapfou, Faty Hassak et Kaoutar Mani (EMCD Paris) autour du travail du
                  peintre et sculpteur français Jacques Servières.
                </p>
                <p>
                  <strong>Intégrité historique :</strong> Les périodes 1860 et 1939 de l&apos;ancien
                  aqueduc de la Dhuys sont illustrées uniquement par des schémas explicatifs sobres
                  afin de ne jamais inventer de documents d&apos;archives.
                </p>
                <p>
                  <strong>Interprétations créées par intelligence artificielle :</strong> Les visuels
                  de la Collection B (« Les sculptures réinventées ») et les récits poétiques de
                  l&apos;audioguide sont des interprétations artistiques imaginées à partir des
                  sculptures originales de Jacques Servières. Ils ne constituent pas des
                  déclarations officielles de l&apos;artiste.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
