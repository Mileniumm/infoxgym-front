import Link from "next/link";
import { CalendarDays, Image as ImageIcon, Wallet } from "lucide-react";
import LogoutButton from "@/components/admin/LogoutButton";

/** Las secciones que todavía no existen. */
const PROXIMAMENTE = [
    { label: "Tarifas", icon: Wallet },
    { label: "Galería", icon: ImageIcon },
];

const ITEM = "flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium";

export default function AdminSidebar() {
    return (
        <aside className="hidden md:flex w-64 bg-[#111111] border-r border-zinc-900 flex-col justify-between">
            <div>
                <div className="p-8 pb-12">
                    <span className="text-white text-3xl font-black tracking-tighter">IN</span>
                    <span className="text-primary text-3xl font-black tracking-tighter">FOX</span>
                </div>
                <nav className="space-y-2 px-4">
                    <Link
                        href="/admin/horarios"
                        aria-current="page"
                        className={`${ITEM} text-primary bg-zinc-900 transition-colors`}
                    >
                        <CalendarDays size={20} />
                        Horarios
                    </Link>
                    {PROXIMAMENTE.map(({ label, icon: Icon }) => (
                        <span key={label} className={`${ITEM} text-zinc-500`}>
                            <Icon size={20} />
                            {label}
                            <span className="ml-auto text-xs">Próximamente</span>
                        </span>
                    ))}
                </nav>
            </div>

            <div className="p-4 border-t border-zinc-900">
                <LogoutButton className="w-full" />
            </div>
        </aside>
    );
}
