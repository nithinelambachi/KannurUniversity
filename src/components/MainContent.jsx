import LatestUpdates from './LatestUpdates';
import NoticeBoard from './NoticeBoard';
import QuickLinks from './QuickLinks';

const MainContent = () => (
  <main className="container mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
    <div className="lg:col-span-2 space-y-8">
      <LatestUpdates />
    </div>
    <div className="lg:col-span-1 space-y-8">
      <NoticeBoard />
      <QuickLinks />
    </div>
  </main>
);

export default MainContent;

