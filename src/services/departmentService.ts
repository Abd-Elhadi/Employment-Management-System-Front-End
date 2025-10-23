import api from "../api/axios";
import type {Department} from "../types/models";

export const getDepartments = async () =>
    (await api.get<Department[]>("/departments")).data;
export const getDepartment = async (id: number) =>
    (await api.get<Department>(`/departments/${id}`)).data;
export const createDepartment = async (d: Department) =>
    (await api.post<Department>("/departments", d)).data;
export const updateDepartment = async (id: number, d: Department) =>
    (await api.put<Department>(`/departments/${id}`, d)).data;
export const deleteDepartment = async (id: number) =>
    (await api.delete(`/departments/${id}`)).status === 204;
