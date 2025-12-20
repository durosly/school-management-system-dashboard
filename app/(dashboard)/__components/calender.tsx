"use client";
import CalendarDates, { CalendarMonth } from "calendar-dates";
import { useEffect, useState, useMemo } from "react";

function Calendar() {
	const [dates, setDates] = useState<CalendarMonth>([]);
	const calendarDates = useMemo(() => new CalendarDates(), []);

	useEffect(() => {
		async function load() {
			const matrix = await calendarDates.getMatrix(new Date());
			// console.log(matrix);

			// const dates = await calendarDates.getDates(new Date());
			// console.log(dates);

			setDates(matrix);
		}

		load();
	}, [calendarDates]);

	return (
		<div className="">
			<ul className="flex">
				<li className="flex-1 text-center p-2 text-xs font-bold">Sun</li>
				<li className="flex-1 text-center p-2 text-xs font-bold">Mon</li>
				<li className="flex-1 text-center p-2 text-xs font-bold">Tue</li>
				<li className="flex-1 text-center p-2 text-xs font-bold">Wed</li>
				<li className="flex-1 text-center p-2 text-xs font-bold">Thur</li>
				<li className="flex-1 text-center p-2 text-xs font-bold">Fri</li>
				<li className="flex-1 text-center p-2 text-xs font-bold">Sat</li>
			</ul>
			<ul>
				{dates.slice(0, 5).map((w, j) => (
					<li key={j}>
						<ul className="flex">
							{w.map((d, i) => (
								<li
									key={i}
									className={`flex-1 flex justify-center items-center aspect-square p-2 text-xs ${
										d.type === "current"
											? "font-bold cursor-pointer hover:bg-primary-content hover:text-base-100 rounded-full"
											: "font-light text-slate-400 cursor-not-allowed"
									}`}>
									{d.date}
								</li>
							))}
						</ul>
					</li>
				))}
			</ul>
		</div>
	);
}

export default Calendar;
