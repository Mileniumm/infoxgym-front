"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import LogoutButton from "@/components/admin/LogoutButton";
import { useSession } from "@/hooks/useSession";

const LOGIN = "/admin";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const esLogin = usePathname() === LOGIN;
    const token = useSession();
    const router = useRouter();

    useEffect(() => {
        if (!esLogin && token === null) router.replace(LOGIN);
    }, [esLogin, token, router]);

    return (
        <div className="flex h-screen bg-neutral-950 text-white overflow-hidden">
            {!esLogin && token && <AdminSidebar />}

            <main className="flex-1 overflow-y-auto bg-neutral-950 relative">
                {!esLogin && token && (
                    <div className="flex justify-end border-b border-zinc-900 md:hidden">
                        <LogoutButton />
                    </div>
                )}
                {(esLogin || token) && children}
            </main>
        </div>
    );
}
