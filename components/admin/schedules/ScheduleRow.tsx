import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type { ScheduleItem } from "@/types/schedule";

interface ScheduleRowProps {
    schedule: ScheduleItem;
    disabled: boolean;
    onEdit: () => void;
    onDelete: () => void;
}

export default function ScheduleRow({ schedule, disabled, onEdit, onDelete }: ScheduleRowProps) {
    return (
        <TableRow className="border-zinc-900 hover:bg-zinc-900/40 transition-colors">
            <TableCell className="pl-6 text-zinc-300">{schedule.start_time}</TableCell>
            <TableCell className="text-zinc-300">{schedule.end_time}</TableCell>
            <TableCell className="text-zinc-300">{schedule.activity}</TableCell>
            <TableCell className="text-zinc-300">{schedule.trainer}</TableCell>
            <TableCell className="text-right pr-6">
                <div className="flex justify-end gap-3">
                    <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Editar ${schedule.activity} de las ${schedule.start_time}`}
                        disabled={disabled}
                        onClick={onEdit}
                        className="h-8 w-8 text-zinc-400 hover:text-white hover:bg-zinc-800"
                    >
                        <Pencil size={16} />
                    </Button>
                    <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Eliminar ${schedule.activity} de las ${schedule.start_time}`}
                        disabled={disabled}
                        onClick={onDelete}
                        className="h-8 w-8 text-zinc-400 hover:text-red-500 hover:bg-red-500/10"
                    >
                        <Trash2 size={16} />
                    </Button>
                </div>
            </TableCell>
        </TableRow>
    );
}
