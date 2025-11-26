import { Bell, BookOpen, ChevronRight } from "lucide-react";
import BgImage from "../assets/Bgimage.png";

const HeroSection = () => (
	<section className="relative bg-slate-900 text-white overflow-hidden h-[40vh] md:h-[50vh] flex flex-col justify-between">
		<img
			src={BgImage}
			alt="Kannur University Campus"
			className="absolute inset-0 w-full h-full "
		/>
		<div className="container mx-auto px-4 relative z-20 w-full pt-8 md:pt-12 text-center animate-fade-in-down ">
			<div className="inline-flex items-center gap-2 bg-amber-500/20 text-white px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest border border-amber-500/30">
				<div className="flex items-center gap-2 animate-pulse">
					<Bell size={12} /> Admissions Open 2025-26
				</div>
			</div>
		</div>
	</section>
);

export default HeroSection;
