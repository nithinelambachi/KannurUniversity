import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react';

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-sm">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
      <div className="space-y-4">
        <h4 className="text-white text-lg font-bold mb-2">Kannur University</h4>
        <p className="leading-relaxed">
          Re-accredited by NAAC with 'B++' Grade. <br /> Empowering society through education.
        </p>
        <div className="flex gap-4 pt-2">
          {[Facebook, Twitter, Linkedin, Youtube].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 hover:text-white transition"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Academics</h4>
        <ul className="space-y-2">
          {['Departments', 'Affiliated Colleges', 'Syllabus', 'Results'].map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-teal-400 transition">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Student Corner</h4>
        <ul className="space-y-2">
          {['Student Portal', 'Scholarships', 'Examination', 'Grievance Cell'].map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-teal-400 transition">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Contact Us</h4>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <MapPin size={16} className="shrink-0 mt-1 text-teal-500" />
            <span>Thavakkara, Kannur, Kerala</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={16} className="shrink-0 text-teal-500" />
            <span>0497 2715185</span>
          </li>
          <li className="flex items-center gap-3">
            <Mail size={16} className="shrink-0 text-teal-500" />
            <span>registrar@kannuruniv.ac.in</span>
          </li>
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;

