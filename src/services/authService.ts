import api from "../api/axios";
import type {AuthRequest, AuthResponse} from "../types/models";

export async function login(payload: AuthRequest): Promise<AuthResponse> {
    const res = await api.post<AuthResponse>("/auth/login", payload);
    return res.data;
}

export async function register(payload: AuthRequest): Promise<AuthResponse> {
    const res = await api.post<AuthResponse>("/auth/register", payload);
    return res.data;
}
