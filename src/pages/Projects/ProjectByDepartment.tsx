import {useEffect, useState} from "react";
import {getProjectsByDepartment} from "../../services/projectService";
import {getDepartments} from "../../services/departmentService";
import type {Project, Department} from "../../types/models";

export default function ProjectByDepartment() {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [selectedDept, setSelectedDept] = useState<number>();
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        getDepartments().then(setDepartments);
    }, []);

    const loadProjects = async (deptId: number) => {
        setSelectedDept(deptId);
        const data = await getProjectsByDepartment(deptId);
        setProjects(data);
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-4">Projects by Department</h1>

            <div className="flex gap-2 mb-4">
                <select
                    onChange={(e) => loadProjects(Number(e.target.value))}
                    value={selectedDept ?? ""}
                    className="border p-2 rounded"
                >
                    <option value="">Select Department</option>
                    {departments.map((d) => (
                        <option key={d.id} value={d.id}>
                            {d.name}
                        </option>
                    ))}
                </select>
            </div>

            {projects.length > 0 && (
                <table className="min-w-full bg-white shadow rounded">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Status</th>
                            <th>Budget</th>
                            <th>Deadline</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map((p) => (
                            <tr key={p.id} className="border-t">
                                <td>{p.name}</td>
                                <td>{p.status}</td>
                                <td>${p.budget}</td>
                                <td>{p.endDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
