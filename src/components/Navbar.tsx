import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onEnterExhibition: () => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#histoire', label: "L'histoire" },
  { href: '#artiste', label: "L'artiste" },
  { href: '#galerie', label: 'Galerie immersive' },
  { href: '#equipe', label: 'Notre équipe' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onEnterExhibition }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#BDB7A9]/70 bg-[#E8E3D8]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#accueil"
          className="font-serif text-xl font-semibold tracking-tight text-[#292B28] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#354637]"
        >
          Jacques Servières
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#292B28]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-[#354637] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#354637] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#354637]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnterExhibition}
            className="hidden sm:inline-flex items-center justify-center bg-[#354637] px-4 py-2 text-xs font-medium tracking-wide text-[#E8E3D8] transition-colors hover:bg-[#292B28] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354637]"
          >
            Entrer dans l&apos;exposition
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#BDB7A9] text-[#292B28] lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354637]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menu mobile"
          className="border-t border-[#BDB7A9]/60 bg-[#E8E3D8] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-[#292B28] border-b border-[#BDB7A9]/40 last:border-b-0 hover:text-[#354637]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onEnterExhibition();
              }}
              className="mt-3 w-full bg-[#354637] px-4 py-3 text-sm font-medium text-[#E8E3D8] hover:bg-[#292B28] cursor-pointer"
            >
              Entrer dans l&apos;exposition
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
