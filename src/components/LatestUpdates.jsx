import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, FileText, GraduationCap } from 'lucide-react';

const newsItems = [
  {
		image: "https://www.kannuruniversity.ac.in/media/images/DSC_0814-2-1024x681_6XrcBvD.original.jpg",
    month: 'Apr',
    day: '03',
    tag: 'SEMINAR',
    title: 'International Seminar on New Horizons in Material Science',
  },
  {
		image: "https://www.kannuruniversity.ac.in/media/images/3955_protein.original.jpg",
    month: 'Mar',
    day: '17',
    tag: 'SPORTS SCIENCE',
    title: 'SPESS Kannur University & Saveetha Deemed University Collaboration',
  },
  {
		image: "https://www.kannuruniversity.ac.in/media/images/978-981-19-4336-2_1.original.png",
    month: 'Mar',
    day: '05',
    tag: 'RESEARCH',
    title: 'Kannur University Researchers Publish Breakthrough Study on Coastal Resilience',
  },
  {
		image: "https://www.kannuruniversity.ac.in/media/images/qre.2917-1_1.original.png",
    month: 'Feb',
    day: '22',
    tag: 'CULTURE',
    title: 'University Arts Festival Showcases 120+ Performances Across Campus',
  },
  {
		image: "https://www.kannuruniversity.ac.in/media/images/3955_protein.original.jpg",
    month: 'Mar',
    day: '17',
    tag: 'SPORTS SCIENCE',
    title: 'SPESS Kannur University & Saveetha Deemed University Collaboration',
  },
  {
		image: "https://www.kannuruniversity.ac.in/media/images/978-981-19-4336-2_1.original.png",
    month: 'Mar',
    day: '05',
    tag: 'RESEARCH',
    title: 'Kannur University Researchers Publish Breakthrough Study on Coastal Resilience',
  },
];

const textUpdates = [
  { title: 'MBA Executive Evening Program 2025-26', icon: FileText, color: 'text-teal-700', bg: 'bg-teal-50' },
  { title: 'South Zone Arts Festival Winners', icon: GraduationCap, color: 'text-amber-600', bg: 'bg-amber-50' },
  { title: 'NSS Mega Cleanup Drive 2025', icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { title: 'Open Elective Registration Opens', icon: GraduationCap, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { title: 'South Zone Arts Festival Winners', icon: GraduationCap, color: 'text-amber-600', bg: 'bg-amber-50' },
  { title: 'NSS Mega Cleanup Drive 2025', icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' }
];

const chunkArray = (array, size) =>
  Array.from(
    { length: Math.ceil(array.length / size) },
    (_, index) => array.slice(index * size, index * size + size),
  );

// Show up to 4 cards per "page" in each carousel
const newsChunks = chunkArray(newsItems, 4);
const textUpdateChunks = chunkArray(textUpdates, 4);

const LatestUpdates = () => {
  const [newsIndex, setNewsIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);

  const currentNews = useMemo(() => newsChunks[newsIndex], [newsIndex]);
  const currentTextUpdates = useMemo(() => textUpdateChunks[textIndex], [textIndex]);

  const handleNewsNav = (direction) => {
    setNewsIndex((prev) => {
      if (direction === 'prev') {
        return prev === 0 ? newsChunks.length - 1 : prev - 1;
      }
      return prev === newsChunks.length - 1 ? 0 : prev + 1;
    });
  };

  const handleTextNav = (direction) => {
    setTextIndex((prev) => {
      if (direction === 'prev') {
        return prev === 0 ? textUpdateChunks.length - 1 : prev - 1;
      }
      return prev === textUpdateChunks.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <span className="w-2 h-8 bg-teal-600 rounded-full"></span> Latest Updates
        </h2>
        <div className="flex gap-2">
          <button
            aria-label="Previous updates"
            onClick={() => handleNewsNav('prev')}
            className="p-2 rounded-full border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 transition"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            aria-label="Next updates"
            onClick={() => handleNewsNav('next')}
            className="p-2 rounded-full border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 transition"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {currentNews.map((item, idx) => (
          <div
            key={`${item.title}-${idx}`}
            className={idx > 0 ? 'hidden md:block' : ''}
          >
            <NewsCard {...item} />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4">
        <h3 className="text-lg font-semibold text-slate-800">Quick Announcements</h3>
        <div className="flex gap-2">
          <button
            aria-label="Previous announcements"
            onClick={() => handleTextNav('prev')}
            className="p-2 rounded-full border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 transition"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            aria-label="Next announcements"
            onClick={() => handleTextNav('next')}
            className="p-2 rounded-full border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 transition"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentTextUpdates.map((item, idx) => (
          <div
            key={item.title}
            className={idx > 1 ? 'hidden md:block' : ''}
          >
            <TextUpdate {...item} />
          </div>
        ))}
      </div>
    </section>
  );
};

const NewsCard = ({ image, month, day, tag, title }) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition">
    <div className="h-40 bg-slate-200 relative">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-center shadow-sm">
        <span className="block text-xs font-bold text-slate-500 uppercase">{month}</span>
        <span className="block text-xl font-bold text-teal-700">{day}</span>
      </div>
    </div>
    <div className="p-5">
      <span className="text-xs font-semibold text-teal-600 mb-2 block">{tag}</span>
      <h3 className="font-bold text-lg text-slate-800 mb-2 line-clamp-2">{title}</h3>
      <a href="#" className="text-sm font-semibold text-teal-700 flex items-center gap-1 hover:gap-2 transition-all">
        Read Details <ArrowRight size={14} />
      </a>
    </div>
  </div>
);

const TextUpdate = ({ title, icon, color, bg }) => {
  const Icon = icon;
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:border-teal-200 transition">
      <div className="flex items-start gap-4">
        <div className={`${bg} ${color} p-2 rounded-lg shrink-0`}>
          <Icon size={20} />
        </div>
        <div>
          <h4 className="font-bold text-slate-800 text-sm mb-1">{title}</h4>
          <span className="text-xs font-medium text-slate-400">Updated recently</span>
        </div>
      </div>
    </div>
  );
};

export default LatestUpdates;

