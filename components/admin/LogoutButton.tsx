"use client";
import { ChevronLeft } from "lucide-react";
import { clearToken } from "@/lib/session";

/** Borra la sesión; el layout del panel se encarga de volver al login. */
export default function LogoutButton({ className = "" }: { className?: string }) {
    return (
        <button
            type="button"
            onClick={clearToken}
            className={`flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-all ${className}`}
        >
            <ChevronLeft size={20} />
            Salir
        </button>
    );
}
