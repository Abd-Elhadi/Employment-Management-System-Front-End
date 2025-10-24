import {useEffect, useState} from "react";
import {
    getProjects,
    deleteProject,
    getProjectHRCost,
    getProjectsByDepartment,
    getClientsByUpcomingDeadline,
} from "../../services/projectService";
import type {Project} from "../../types/models";
import {useNavigate} from "react-router-dom";

export default function ProjectList() {
    const [projects, setProjects] = useState<Project[]>([]);
    const nav = useNavigate();

    const load = async () => setProjects(await getProjects());
    useEffect(() => {
        load();
    }, []);

    const del = async (id?: number) => {
        if (!id || !confirm("Delete project?")) return;
        await deleteProject(id);
        load();
    };

    return (
        <>
            <div className="p-6">
                <h1 className="text-2xl mb-4">Projects</h1>
                <div className="bg-white rounded shadow overflow-auto p-4">
                    <table className="min-w-full">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Status</th>
                                <th>Budget</th>
                                <th>Start</th>
                                <th>End</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((p) => (
                                <tr key={p.id} className="border-t">
                                    <td>{p.name}</td>
                                    <td>{p.status}</td>
                                    <td>{p.budget}</td>
                                    <td>{p.startDate}</td>
                                    <td>{p.endDate}</td>
                                    <td>
                                        <button
                                            onClick={() =>
                                                nav(`/projects/${p.id}`)
                                            }
                                            className="text-blue-600 mr-2"
                                        >
                                            View
                                        </button>
                                        <button
                                            onClick={() => del(p.id)}
                                            className="text-red-600"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="mt-6">
                    <h2 className="text-lg font-semibold mb-2">
                        Quick Project Insights
                    </h2>
                    <div className="flex gap-4">
                        <button
                            onClick={async () => {
                                const hrCost = await getProjectHRCost(1);
                                alert(
                                    `HR Cost for Project #1: $${hrCost.toFixed(
                                        2
                                    )}`
                                );
                            }}
                            className="px-3 py-1 bg-blue-600 text-white rounded"
                        >
                            HR Cost (Project #1)
                        </button>

                        <button
                            onClick={async () => {
                                const projects = await getProjectsByDepartment(
                                    1,
                                    "budget"
                                );
                                alert(
                                    `Projects in Department #1: ${projects
                                        .map((p) => p.name)
                                        .join(", ")}`
                                );
                            }}
                            className="px-3 py-1 bg-green-600 text-white rounded"
                        >
                            Projects by Dept
                        </button>

                        <button
                            onClick={async () => {
                                const clients =
                                    await getClientsByUpcomingDeadline(30);
                                alert(
                                    `Upcoming Clients: ${clients
                                        .map((c) => c.name)
                                        .join(", ")}`
                                );
                            }}
                            className="px-3 py-1 bg-purple-600 text-white rounded"
                        >
                            Upcoming Clients
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
