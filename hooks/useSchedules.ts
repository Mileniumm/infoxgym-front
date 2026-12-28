"use client";
import { useCallback, useEffect, useState } from "react";
import { ApiError } from "@/api/client";
import * as api from "@/api/schedules";
import { clearToken } from "@/lib/session";
import type { DaySchedule, ScheduleData } from "@/types/schedule";

/**
 * Los horarios del panel y las acciones para cambiarlos. Cada acción vuelve a
 * pedir los datos y devuelve si salió bien.
 */
export function useSchedules() {
    const [days, setDays] = useState<DaySchedule[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(
        () =>
            api
                .getDays()
                .then((nuevos) => {
                    setDays(nuevos);
                    setError(null);
                })
                .catch((falla) => setError(toMessage(falla)))
                .finally(() => setLoading(false)),
        [],
    );

    useEffect(() => {
        void load();
    }, [load]);

    const run = async (action: () => Promise<void>): Promise<boolean> => {
        setSaving(true);
        setError(null);
        try {
            await action();
            await load();
            return true;
        } catch (falla) {
            // Sin token, el layout del panel lleva al login.
            if (falla instanceof ApiError && falla.status === 401) clearToken();
            setError(toMessage(falla));
            return false;
        } finally {
            setSaving(false);
        }
    };

    return {
        days,
        loading,
        saving,
        error,
        create: (dayId: number, data: ScheduleData) => run(() => api.createSchedule(dayId, data)),
        update: (id: number, data: ScheduleData) => run(() => api.updateSchedule(id, data)),
        remove: (id: number) => run(() => api.deleteSchedule(id)),
    };
}

function toMessage(falla: unknown): string {
    return falla instanceof Error ? falla.message : "Algo salió mal.";
}
