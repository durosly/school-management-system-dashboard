import {
	Bell,
	Bookmark,
	BookText,
	ChartNetwork,
	Clock,
	FileDown,
	FilePen,
	House,
	Mail,
	MessageCircle,
	PanelLeft,
	Radio,
	School,
	Search,
	Settings,
	Sparkles,
	Users,
} from "lucide-react";
import Image from "next/image";

function DashLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="drawer lg:drawer-open">
			<input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
			<div className="drawer-content bg-white m-4 lg:ml-0 rounded-2xl h-[calc(100dvh-var(--spacing)*4*2)] overflow-y-auto p-4">
				{/* Navbar */}
				<nav className="navbar w-full px-4 border border-base-100 rounded-xl items-center sticky top-0 z-999 backdrop-blur-md">
					<label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost btn-sm lg:hidden mr-2">
						{/* Sidebar toggle icon */}
						<PanelLeft className="size-5" />
					</label>
					<div className="flex justify-end sm:justify-between items-center flex-1">
						<div className="breadcrumbs text-sm py-0 max-sm:hidden">
							<ul>
								<li>
									<a className="text-base-300">Maham</a>
								</li>
								<li>
									<button>
										<FilePen className="size-4" />
										<span className="font-bold">Exams</span>
									</button>
								</li>
							</ul>
						</div>

						<div className="flex gap-4">
							<button className="btn btn-square max-sm:btn-sm btn-outline border-base-200">
								<Bell className="size-4" />
							</button>
							<button className="btn btn-square max-sm:btn-sm btn-outline border-base-200 indicator">
								<span className="indicator-item indicator-bottom status bg-secondary"></span>
								<MessageCircle className="size-4" />
							</button>
							<button className="btn btn-square max-sm:btn-sm btn-outline border-base-200">
								<Search className="size-4" />
							</button>
						</div>
					</div>
				</nav>
				{/* Page content here */}
				<>{children}</>
			</div>

			<div className="drawer-side is-drawer-close:overflow-visible">
				<label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
				<div className="flex min-h-full flex-col items-start is-drawer-close:w-14 is-drawer-open:w-64 max-lg:bg-base-100">
					<div className="sticky top-4 z-99 backdrop-blur-2xl px-4 mt-4 flex justify-between w-full is-drawer-close:justify-center mb-4">
						{/* logo */}
						<div className="size-10 bg-primary-content mask mask-hexagon flex items-center justify-center gap-1 is-drawer-close:hidden">
							<span className="w-1 h-1.5 bg-base-100 rounded-md">&nbsp;</span>
							<span className="w-1 h-2 bg-base-100 rounded-md">&nbsp;</span>
							<span className="w-1 h-1.5 bg-base-100 rounded-md">&nbsp;</span>
						</div>

						<label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost">
							{/* Sidebar toggle icon */}
							<PanelLeft className="size-5" />
						</label>
					</div>
					{/* Sidebar content here */}
					<ul className="menu w-full grow">
						<h2 className="menu-title flex items-center gap-4 px-1.5 is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Main Menu</h2>
						<div className="menu-title is-drawer-open:hidden">&nbsp;</div>
						{/* List item */}
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Homepage">
								{/* Home icon */}
								<House className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden">Homepage</span>
							</button>
						</li>

						{/* List item */}
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Class Preparation">
								{/* Settings icon */}
								<BookText className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Class Preparation</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Attendance">
								{/* Settings icon */}
								<Clock className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Attendance</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Exams">
								{/* Settings icon */}
								<FilePen className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Exams</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Assignment management">
								{/* Settings icon */}
								<Bookmark className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Assignment management</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Schedule">
								{/* Settings icon */}
								<Clock className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Schedule</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Students">
								{/* Settings icon */}
								<Users className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Students</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Messages">
								{/* Settings icon */}
								<Mail className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Messages</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Analytics">
								{/* Settings icon */}
								<ChartNetwork className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Analytics</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Reports">
								{/* Settings icon */}
								<FileDown className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Reports</span>
							</button>
						</li>
					</ul>

					<ul className="menu w-full grow">
						<h2 className="menu-title flex items-center gap-4 px-1.5 is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">
							Settings and news
						</h2>
						<div className="menu-title is-drawer-open:hidden">&nbsp;</div>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="School News">
								{/* Home icon */}
								<Sparkles className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden">School News</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="School Activities">
								{/* Home icon */}
								<School className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden">School Activities</span>
							</button>
						</li>
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="What's New">
								{/* Home icon */}
								<Radio className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden">What&apos;s New</span>
							</button>
						</li>
					</ul>

					{/* Settings section */}
					<ul className="menu w-full grow">
						<li>
							<button className="is-drawer-close:tooltip is-drawer-close:tooltip-right py-0.5" data-tip="Settings">
								{/* Home icon */}
								<Settings className="my-1.5 inline-block size-4" />
								<span className="is-drawer-close:hidden">Settings</span>
							</button>
						</li>
					</ul>

					<div className="px-4 mb-10">
						<h2 className="menu-title flex items-center gap-4 px-1.5 is-drawer-close:hidden overflow-x-hidden whitespace-nowrap">Account</h2>

						<div className="flex items-center gap-3">
							<div className="avatar">
								<div className="rounded-full overflow-hidden size-10 is-drawer-close:size-6 relative">
									<Image
										src="https://img.daisyui.com/images/profile/demo/2@94.webp"
										alt="Avatar Tailwind CSS Component"
										fill
										className="object-cover"
									/>
								</div>
							</div>
							<div className="is-drawer-close:hidden">
								<div className="font-bold whitespace-nowrap overflow-hidden">Albert Duro</div>
								<div className="text-sm opacity-50 whitespace-nowrap overflow-hidden">Teacher</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default DashLayout;
