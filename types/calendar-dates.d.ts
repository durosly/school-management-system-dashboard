declare module "calendar-dates" {
	export type CalendarDayType = "previous" | "current" | "next";

	export interface CalendarDay {
		date: number;
		type: CalendarDayType;
	}

	export type CalendarWeek = Array<CalendarDay>;

	export type CalendarMonth = Array<CalendarWeek>;

	export default class CalendarDates {
		constructor(options?: Record<string, unknown>);

		/**
		 * Flat list of calendar days for a month
		 */
		getDates(date: Date): Promise<CalendarDay[]>;

		/**
		 * Calendar matrix (weeks × days)
		 */
		getMatrix(date: Date): Promise<CalendarDay[][]>;
	}
}
