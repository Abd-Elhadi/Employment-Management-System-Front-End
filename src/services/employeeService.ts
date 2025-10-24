import api from "../api/axios";
import type {Employee} from "../types/models";

export const getEmployees = async () =>
    (await api.get<Employee[]>("/employees")).data;
export const getEmployee = async (id: number) =>
    (await api.get<Employee>(`/employees/${id}`)).data;
export const createEmployee = async (payload: Employee) =>
    (await api.post<Employee>("/employees", payload)).data;
export const updateEmployee = async (id: number, payload: Employee) =>
    (await api.put<Employee>(`/employees/${id}`, payload)).data;
export const deleteEmployee = async (id: number) =>
    (await api.delete(`/employees/${id}`)).status === 204;
// export const transferEmployee = async (employeeId: number, newDeptId: number) =>
//     (
//         await api.post(
//             `/projects/transfer?employeeId=${employeeId}&newDepartmentId=${newDeptId}`
//         )
//     ).data;

export const transferEmployee = async (
    employeeId: number,
    newDepartmentId: number
) => {
    await api.post(
        `/projects/transfer?employeeId=${employeeId}&newDepartmentId=${newDepartmentId}`
    );
};
