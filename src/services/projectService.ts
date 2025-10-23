import api from "../api/axios";
import type {Project, Client} from "../types/models";

export const getProjects = async () =>
    (await api.get<Project[]>("/projects")).data;
export const getProject = async (id: number) =>
    (await api.get<Project>(`/projects/${id}`)).data;
export const createProject = async (p: Project) =>
    (await api.post<Project>("/projects", p)).data;
export const updateProject = async (id: number, p: Project) =>
    (await api.put<Project>(`/projects/${id}`, p)).data;
export const deleteProject = async (id: number) =>
    (await api.delete(`/projects/${id}`)).status === 204;

export const getProjectHRCost = async (id: number) =>
    (await api.get<number>(`/projects/${id}/hr-cost`)).data;

export const getProjectsByDepartment = async (
    deptId: number,
    sortBy = "budget"
) =>
    (
        await api.get<Project[]>(
            `/projects/department/${deptId}?sortBy=${sortBy}`
        )
    ).data;

export const getClientsByUpcomingDeadline = async (days = 30) =>
    (await api.get<Client[]>(`/projects/clients/upcoming?days=${days}`)).data;
