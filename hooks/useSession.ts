"use client";
import { useSyncExternalStore } from "react";
import { getToken, subscribe } from "@/lib/session";

/** El token, `null` si no hay sesión, o `undefined` mientras carga la página. */
export function useSession(): string | null | undefined {
    return useSyncExternalStore<string | null | undefined>(subscribe, getToken, () => undefined);
}
