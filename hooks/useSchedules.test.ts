import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSchedules } from "@/hooks/useSchedules";
import { getToken, setToken } from "@/lib/session";

const DIAS = [{ id: 1, name: "Lunes", schedules: [] }];
const CLASE = { start_time: "09:00", end_time: "10:00", activity: "Boxeo", trainer: "Profe" };

const responder = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });

describe("useSchedules", () => {
    const fetchMock = vi.fn<typeof fetch>();

    beforeEach(() => {
        vi.stubGlobal("fetch", fetchMock);
        fetchMock.mockImplementation(async () => responder(200, { data: DIAS }));
        setToken("token");
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        fetchMock.mockReset();
    });

    it("carga los horarios al abrir el panel", async () => {
        const { result } = renderHook(() => useSchedules());

        await waitFor(() => expect(result.current.days).toEqual(DIAS));
        expect(result.current.loading).toBe(false);
    });

    it("manda la sesión al crear una clase", async () => {
        const { result } = renderHook(() => useSchedules());
        await waitFor(() => expect(result.current.loading).toBe(false));

        await act(async () => {
            expect(await result.current.create(1, CLASE)).toBe(true);
        });

        const [url, init] = fetchMock.mock.calls[1];
        expect(String(url)).toMatch(/\/schedule\/1$/);
        expect(new Headers(init?.headers).get("Authorization")).toBe("Bearer token");
    });

    it("si la sesión venció, la borra y avisa", async () => {
        const { result } = renderHook(() => useSchedules());
        await waitFor(() => expect(result.current.loading).toBe(false));
        fetchMock.mockResolvedValueOnce(responder(401, { message: "Iniciá sesión para continuar." }));

        await act(async () => {
            expect(await result.current.remove(5)).toBe(false);
        });

        expect(getToken()).toBeNull();
        expect(result.current.error).toBe("Iniciá sesión para continuar.");
    });

    it("muestra un mensaje si la API no responde", async () => {
        fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));
        const { result } = renderHook(() => useSchedules());

        await waitFor(() => expect(result.current.error).toContain("No pudimos conectarnos"));
    });
});
