import ScheduleFormRow from "@/components/admin/schedules/ScheduleFormRow";
import ScheduleRow from "@/components/admin/schedules/ScheduleRow";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { ScheduleData, ScheduleItem } from "@/types/schedule";

/** Qué se está editando: una clase, una nueva, o nada. */
export type Editing = number | "new" | null;

interface ScheduleTableProps {
    schedules: ScheduleItem[];
    editing: Editing;
    saving: boolean;
    onEdit: (id: number) => void;
    onDelete: (schedule: ScheduleItem) => void;
    onSave: (data: ScheduleData) => void;
    onCancel: () => void;
}

export default function ScheduleTable({
    schedules,
    editing,
    saving,
    onEdit,
    onDelete,
    onSave,
    onCancel,
}: ScheduleTableProps) {
    const form = { saving, onSave, onCancel };

    return (
        <div className="rounded-xl border border-zinc-800 overflow-hidden bg-black">
            <Table className="min-w-[640px]">
                <TableHeader className="bg-zinc-950">
                    <TableRow className="border-zinc-800 hover:bg-transparent">
                        <TableHead className="text-white font-bold h-14 pl-6 w-36">Inicio</TableHead>
                        <TableHead className="text-white font-bold h-14 w-36">Fin</TableHead>
                        <TableHead className="text-white font-bold h-14">Actividad</TableHead>
                        <TableHead className="text-white font-bold h-14">Profesor</TableHead>
                        <TableHead className="w-32">
                            <span className="sr-only">Acciones</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {editing === "new" && <ScheduleFormRow {...form} />}
                    {schedules.map((schedule) =>
                        schedule.id === editing ? (
                            <ScheduleFormRow key={schedule.id} initial={schedule} {...form} />
                        ) : (
                            <ScheduleRow
                                key={schedule.id}
                                schedule={schedule}
                                disabled={editing !== null || saving}
                                onEdit={() => onEdit(schedule.id)}
                                onDelete={() => onDelete(schedule)}
                            />
                        ),
                    )}
                    {schedules.length === 0 && editing !== "new" && (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center text-zinc-400 italic">
                                No hay horarios programados para este día.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
