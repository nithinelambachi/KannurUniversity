import AnnouncementBar from './components/AnnouncementBar.jsx';
import UtilityBar from './components/UtilityBar.jsx';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import QuickAccessGrid from './components/QuickAccessGrid.jsx';
import MainContent from './components/MainContent.jsx';
import ResearchHighlights from './components/ResearchHighlights.jsx';
import Footer from './components/Footer.jsx';
import ChatWidget from './components/ChatWidget.jsx';

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <AnnouncementBar />
      <UtilityBar />
      <Navbar />
      <HeroSection />
      <QuickAccessGrid />
      <MainContent />
      <ResearchHighlights />
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;
