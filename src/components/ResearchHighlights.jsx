import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";

const researchItems = [
	{
		image: "https://www.kannuruniversity.ac.in/media/images/DSC_0814-2-1024x681_6XrcBvD.original.jpg",
		title: "Carbon Sequestration in Mangrove Ecosystems",
		description:
			"A Comparative Study on the Carbon Sequestration Potential of Disturbed and Undisturbed Mangrove Ecosystems in Kannur District, Kerala.",
		link: "/media/documents/carbon_sequestration_2024.pdf",
	},
	{
		image: "https://www.kannuruniversity.ac.in/media/images/3955_protein.original.jpg",
		title: "High-Performance Li-ion Battery Anodes from Arecanut Husk",
		description:
			"A green and sustainable approach for the large-scale production of Si-based Lithium-ion Battery anode materials from Arecanut husk.",
		link: "/media/documents/1_PDFsam_pagination_MLBLUE_134878_1.pdf",
	},
	{
		image: "https://www.kannuruniversity.ac.in/media/images/978-981-19-4336-2_1.original.png",
		title: "Microbial Biodiversity, Biotechnology and Ecosystem Sustainability",
		description:
			"Covers recent topics in microbial biodiversity, processing, and bioprocessing of diverse resources.",
		link: "/media/documents/sabu.pdf",
	},
	{
		image: "https://www.kannuruniversity.ac.in/media/images/qre.2917-1_1.original.png",
		title: "Quality and Reliability Engineering International",
		description:
			"An additive power-transformed half-logistic model and its applications in reliability.",
		link: "/media/documents/An_additive_power-transformed.pdf",
	},
	{
		image: "https://www.kannuruniversity.ac.in/media/images/Cu_paper_image.original.jpg",
		title: "Cu Doped Graphitic C3N4 for Sensing Applications",
		description:
			"Copper doped carbon nitride for p-nitrophenol reduction and paracetamol sensor applications.",
		link: "/media/documents/1_PDFsam_Cu_doped.pdf",
	},
	{
		image: "https://www.kannuruniversity.ac.in/media/original_images/Arecanut_Battery.png",
		title: "Mycobacterium Smegmatis Oxidoreductase Study",
		description:
			"MSMEG_3955 is a FMN bound favoprotein, which exits as a trimer under in vitro conditions.",
		link: "/media/documents/s12866-021-02330-y_1-1.pdf",
	},
];

const ResearchHighlights = () => {
	const scrollContainerRef = useRef(null);

	const handleScroll = (direction) => {
		const container = scrollContainerRef.current;
		if (container) {
			const scrollAmount = 366;
			const newScrollLeft =
				direction === "left"
					? container.scrollLeft - scrollAmount
					: container.scrollLeft + scrollAmount;
			container.scrollTo({ left: newScrollLeft, behavior: "smooth" });
		}
	};

	return (
		<section className="bg-teal-900 text-white py-16">
			<div className="container mx-auto px-4">
				<div className="text-center mb-12">
					<h2 className="text-3xl font-bold mb-2">
						RESEARCH HIGHLIGHTS
					</h2>
					<p className="text-teal-200 max-w-2xl mx-auto">
						Research, Innovations and Discoveries at Kannur
						University
					</p>
					<div className="mt-4 h-1 w-20 bg-teal-500 mx-auto rounded-full"></div>
				</div>
				<div
					ref={scrollContainerRef}
					className="flex overflow-x-auto pb-8 gap-8 scrollbar-hide"
				>
					{[...researchItems, ...researchItems].map((item, index) => (
						<div
							key={`${item.title}-${index}`}
							className="flex-shrink-0 w-[350px]"
						>
							<ResearchCard {...item} />
						</div>
					))}
				</div>
				<div className="flex justify-center items-center gap-4 mt-8">
					<button
						onClick={() => handleScroll("left")}
						className="p-2 rounded-full border border-teal-600 text-teal-300 hover:bg-teal-800 transition"
					>
						<ArrowLeft size={20} />
					</button>
					<button
						onClick={() => handleScroll("right")}
						className="p-2 rounded-full border border-teal-600 text-teal-300 hover:bg-teal-800 transition"
					>
						<ArrowRight size={20} />
					</button>
				</div>
			</div>
		</section>
	);
};

const ResearchCard = ({ image, title, description, link }) => (
	<div className="bg-teal-800/50 rounded-xl border border-teal-700/50 overflow-hidden flex flex-col group transition-all hover:border-teal-500 hover:shadow-2xl hover:shadow-teal-900/50">
		<div className="h-48 bg-teal-900 overflow-hidden">
			<img
				src={image}
				alt={title}
				className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
			/>
		</div>
		<div className="p-6 flex flex-col flex-grow">
			<h3 className="font-bold text-lg text-white mb-2 leading-snug flex-grow">
				{title}
			</h3>
			<p className="text-teal-200 text-sm mb-4 leading-relaxed line-clamp-3">
				{description}
			</p>
			<div className="mt-auto">
				<a
					href={link}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 group-hover:text-amber-300 transition"
				>
					Read More
					<ArrowRight
						size={16}
						className="transition-transform group-hover:translate-x-1"
					/>
				</a>
			</div>
		</div>
	</div>
);

export default ResearchHighlights;
