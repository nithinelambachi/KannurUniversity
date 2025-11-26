import { Globe, Search } from 'lucide-react';

const UtilityBar = () => (
  <div className="bg-teal-700 text-teal-50 text-xs py-2 border-b border-teal-800 hidden lg:block">
    <div className="container mx-auto px-4 flex justify-between items-center">
      <div className="flex items-center gap-6 font-medium">
        <div className="flex items-center gap-2 cursor-pointer hover:text-white transition">
          <Globe size={14} />
          <span>English</span>
          <span className="opacity-50">|</span>
          <span>മലയാളം</span>
        </div>
        <a href="#" className="hover:text-white transition">
          K-REAP
        </a>
        <a href="#" className="hover:text-white transition">
          WhatsApp Channel
        </a>
      </div>
      <div className="flex items-center gap-6">
        <nav className="flex gap-4">
          {['ANNOUNCEMENTS', 'EXAM PRESS', 'TENDERS', 'CAREERS', 'RTI', 'CONTACT US'].map((item) => (
            <a key={item} href="#" className="hover:text-amber-400 transition font-semibold tracking-wide">
              {item}
            </a>
          ))}
        </nav>
        <div className="h-4 w-px bg-teal-600"></div>
        <div className="flex items-center bg-teal-800/50 rounded px-2 py-1">
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none focus:outline-none text-white placeholder-teal-300 w-32"
          />
          <Search size={14} className="text-teal-300" />
        </div>
      </div>
    </div>
  </div>
);

export default UtilityBar;
