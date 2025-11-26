import { useEffect, useRef } from "react";
import { Bell } from "lucide-react";

const notices = [
	{
		text: "Ph.D Entrance 2025 Applications Now Open",
		time: "09:15 AM • Research Wing",
	},
	{
		text: "Exam Postponed: 3rd Sem B.Tech – New Date 12 May",
		time: "10:30 AM • Controller of Exams",
	},
	{
		text: "Tender Notice Phase II – Campus Networking Upgrade",
		time: "11:00 AM • Purchase Dept.",
	},
	{
		text: "Faculty Recruitment – Commerce & Management Studies",
		time: "12:45 PM • HR Cell",
	},
	{
		text: "Academic Council Meeting Minutes Published",
		time: "02:20 PM • Registrar",
	},
	{
		text: "Hostel Allotment List for 2025 Batch Released",
		time: "03:10 PM • Student Welfare",
	},
	{
		text: "NAAC Mock Peer Team Visit Scheduled Next Week",
		time: "04:00 PM • IQAC",
	},
	{
		text: "Library Extends Working Hours During Exams",
		time: "05:30 PM • University Library",
	},
];

const NoticeBoard = () => {
	const scrollRef = useRef(null);

	useEffect(() => {
		const container = scrollRef.current;
		if (!container) return;

		let frame;
		let scrollPosition = 0;

		const autoScroll = () => {
			scrollPosition += 0.25;
			if (scrollPosition >= container.scrollHeight / 2) {
				scrollPosition = 0;
			}
			container.scrollTop = scrollPosition;
			frame = requestAnimationFrame(autoScroll);
		};

		frame = requestAnimationFrame(autoScroll);
		return () => cancelAnimationFrame(frame);
	}, []);

	return (
		<div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
			<div className="bg-teal-700 p-4 flex justify-between items-center">
				<h3 className="text-white font-bold flex items-center gap-2">
					<Bell size={18} /> Official Notices
				</h3>
				<span className="text-teal-200 text-xs">Live Updates</span>
			</div>
			<div
				ref={scrollRef}
				className="divide-y divide-slate-100 max-h-[400px] overflow-y-hidden"
			>
				{[...notices, ...notices].map((notice, i) => (
					<div
						key={`${notice.text}-${i}`}
						className="p-4 hover:bg-slate-50 transition cursor-pointer group"
					>
						<p className="text-sm text-slate-700 group-hover:text-teal-700 font-medium leading-snug">
							{notice.text}
						</p>
						<span className="text-xs text-slate-400 mt-1 block">
							{notice.time}
						</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default NoticeBoard;
