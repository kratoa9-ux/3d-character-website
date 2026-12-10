/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AgencyPanel, type PanelTopic } from './components/AgencyPanel';
import { BackgroundVideo } from './components/BackgroundVideo';
import { HeroSection } from './components/HeroSection';
import { Navbar, type NavDestination } from './components/Navbar';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState<PanelTopic | null>(null);

  const handleSelectDestination = (destination: NavDestination) => {
    setMenuOpen(false);
    setActiveTopic(destination);
  };

  const handleResetHome = () => {
    setMenuOpen(false);
    setActiveTopic(null);
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-white overflow-hidden">
      <BackgroundVideo />
      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onSelectDestination={handleSelectDestination}
        onResetHome={handleResetHome}
      />
      <HeroSection onSelectAction={(action) => setActiveTopic(action)} />
      <AgencyPanel
        topic={activeTopic}
        onClose={() => setActiveTopic(null)}
        onSwitchTopic={(topic) => setActiveTopic(topic)}
      />
    </div>
  );
}
