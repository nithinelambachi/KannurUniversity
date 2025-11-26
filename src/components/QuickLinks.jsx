import { ChevronRight } from 'lucide-react';

const links = [
  'Result Portal',
  'Syllabus Download',
  'Anti-Ragging Cell',
  'Placement Cell',
  'Grievance Redressal',
  'e-Governance Portal',
  'Student Support Desk',
];

const QuickLinks = () => (
  <div className="bg-slate-100 rounded-xl p-6">
    <h3 className="font-bold text-slate-800 mb-4">Quick Links</h3>
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={link}>
          <a
            href="#"
            className="flex items-center justify-between text-sm text-slate-600 hover:text-teal-700 bg-white p-3 rounded-lg border border-slate-200 shadow-sm hover:shadow transition"
          >
            {link} <ChevronRight size={14} className="text-slate-300" />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default QuickLinks;

