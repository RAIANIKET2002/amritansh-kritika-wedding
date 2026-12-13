import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { useWeddingAudio } from './audio/useWeddingAudio';
import { audioManager } from './audio/AudioManager';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { InvitationOpening } from './components/sections/InvitationOpening';
import { GrandHero } from './components/sections/GrandHero';
import { InvitationMessage } from './components/sections/InvitationMessage';
import { MeetTheCouple } from './components/sections/MeetTheCouple';
import { WeddingCelebrations } from './components/sections/WeddingCelebrations';
import { VenueDirections } from './components/sections/VenueDirections';
import { FamilyAcknowledgements } from './components/sections/FamilyAcknowledgements';
import { FinalBlessing } from './components/sections/FinalBlessing';

const WeddingExperience: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);
  const { isMuted, toggleMute, unlockAndStart } = useWeddingAudio(isOpened);

  useEffect(() => {
    return () => {
      audioManager.dispose();
    };
  }, []);

  const handleOpenInvitation = () => {
    unlockAndStart();
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#46352C] relative">
      <AnimatePresence>
        {!isOpened && <InvitationOpening onOpen={handleOpenInvitation} />}
      </AnimatePresence>

      {isOpened && (
        <>
          <ScrollProgress />
          <Navbar isMuted={isMuted} onToggleMute={toggleMute} />
          <main>
            <GrandHero />
            <InvitationMessage />
            <MeetTheCouple />
            <WeddingCelebrations />
            <VenueDirections />
            <FamilyAcknowledgements />
          </main>
          <FinalBlessing />
        </>
      )}
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <WeddingExperience />
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
