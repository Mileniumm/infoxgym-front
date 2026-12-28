/** Lo que se completa en el panel. Las horas van como `HH:MM`. */
export interface ScheduleData {
    start_time: string;
    end_time: string;
    activity: string;
    trainer: string;
}

export interface ScheduleItem extends ScheduleData {
    id: number;
}

export interface DaySchedule {
    id: number;
    name: string;
    schedules: ScheduleItem[];
}
