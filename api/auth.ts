import { request } from "@/api/client";

export interface Session {
    token: string;
    email: string;
}

export const login = (email: string, password: string) =>
    request<Session>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
