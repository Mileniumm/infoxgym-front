import { getDays } from "@/api/schedules";
import { Button } from "@/components/ui/button";
import { getClassesAt, getTimeSlots } from "@/lib/schedule-table";
import type { DaySchedule } from "@/types/schedule";

async function loadDays(): Promise<DaySchedule[]> {
    try {
        return await getDays();
    } catch (error) {
        console.error("No se pudieron cargar los horarios:", error);
        return [];
    }
}

export default async function Schedules() {
    const days = await loadDays();
    const timeSlots = getTimeSlots(days);

    return (
        <section id="schedules" className="py-24 bg-neutral-950 border-t border-neutral-900">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-12">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">
                        Organiza tu cambio
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
                        Horario de Clases
                    </h2>
                    <p className="md:hidden text-zinc-500 text-xs mt-4 animate-pulse">
                        ← Desliza la tabla para ver todos los días →
                    </p>
                </div>
                {timeSlots.length === 0 ? (
                    <p className="text-zinc-400">Pronto vas a ver acá los horarios de las clases.</p>
                ) : (
                    <div className="w-full overflow-x-auto pb-4">
                        <table className="w-full min-w-[800px] border-collapse text-sm">
                            <thead>
                                <tr className="border-b border-zinc-800">
                                    <th className="py-6 px-4 text-left font-black text-primary uppercase tracking-wider w-32">
                                        Hora
                                    </th>
                                    {days.map((day) => (
                                        <th key={day.id} className="py-6 px-4 text-left font-black text-primary uppercase tracking-wider">
                                            {day.name}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {timeSlots.map((time) => (
                                    <tr key={time} className="border-b border-zinc-800/50 hover:bg-zinc-900/30 transition-colors">
                                        <td className="py-6 px-4 font-bold text-white">{time}</td>
                                        {days.map((day) => {
                                            const classes = getClassesAt(day, time);
                                            return (
                                                <td key={day.id} className="py-4 px-4 text-zinc-400 font-medium">
                                                    {classes.length === 0 && <span className="text-zinc-800">-</span>}
                                                    {classes.map((item) => (
                                                        <div key={item.id} className="flex flex-col not-first:mt-3">
                                                            <span className="text-white font-bold uppercase">{item.activity}</span>
                                                            <span className="text-xs text-primary">{item.trainer}</span>
                                                            <span className="text-xs text-zinc-400">
                                                                {item.start_time} - {item.end_time}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <div className="mt-12 flex justify-center">
                    <Button className="bg-white text-black hover:bg-primary hover:text-white font-bold uppercase tracking-wider text-sm rounded-full px-8 py-6 h-auto transition-all">
                        Descargar Horario PDF
                    </Button>
                </div>
            </div>
        </section>
    );
}
