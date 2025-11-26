import { useState, useEffect } from "react";

const announcements = [
	"പ്രൈവറ്റ് രജിസ്ട്രേഷൻ രണ്ടാം സെമസ്റ്റർ റഗുലർ ബിരുദ അസൈൻമെന്റ്",
	"എം.ബി.എ - എക്സിക്യൂട്ടീവ് - ഈവനിംഗ് പ്രോഗ്രാമിലേക്കുള്ള പ്രവേശനം (2025-26) : ഒറിജിനൽ സർട്ടിഫിക്കറ്റ് വെരിഫിക്കേഷൻ",
	"2025 പ്രവേശനം പ്രൈവറ്റ് രജിസ്ട്രേഷൻ ബിരുദ പ്രോഗ്രാം രജിസ്ട്രേഷൻ കാർഡ്",
];

const AnnouncementBar = () => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isFading, setIsFading] = useState(false);

	useEffect(() => {
		const interval = setInterval(() => {
			setIsFading(true);
			setTimeout(() => {
				setCurrentIndex((prev) => (prev + 1) % announcements.length);
				setIsFading(false);
			}, 500);
		}, 5000);

		return () => clearInterval(interval);
	}, []);

	return (
		<div className="bg-slate-900 text-white text-xs md:text-sm py-2 px-4 flex items-center justify-between">
			<div className="container mx-auto flex items-center gap-3 overflow-hidden">
				<span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded animate-pulse shrink-0">
					ANNOUNCEMENT
				</span>
				<p
					className={`truncate font-medium text-slate-200 transition-opacity duration-500 ${
						isFading ? "opacity-0" : "opacity-100"
					}`}
				>
					{announcements[currentIndex]}
				</p>
			</div>
		</div>
	);
};

export default AnnouncementBar;
