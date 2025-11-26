import { BookOpen, CreditCard, FileText, GraduationCap, Microscope, UserPlus } from 'lucide-react';

const quickAccessItems = [
  { icon: UserPlus, label: 'Admission', color: 'text-blue-600' },
  { icon: GraduationCap, label: 'IQAC', color: 'text-emerald-600' },
  { icon: FileText, label: 'Examination', color: 'text-purple-600' },
  { icon: BookOpen, label: 'E-Resources', color: 'text-amber-600' },
  { icon: Microscope, label: 'Research', color: 'text-rose-600' },
  { icon: CreditCard, label: 'Online Payment', color: 'text-teal-600' },
];

const QuickAccessGrid = () => (
  <section className="container mx-auto px-3 sm:px-4 -mt-10 md:-mt-12 relative z-30">
    <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
      {quickAccessItems.map((item, idx) => (
        <a
          key={idx}
          href="#"
          className="bg-white p-3 sm:p-4 md:p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 flex flex-col items-center justify-center gap-2 sm:gap-3 border border-slate-100 group"
        >
          <div className={`p-2.5 sm:p-3 md:p-4 bg-slate-50 rounded-full group-hover:bg-slate-100 transition ${item.color}`}>
            <item.icon size={22} className="sm:size-[26px] md:size-[28px]" />
          </div>
          <span className="font-semibold text-[11px] sm:text-xs md:text-sm text-slate-700 group-hover:text-teal-800 text-center">
            {item.label}
          </span>
        </a>
      ))}
    </div>
  </section>
);

export default QuickAccessGrid;

