/**
 * La sesión del panel. Vive en `sessionStorage`: se pierde al cerrar la
 * pestaña. Esto solo decide qué se muestra; quien protege los datos es la API,
 * que revisa el token en cada cambio.
 */
const CLAVE = "infoxgym.token";
const oyentes = new Set<() => void>();

export function getToken(): string | null {
    return typeof window === "undefined" ? null : window.sessionStorage.getItem(CLAVE);
}

export function setToken(token: string): void {
    window.sessionStorage.setItem(CLAVE, token);
    avisar();
}

export function clearToken(): void {
    window.sessionStorage.removeItem(CLAVE);
    avisar();
}

export function subscribe(oyente: () => void): () => void {
    oyentes.add(oyente);
    return () => oyentes.delete(oyente);
}

function avisar(): void {
    oyentes.forEach((oyente) => oyente());
}
