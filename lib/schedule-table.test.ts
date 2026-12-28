import { describe, expect, it } from "vitest";
import { getClassesAt, getTimeSlots } from "@/lib/schedule-table";
import type { DaySchedule } from "@/types/schedule";

const clase = (id: number, start_time: string) => ({
    id,
    start_time,
    end_time: "23:00",
    activity: `Clase ${id}`,
    trainer: "Profe",
});

const days: DaySchedule[] = [
    { id: 1, name: "Lunes", schedules: [clase(1, "18:30"), clase(2, "18:30")] },
    { id: 2, name: "Martes", schedules: [clase(3, "07:15"), clase(4, "18:30")] },
];

describe("tabla de horarios", () => {
    it("arma una fila por hora de inicio, ordenadas y sin repetir", () => {
        expect(getTimeSlots(days)).toEqual(["07:15", "18:30"]);
    });

    it("muestra todas las clases que empiezan a la misma hora", () => {
        expect(getClassesAt(days[0], "18:30").map((item) => item.id)).toEqual([1, 2]);
    });
});
