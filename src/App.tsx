import { AudioGuideProvider } from './context/AudioGuideContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HistoryTimeline } from './components/HistoryTimeline';
import { ArtistSection } from './components/ArtistSection';
import { ImmersiveGallery } from './components/ImmersiveGallery';
import { TeamSection } from './components/TeamSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AudioGuideBar } from './components/AudioGuideBar';

export default function App() {
  const handleEnterExhibition = () => {
    const galleryEl = document.getElementById('galerie');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AudioGuideProvider>
      <div className="min-h-screen bg-[#E8E3D8] text-[#292B28]">
        <Navbar onEnterExhibition={handleEnterExhibition} />
        <main>
          <HeroSection onEnterExhibition={handleEnterExhibition} />
          <HistoryTimeline />
          <ArtistSection />
          <ImmersiveGallery />
          <TeamSection />
          <ContactSection />
        </main>
        <Footer />
        <AudioGuideBar />
      </div>
    </AudioGuideProvider>
  );
}
