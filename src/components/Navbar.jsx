import { useState, useEffect } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Logo from "../assets/logo.png";

const navSections = [
	{ title: "HOME", items: null },
	{
		title: "ABOUT",
		items: ["History", "Mission & Vision", "Administration"],
	},
	{ title: "ACADEMICS", items: ["Departments", "Courses", "Syllabus"] },
	{
		title: "CENTRAL FACILITIES",
		items: ["Library", "Laboratories", "Hostels"],
	},
	{ title: "INFODESK", items: ["Notices", "Downloads", "RTI"] },
	{
		title: "STUDENT SERVICES",
		items: [
			"Student Portal",
			"Scholarships",
			"Examination",
			"Grievance Cell",
		],
	},
];

const NavDropdown = ({ title, items }) => {
	if (!items) {
		return (
			<a
				href="#"
				className="px-4 py-2 hover:text-teal-700 hover:bg-slate-50 rounded-lg transition"
			>
				{title}
			</a>
		);
	}

	return (
		<div className="group relative">
			<button className="flex items-center gap-1 px-4 py-2 hover:text-teal-700 hover:bg-slate-50 rounded-lg transition">
				{title} <ChevronDown size={14} />
			</button>
			<div className="absolute top-full left-0 w-48 bg-white shadow-xl rounded-lg border border-slate-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 z-50">
				{items.map((item) => (
					<a
						key={item}
						href="#"
						className="block px-4 py-2 hover:bg-slate-50 hover:text-teal-700"
					>
						{item}
					</a>
				))}
			</div>
		</div>
	);
};

const Navbar = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [mobileSubmenus, setMobileSubmenus] = useState({});

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const toggleMobileSubmenu = (title) => {
		setMobileSubmenus((prev) => {
			const isCurrentlyOpen = !!prev[title];
			if (isCurrentlyOpen) {
				return { [title]: false };
			}
			return { [title]: true };
		});
	};

	return (
		<nav
			className={`sticky top-0 z-50 transition-all duration-300 border-b border-slate-100 ${
				isScrolled
					? "bg-white/95 backdrop-blur shadow-md py-2"
					: "bg-white py-4"
			}`}
		>
			<div className="container mx-auto px-3 sm:px-4 md:px-6 flex justify-between items-center">
				<div className="flex items-center gap-3">
					<img
						src={Logo}
						alt="Logo"
						className="h-8 sm:h-10 md:h-12 w-auto object-contain"
					/>
				</div>

				<div className="hidden lg:flex items-center gap-1 font-bold text-sm text-slate-700">
					{navSections.map((section) => (
						<NavDropdown
							key={section.title}
							title={section.title}
							items={section.items}
						/>
					))}
				</div>

				<div className="lg:hidden flex items-center gap-4">
					<button className="text-slate-600">
						<Search size={20} />
					</button>
					<button
						onClick={() => setMobileMenuOpen((prev) => !prev)}
						className="text-teal-800"
					>
						{mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
					</button>
				</div>
			</div>

			{mobileMenuOpen && (
				<div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-lg p-4 flex flex-col gap-3 text-slate-700 font-medium max-h-[80vh] overflow-y-auto">
					{navSections.map((section) => {
						const hasSubmenu =
							Array.isArray(section.items) &&
							section.items.length > 0;
						const isOpen = !!mobileSubmenus[section.title];
						return (
							<div
								key={section.title}
								className="border-b border-slate-50 pb-2"
							>
								<button
									className="w-full flex justify-between items-center py-2 text-left"
									onClick={() =>
										hasSubmenu
											? toggleMobileSubmenu(section.title)
											: null
									}
								>
									{section.title}
									{hasSubmenu && (
										<ChevronDown
											size={16}
											className={`${
												isOpen ? "rotate-180" : ""
											} transition-transform`}
										/>
									)}
								</button>
								{hasSubmenu && isOpen && (
									<div className="pl-3 flex flex-col gap-2 text-sm text-slate-600">
										{section.items.map((item) => (
											<a
												key={item}
												href="#"
												className="py-1 hover:text-teal-700"
											>
												{item}
											</a>
										))}
									</div>
								)}
							</div>
						);
					})}
				</div>
			)}
		</nav>
	);
};

export default Navbar;
