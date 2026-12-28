import { request } from "@/api/client";
import type { DaySchedule, ScheduleData } from "@/types/schedule";

export const getDays = () => request<DaySchedule[]>("/schedule");

export const createSchedule = (dayId: number, data: ScheduleData) =>
    request<void>(`/schedule/${dayId}`, { method: "POST", body: JSON.stringify(data) });

export const updateSchedule = (id: number, data: ScheduleData) =>
    request<void>(`/schedule/${id}`, { method: "PUT", body: JSON.stringify(data) });

export const deleteSchedule = (id: number) =>
    request<void>(`/schedule/${id}`, { method: "DELETE" });
