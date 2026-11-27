import { TEAM_MEMBERS } from '../data/museumData';

export function TeamSection() {
  return (
    <section
      id="equipe"
      className="border-b border-[#BDB7A9] bg-[#E8E3D8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
            Chapitre 04 · Notre équipe — Qui sommes-nous ?
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl lg:text-5xl">
            TROIS PERSONNALITÉS, TROIS UNIVERS, UNE AMBITION COMMUNE.
          </h2>
        </div>

        <div className="mt-8 space-y-4 text-base leading-relaxed text-[#292B28]/88 max-w-3xl">
          <p>
            Nous sommes Mael Madjotah Tapfou, Faty Hassak et Kaoutar Mani, trois étudiants à EMCD
            Paris, réunis autour d&apos;un projet commun : imaginer et concevoir un site internet
            innovant pour Jacques Servières, artiste français peintre et sculpteur.
          </p>
          <p>
            Bien que nous ayons des centres d&apos;intérêt différents, nous partageons la même envie
            d&apos;entreprendre, de créer et de donner vie à nos idées.
          </p>
        </div>

        {/* Team Trio Grid */}
        <div className="mt-12 grid grid-cols-1 gap-px border border-[#BDB7A9] bg-[#BDB7A9] md:grid-cols-3">
          {TEAM_MEMBERS.map((member, index) => (
            <article key={member.name} className="flex flex-col justify-between bg-[#E8E3D8] p-7">
              <div>
                <div className="flex items-center justify-between text-xs text-[#68715A]">
                  <span className="uppercase tracking-[0.14em]">{member.school}</span>
                  <span className="tabular-nums font-medium">0{index + 1}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#292B28]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#354637]">{member.role}</p>
                <div className="my-5 h-px w-12 bg-[#89897B]/60" />
                <p className="text-sm leading-relaxed text-[#292B28]/85">{member.bio}</p>
              </div>

              <p className="mt-6 border-t border-[#BDB7A9]/60 pt-4 text-xs text-[#68715A]">
                {member.focus}
              </p>
            </article>
          ))}
        </div>

        {/* Common Vision */}
        <div className="mt-12 border border-[#354637]/40 bg-[#354637] p-8 text-[#E8E3D8] sm:p-10">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#BDB7A9]">
            NOTRE VISION COMMUNE
          </p>
          <h3 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
            Faire de nos différences une véritable force
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-6 text-sm leading-relaxed text-[#E8E3D8]/90 md:grid-cols-2">
            <p>
              Trois personnalités, trois façons de voir le monde, mais une ambition partagée : faire
              de nos différences une véritable force. À travers ce projet, nous souhaitons réunir
              nos idées, notre créativité et nos compétences pour concevoir une expérience digitale
              originale et innovante.
            </p>
            <p>
              Notre objectif est de dépasser le simple cadre d&apos;un site vitrine pour proposer
              une véritable immersion dans l&apos;univers artistique de Jacques Servières, mettre en
              valeur ses peintures et sculptures et permettre au public de découvrir son travail
              autrement. Notre ambition : associer art, créativité et innovation pour donner une
              nouvelle dimension à son univers artistique.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
