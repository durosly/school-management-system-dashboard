import { ArrowRight, Check, ChevronLeft, ChevronRight, Dot, Ellipsis, Plus, Search, Settings2, SquareKanban } from "lucide-react";
import Calendar from "./__components/calender";

export default function Home() {
	return (
		<>
			<div className="flex max-sm:flex-col justify-between py-3 gap-4 mb-2">
				<div>
					<h2 className="text-2xl font-bold">Exams</h2>
					<p className="text-sm">On the attendance page, you can easily track student attendance and monitor abscences.</p>
				</div>
				<div className="flex items-center gap-2 shrink-0 max-sm:self-end">
					<button className="btn max-sm:btn-sm btn-square rounded-full bg-base-100">
						<Search />
					</button>
					<button className="btn max-sm:btn-sm bg-primary-content text-base-100 rounded-full">
						<Plus className="size-4" />
						Add new exam
					</button>
				</div>
			</div>
			<div className="@container/exam-wrapper">
				<div className="border-t border-base-100 @2xl/exam-wrapper:grid md:grid-cols-5 ">
					<div className="col-span-3 py-4 pr-4 border-b border-r border-base-100">
						{/* Months filter */}
						<div className="flex justify-between items-center border-b border-base-100 pb-4">
							<h2 className="text-xl font-semibold">Exam Calender</h2>

							<button className="btn btn-outline border-base-200 rounded-4xl">
								<Settings2 className="size-5" />
								filter
								<span className="badge badge-sm rounded-full size-5 bg-primary-content text-base-100">1</span>
							</button>
						</div>
						{/* Months display buttons */}
						<div className="flex justify-between items-center gap-5 py-4 border-b border-base-100 overflow-x-auto scrollbar-hide">
							<button className="btn btn-square rounded-full bg-base-100 border-none">
								<ChevronLeft className="size-5" />
							</button>
							<div className="flex gap-2 overflow-x-auto truncate scrollbar-hide">
								<button className="btn rounded-full bg-base-100 border-none">June</button>
								<button className="btn rounded-full bg-base-100 border-none">July</button>
								<button className="btn rounded-full bg-base-100 border-none">August</button>
								<button className="btn rounded-full bg-base-100 border-none">September</button>
								<button className="btn rounded-full bg-base-100 border-none">November</button>
								<button className="btn rounded-full bg-base-100 border-none">November</button>
								<button className="btn rounded-full bg-base-100 border-none">November</button>
								<button className="btn rounded-full bg-base-100 border-none">November</button>
								<button className="btn rounded-full bg-base-100 border-none">November</button>
							</div>
							<button className="btn btn-square rounded-full bg-base-100 border-none">
								<ChevronRight className="size-5" />
							</button>
						</div>

						{/* Exam timeline */}
						<ol className="">
							<li className="not-last:border-b border-base-100 py-4">
								<div className="flex items-center gap-5">
									<p>1.</p>
									<div className="flex items-center gap-5 overflow-x-auto scrollbar-hide">
										<div className="bg-primary rounded-2xl overflow-hidden sm:min-w-xs">
											<div className="p-4 ">
												<div className="flex items-center gap-2 mb-4">
													<span className="flex justify-center items-center font-bold aspect-square size-10 bg-white text-base-content rounded-md ">
														302
													</span>
													<div>
														<h3 className="font-bold">Class 302</h3>
														<p className="text-xs">10:00 AM</p>
													</div>
												</div>

												<div className="flex gap-4 bg-white p-2 rounded-xl items-center">
													<div className="flex justify-center items-center aspect-square rounded-md bg-primary/50 size-10">
														<SquareKanban className="rotate-180 size-5" />
													</div>
													<div className="text-xs">
														<h4 className="font-bold">Math Exam</h4>
														<p className="font-bold text-base-300">Primary 4</p>
													</div>
												</div>
											</div>
											<div className="flex justify-between gap-5 bg-black/10 px-4 py-2">
												<div className="flex gap-1">
													<div className="flex items-center gap-1 bg-white px-2 rounded-xl">
														<span className="flex justify-center items-center size-4 bg-success rounded-full">
															<Check className="size-2 text-primary-content" />
														</span>
														<p className="text-xs">Confirmed</p>
													</div>
													<div className="flex items-center gap-1 bg-white px-2 rounded-xl">
														<span className="flex justify-center items-center size-4 bg-success rounded-full">
															<Check className="size-2 text-primary-content" />
														</span>
														<p className="text-xs">19</p>
													</div>
												</div>
												<button className="btn btn-xs btn-ghost">
													<Ellipsis />
												</button>
											</div>
										</div>
										<div className="bg-secondary rounded-2xl overflow-hidden sm:min-w-xs">
											<div className="p-4 ">
												<div className="flex items-center gap-2 mb-4">
													<span className="flex justify-center items-center font-bold aspect-square size-10 bg-white text-base-content rounded-md ">
														302
													</span>
													<div>
														<h3 className="font-bold">Class 302</h3>
														<p className="text-xs">10:00 AM</p>
													</div>
												</div>

												<div className="flex gap-4 bg-white p-2 rounded-xl items-center">
													<div className="flex justify-center items-center aspect-square rounded-md bg-secondary/50 size-10">
														<SquareKanban className="rotate-180 size-5" />
													</div>
													<div className="text-xs">
														<h4 className="font-bold">Math Exam</h4>
														<p className="font-bold text-base-300">Primary 4</p>
													</div>
												</div>
											</div>
											<div className="flex justify-between gap-5 bg-black/10 px-4 py-2">
												<div className="flex gap-1">
													<div className="flex items-center gap-1 bg-white px-2 rounded-xl">
														<span className="flex justify-center items-center size-4 bg-success rounded-full">
															<Check className="size-2 text-primary-content" />
														</span>
														<p className="text-xs">Confirmed</p>
													</div>
													<div className="flex items-center gap-1 bg-white px-2 rounded-xl">
														<span className="flex justify-center items-center size-4 bg-success rounded-full">
															<Check className="size-2 text-primary-content" />
														</span>
														<p className="text-xs">19</p>
													</div>
												</div>
												<button className="btn btn-xs btn-ghost">
													<Ellipsis />
												</button>
											</div>
										</div>
									</div>
								</div>
							</li>
							<li className="not-last:border-b border-base-100 py-4">
								<div className="flex items-center gap-5">
									<p>2.</p>
									<p className="font-light">No Exams</p>
								</div>
							</li>
							<li className="not-last:border-b border-base-100 py-4">
								<div className="flex items-center gap-5">
									<p>3.</p>
									<div className="flex items-center gap-5 overflow-x-auto scrollbar-hide">
										<div className="bg-accent rounded-2xl overflow-hidden sm:min-w-xs">
											<div className="p-4 ">
												<div className="flex items-center gap-2 mb-4">
													<span className="flex justify-center items-center font-bold aspect-square size-10 bg-white text-base-content rounded-md ">
														302
													</span>
													<div>
														<h3 className="font-bold">Class 302</h3>
														<p className="text-xs">10:00 AM</p>
													</div>
												</div>

												<div className="flex gap-4 bg-white p-2 rounded-xl items-center">
													<div className="flex justify-center items-center aspect-square rounded-md bg-accent/50 size-10">
														<SquareKanban className="rotate-180 size-5" />
													</div>
													<div className="text-xs">
														<h4 className="font-bold">Math Exam</h4>
														<p className="font-bold text-base-300">Primary 4</p>
													</div>
												</div>
											</div>
											<div className="flex justify-between gap-5 bg-black/10 px-4 py-2">
												<div className="flex gap-1">
													<div className="flex items-center gap-1 bg-white px-2 rounded-xl">
														<span className="flex justify-center items-center size-4 bg-success rounded-full">
															<Check className="size-2 text-primary-content" />
														</span>
														<p className="text-xs">Confirmed</p>
													</div>
													<div className="flex items-center gap-1 bg-white px-2 rounded-xl">
														<span className="flex justify-center items-center size-4 bg-success rounded-full">
															<Check className="size-2 text-primary-content" />
														</span>
														<p className="text-xs">19</p>
													</div>
												</div>
												<button className="btn btn-xs btn-ghost">
													<Ellipsis />
												</button>
											</div>
										</div>
										<div className="bg-info rounded-2xl overflow-hidden sm:min-w-xs">
											<div className="p-4 ">
												<div className="flex items-center gap-2 mb-4">
													<span className="flex justify-center items-center font-bold aspect-square size-10 bg-white text-base-content rounded-md ">
														302
													</span>
													<div>
														<h3 className="font-bold">Class 302</h3>
														<p className="text-xs">10:00 AM</p>
													</div>
												</div>

												<div className="flex gap-4 bg-white p-2 rounded-xl items-center">
													<div className="flex justify-center items-center aspect-square rounded-md bg-info/50 size-10">
														<SquareKanban className="rotate-180 size-5" />
													</div>
													<div className="text-xs">
														<h4 className="font-bold">Math Exam</h4>
														<p className="font-bold text-base-300">Primary 4</p>
													</div>
												</div>
											</div>
											<div className="flex justify-between gap-5 bg-black/10 px-4 py-2">
												<div className="flex gap-1">
													<div className="flex items-center gap-1 bg-white px-2 rounded-xl">
														<span className="flex justify-center items-center size-4 bg-success rounded-full">
															<Check className="size-2 text-primary-content" />
														</span>
														<p className="text-xs">Confirmed</p>
													</div>
													<div className="flex items-center gap-1 bg-white px-2 rounded-xl">
														<span className="flex justify-center items-center size-4 bg-success rounded-full">
															<Check className="size-2 text-primary-content" />
														</span>
														<p className="text-xs">19</p>
													</div>
												</div>
												<button className="btn btn-xs btn-ghost">
													<Ellipsis />
												</button>
											</div>
										</div>
									</div>
								</div>
							</li>
						</ol>
					</div>
					<div className="col-span-2 @2xl/exam-wrapper:overflow-y-auto">
						<div className="flex flex-wrap gap-4 px-4 py-4 border-b border-base-100 justify-between">
							<div className="flex justify-between items-center gap-2 shrink">
								<button className="btn btn-square rounded-full bg-base-100 border-none">
									<ChevronLeft className="size-5" />
								</button>
								<p className="text-clip shrink">February</p>
								<button className="btn btn-square rounded-full bg-base-100 border-none">
									<ChevronRight className="size-5" />
								</button>
							</div>

							<button className="btn btn-outline border-base-200 rounded-4xl">
								<Settings2 className="size-5" />
								filter
								<span className="badge badge-sm rounded-full size-5 bg-primary-content text-base-100">1</span>
							</button>
						</div>

						{/* Calendar view */}
						<div className="p-4 border-b border-base-100">
							<Calendar />
							<p className="font-bold text-xs">
								<Dot className="inline-block" /> <span className="badge aspect-square rounded-full w-4">9</span> Exams for this
								month
							</p>
						</div>

						{/* Upcoming exams */}
						<div className="border-b border-base-100 px-4">
							<div className="flex flex-wrap gap-4 py-4 justify-between">
								<h2 className="text-xl font-semibold">Upcoming Exams</h2>

								<button className="btn btn-outline border-base-200 rounded-4xl">
									<Settings2 className="size-5" />
									filter
								</button>
							</div>

							<ul className="space-y-3">
								{Array.from({ length: 3 }).map((_, i) => (
									<li key={i}>
										<div className="bg-accent p-4 rounded-xl">
											<div className="flex justify-between items-center gap-5 mb-4">
												<span className="flex justify-center items-center font-bold aspect-square size-10 bg-base-100 text-base-content rounded-md ">
													302
												</span>
												<div>
													<h3>Mathematics Exam</h3>
													<p className="text-xs">
														10 Feb - 10:00 AM <ArrowRight className="inline-block size-3" />{" "}
														12:00 PM
													</p>
												</div>
												<span className="px-2 bg-base-100 text-base-content rounded-2xl">4 Days left</span>
											</div>
											<div className="flex justify-end ">
												<button className="btn btn-xs btn-ghost">
													<Ellipsis />
												</button>
											</div>
										</div>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
