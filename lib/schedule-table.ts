import type { DaySchedule, ScheduleItem } from "@/types/schedule";

/**
 * Las filas de la tabla pública: cada hora en la que empieza alguna clase,
 * ordenadas y sin repetir. Sale de los datos, así una clase de las 18:30
 * también aparece.
 */
export function getTimeSlots(days: DaySchedule[]): string[] {
    const horas = days.flatMap((day) => day.schedules.map((item) => item.start_time));
    return [...new Set(horas)].sort();
}

/** Puede haber más de una clase a la misma hora. */
export function getClassesAt(day: DaySchedule, time: string): ScheduleItem[] {
    return day.schedules.filter((item) => item.start_time === time);
}
