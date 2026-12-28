import { getToken } from "@/lib/session";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

const SIN_CONEXION = "No pudimos conectarnos con el servidor. Probá de nuevo en un momento.";
const ERROR_GENERAL = "Algo salió mal. Probá de nuevo en un momento.";

/** Un error de la API con un mensaje que ya se puede mostrar en pantalla. */
export class ApiError extends Error {
    constructor(
        message: string,
        readonly status: number,
    ) {
        super(message);
        this.name = "ApiError";
    }
}

/**
 * El único lugar que hace pedidos a la API: agrega la dirección y la sesión, y
 * convierte cualquier falla en un `ApiError`.
 */
export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const headers = new Headers(init.headers);
    if (init.body) headers.set("Content-Type", "application/json");
    const token = getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);

    let response: Response;
    try {
        response = await fetch(`${API_URL}${path}`, { cache: "no-store", ...init, headers });
    } catch {
        throw new ApiError(SIN_CONEXION, 0);
    }

    const json = await response.json().catch(() => null);
    if (!response.ok) throw new ApiError(readMessage(json), response.status);
    return json?.data as T;
}

/** NestJS manda un texto, o una lista cuando falla la validación. */
function readMessage(json: { message?: string | string[] } | null): string {
    const message = json?.message;
    if (Array.isArray(message)) return message.join(" ");
    return message ?? ERROR_GENERAL;
}
