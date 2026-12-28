export default function ErrorMessage({ children }: { children: React.ReactNode }) {
    return (
        <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {children}
        </p>
    );
}
