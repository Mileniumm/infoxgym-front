"use client";
import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TableCell, TableRow } from "@/components/ui/table";
import type { ScheduleData } from "@/types/schedule";

const VACIO: ScheduleData = { start_time: "", end_time: "", activity: "", trainer: "" };

const CAMPOS = [
    { name: "start_time", label: "Hora de inicio", type: "time" },
    { name: "end_time", label: "Hora de fin", type: "time" },
    { name: "activity", label: "Actividad", type: "text", placeholder: "Ej: Crossfit" },
    { name: "trainer", label: "Profesor", type: "text", placeholder: "Profesor" },
] as const;

interface ScheduleFormRowProps {
    initial?: ScheduleData;
    saving: boolean;
    onSave: (data: ScheduleData) => void;
    onCancel: () => void;
}

/** La misma fila sirve para agregar y para editar. */
export default function ScheduleFormRow({ initial = VACIO, saving, onSave, onCancel }: ScheduleFormRowProps) {
    const [form, setForm] = useState<ScheduleData>({
        start_time: initial.start_time,
        end_time: initial.end_time,
        activity: initial.activity,
        trainer: initial.trainer,
    });
    const complete = Object.values(form).every((value) => value.trim() !== "");

    return (
        <TableRow className="border-zinc-900 bg-zinc-900/40">
            {CAMPOS.map(({ name, label, ...input }) => (
                <TableCell key={name} className="first:pl-6">
                    <Input
                        {...input}
                        aria-label={label}
                        value={form[name]}
                        maxLength={60}
                        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                        className="bg-black border-zinc-700 h-8 text-white focus:ring-orange-500"
                    />
                </TableCell>
            ))}
            <TableCell className="text-right pr-6">
                <div className="flex justify-end gap-3">
                    <Button
                        size="icon"
                        variant="ghost"
                        aria-label="Guardar"
                        disabled={!complete || saving}
                        onClick={() => onSave(form)}
                        className="text-green-500 hover:text-green-400 hover:bg-green-500/10 h-8 w-8"
                    >
                        <Check size={16} />
                    </Button>
                    <Button
                        size="icon"
                        variant="ghost"
                        aria-label="Cancelar"
                        disabled={saving}
                        onClick={onCancel}
                        className="text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 h-8 w-8"
                    >
                        <X size={16} />
                    </Button>
                </div>
            </TableCell>
        </TableRow>
    );
}
