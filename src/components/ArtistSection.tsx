import { ARTIST_ATELIER_PORTRAIT } from '../data/museumData';

export function ArtistSection() {
  return (
    <section
      id="artiste"
      className="border-b border-[#BDB7A9] bg-[#E8E3D8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Portrait Plate */}
          <div className="lg:col-span-5">
            <figure className="border border-[#BDB7A9] bg-[#BDB7A9]/25 p-3">
              <div className="aspect-[3/2] overflow-hidden bg-[#292B28]">
                <img
                  src={ARTIST_ATELIER_PORTRAIT}
                  alt="Photographie de l'artiste peintre et sculpteur Jacques Servières"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 px-1 text-xs italic leading-relaxed text-[#68715A]">
                Jacques Servières — Peintre et sculpteur, créateur du Jardin de sculptures de la
                Dhuys à Chessy.
              </figcaption>
            </figure>
          </div>

          {/* Biography & Artistic Path */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
              Chapitre 02 · Portrait d&apos;artiste
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl lg:text-5xl">
              Jacques Servières, peintre et sculpteur
            </h2>

            <div className="my-7 h-px w-20 bg-[#89897B]" />

            <div className="space-y-4 text-base leading-relaxed text-[#292B28]/90 max-w-2xl first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#354637]">
              <p>
                Jacques Servières est un artiste français qui pratique à la fois la peinture et la
                sculpture. Il s&apos;est notamment fait connaître grâce à la réalisation d&apos;une
                quarantaine de sculptures monumentales en pierre dans le Jardin de sculptures de la
                Dhuys, à Chessy, en Seine-et-Marne.
              </p>
              <p>
                Après près de 30 ans consacrés à la sculpture, il s&apos;est progressivement tourné
                vers la peinture. Il représente notamment les paysages, les rues, les habitants et
                les scènes de vie quotidienne.
              </p>
              <p>
                Il a également voyagé dans de nombreux pays en tant que reporter graphique pour les
                Alliances françaises.
              </p>
              <p>
                Son travail artistique se caractérise par son observation du quotidien, son intérêt
                pour les lieux et les personnes, ainsi que par sa volonté de raconter une histoire à
                travers ses œuvres.
              </p>
            </div>

            {/* Parcours, Inspirations, Techniques */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#BDB7A9] pt-8 sm:grid-cols-3">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#354637]">
                  Parcours artistique
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#292B28]/80">
                  Trois décennies de taille monumentale en plein air à Chessy, prolongées par le
                  dessin de voyage et la peinture figurative en France et à l&apos;étranger.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#354637]">
                  Inspirations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#292B28]/80">
                  L&apos;architecture sacrée et les bas-reliefs d&apos;Angkor au Cambodge, les
                  civilisations anciennes, le bestiaire mythique et la vie quotidienne des rues.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#354637]">
                  Techniques
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#292B28]/80">
                  Taille directe et assemblage de blocs calcaires monumentaux jusqu&apos;à 4 mètres,
                  esquisse sur le motif pour les Alliances françaises et peinture sur toile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
