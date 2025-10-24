import api from "../api/axios";
import type {Project, Client} from "../types/models";

// === Core CRUD ===
export async function getProjects(): Promise<Project[]> {
    const res = await api.get("/projects");
    return res.data;
}

export async function getProject(id: number): Promise<Project> {
    const res = await api.get(`/projects/${id}`);
    return res.data;
}

export async function deleteProject(id: number): Promise<void> {
    await api.delete(`/projects/${id}`);
}

export async function createProject(project: Project): Promise<Project> {
    const res = await api.post("/projects", project);
    return res.data;
}

export async function updateProject(
    id: number,
    project: Project
): Promise<Project> {
    const res = await api.put(`/projects/${id}`, project);
    return res.data;
}

// === Business Endpoints ===

// 1️⃣ Get HR cost for project
export async function getProjectHRCost(id: number): Promise<number> {
    const res = await api.get(`/projects/${id}/hr-cost`);
    return res.data;
}

// 3️⃣ Get clients with upcoming project deadlines
export async function getClientsByUpcomingDeadline(
    days = 30
): Promise<Client[]> {
    const res = await api.get(`/projects/clients/upcoming?days=${days}`);
    return res.data;
}

// 4️⃣ Transfer employee
export async function transferEmployee(
    employeeId: number,
    newDepartmentId: number
): Promise<string> {
    const res = await api.post(`/projects/transfer`, null, {
        params: {employeeId, newDepartmentId},
    });
    return res.data;
}

export const getProjectsByDepartment = async (deptId: number) => {
    const res = await api.get<Project[]>(`/projects/department/${deptId}`);
    return res.data;
};
