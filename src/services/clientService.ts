import api from "../api/axios";
import type {Client} from "../types/models";

export const getClients = async () =>
    (await api.get<Client[]>("/clients")).data;
export const getClient = async (id: number) =>
    (await api.get<Client>(`/clients/${id}`)).data;
export const createClient = async (c: Client) =>
    (await api.post<Client>("/clients", c)).data;
export const updateClient = async (id: number, c: Client) =>
    (await api.put<Client>(`/clients/${id}`, c)).data;
export const deleteClient = async (id: number) =>
    (await api.delete(`/clients/${id}`)).status === 204;
export const getClientsByUpcomingDeadlines = async (days: number) => {
    const res = await api.get<Client[]>(
        `/projects/clients/upcoming?days=${days}`
    );
    return res.data;
};
