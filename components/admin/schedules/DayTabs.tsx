import type { DaySchedule } from "@/types/schedule";

interface DayTabsProps {
    days: DaySchedule[];
    activeDayId: number;
    onSelect: (dayId: number) => void;
}

export default function DayTabs({ days, activeDayId, onSelect }: DayTabsProps) {
    return (
        <div className="flex overflow-x-auto bg-zinc-950 rounded-lg p-1 border border-zinc-800 mb-6">
            {days.map((day) => (
                <button
                    key={day.id}
                    type="button"
                    aria-pressed={day.id === activeDayId}
                    onClick={() => onSelect(day.id)}
                    className={`flex-1 px-3 py-3 text-sm font-medium rounded-md transition-all ${
                        day.id === activeDayId
                            ? "bg-zinc-900 text-orange-500 shadow-sm"
                            : "text-zinc-400 hover:text-zinc-200"
                    }`}
                >
                    {day.name}
                </button>
            ))}
        </div>
    );
}
