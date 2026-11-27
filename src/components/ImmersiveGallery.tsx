import { useState } from 'react';
import { RoomOneCreation } from './RoomOneCreation';
import { RoomTwoFaces } from './RoomTwoFaces';
import { RoomThreePerspectives } from './RoomThreePerspectives';

export type ExhibitionRoomId = 'espace-1' | 'espace-2' | 'espace-3';

const ROOMS: { id: ExhibitionRoomId; index: string; title: string; subtitle: string }[] = [
  {
    id: 'espace-1',
    index: 'Espace 1',
    title: 'De la pierre à la création',
    subtitle: 'Films & métamorphose',
  },
  {
    id: 'espace-2',
    index: 'Espace 2',
    title: 'Les visages de la pierre',
    subtitle: 'Originales & réinterprétations IA',
  },
  {
    id: 'espace-3',
    index: 'Espace 3',
    title: 'Au-delà du premier regard',
    subtitle: 'Angles, détails & orbite 360°',
  },
];

export function ImmersiveGallery() {
  const [activeRoom, setActiveRoom] = useState<ExhibitionRoomId>('espace-2');

  return (
    <section
      id="galerie"
      className="border-b border-[#BDB7A9] bg-[#BDB7A9]/18 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#68715A]">
              Chapitre 03 · Cœur du musée numérique
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#292B28] sm:text-4xl lg:text-5xl">
              La Galerie Immersive
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#292B28]/80">
            Trois salles d&apos;exposition complémentaires pour observer la genèse des formes,
            contempler les sculptures originales et leurs évocations vivantes, puis explorer chaque
            relief sous de nouveaux angles.
          </p>
        </div>

        {/* Three Exhibition Rooms Switcher */}
        <div
          role="tablist"
          aria-label="Salles de la galerie immersive"
          className="grid grid-cols-1 gap-3 border-y border-[#BDB7A9] py-6 md:grid-cols-3"
        >
          {ROOMS.map((room) => {
            const active = room.id === activeRoom;
            return (
              <button
                key={room.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveRoom(room.id)}
                className={`flex flex-col items-start border p-5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354637] ${
                  active
                    ? 'border-[#354637] bg-[#354637] text-[#E8E3D8]'
                    : 'border-[#BDB7A9] bg-[#E8E3D8] text-[#292B28] hover:border-[#68715A]'
                }`}
              >
                <span
                  className={`text-xs font-medium tracking-[0.16em] uppercase ${
                    active ? 'text-[#BDB7A9]' : 'text-[#68715A]'
                  }`}
                >
                  {room.index}
                </span>
                <span className="mt-1.5 font-serif text-2xl font-medium">{room.title}</span>
                <span
                  className={`mt-1 text-xs ${
                    active ? 'text-[#E8E3D8]/80' : 'text-[#292B28]/70'
                  }`}
                >
                  {room.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Room Canvas */}
        <div className="pt-10 transition-opacity duration-300">
          {activeRoom === 'espace-1' && <RoomOneCreation />}
          {activeRoom === 'espace-2' && <RoomTwoFaces />}
          {activeRoom === 'espace-3' && <RoomThreePerspectives />}
        </div>
      </div>
    </section>
  );
}
