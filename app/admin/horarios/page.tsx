"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import ErrorMessage from "@/components/admin/ErrorMessage";
import DayTabs from "@/components/admin/schedules/DayTabs";
import ScheduleTable, { type Editing } from "@/components/admin/schedules/ScheduleTable";
import { Button } from "@/components/ui/button";
import { useSchedules } from "@/hooks/useSchedules";
import type { ScheduleData, ScheduleItem } from "@/types/schedule";

export default function AdminHorarios() {
    const { days, loading, saving, error, create, update, remove } = useSchedules();
    const [selectedDayId, setSelectedDayId] = useState<number | null>(null);
    const [editing, setEditing] = useState<Editing>(null);

    const activeDay = days.find((day) => day.id === selectedDayId) ?? days[0];

    const selectDay = (dayId: number) => {
        setSelectedDayId(dayId);
        setEditing(null);
    };

    const save = async (data: ScheduleData) => {
        const saved = editing === "new" ? await create(activeDay.id, data) : await update(Number(editing), data);
        if (saved) setEditing(null);
    };

    const confirmDelete = (schedule: ScheduleItem) => {
        if (confirm(`¿Eliminar ${schedule.activity} de las ${schedule.start_time}?`)) void remove(schedule.id);
    };

    return (
        <div className="p-6 md:p-10 w-full mx-auto min-h-screen">
            <div className="flex flex-wrap gap-4 justify-between items-center mb-10">
                <h1 className="text-3xl text-white font-black uppercase italic tracking-tighter border-b-2 border-orange-500 inline-block pb-1">
                    Administración de horarios
                </h1>
                <Button
                    onClick={() => setEditing("new")}
                    disabled={!activeDay || editing !== null}
                    className="bg-primary hover:bg-orange-600 text-white rounded-full px-6 flex items-center gap-2"
                >
                    <Plus size={18} /> Agregar horario
                </Button>
            </div>

            {error && (
                <div className="mb-6">
                    <ErrorMessage>{error}</ErrorMessage>
                </div>
            )}
            {loading && <p className="text-zinc-400">Cargando horarios…</p>}

            {activeDay && (
                <>
                    <DayTabs days={days} activeDayId={activeDay.id} onSelect={selectDay} />
                    <ScheduleTable
                        schedules={activeDay.schedules}
                        editing={editing}
                        saving={saving}
                        onEdit={setEditing}
                        onDelete={confirmDelete}
                        onSave={save}
                        onCancel={() => setEditing(null)}
                    />
                </>
            )}
        </div>
    );
}
