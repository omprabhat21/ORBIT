import Sidebar from './Sidebar';
import Navbar from './Navbar';
import TrendingPanel from '../trending/TrendingPanel';

export default function Layout({ children, showPanel = true }) {
  return (
    <div className="flex min-h-screen bg-orbit-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
      {showPanel && (
        <div className="hidden xl:block w-72 bg-orbit-bg">
          <TrendingPanel />
        </div>
      )}
    </div>
  );
}
