import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {getProject, getProjectHRCost} from "../../services/projectService";
import type {Project} from "../../types/models";

export default function ProjectDetail() {
    const {id} = useParams();
    const [project, setProject] = useState<Project | null>(null);
    const [hrCost, setHrCost] = useState<number | null>(null);

    useEffect(() => {
        if (!id) return;
        (async () => {
            const p = await getProject(Number(id));
            setProject(p);
            setHrCost(await getProjectHRCost(Number(id)));
        })();
    }, [id]);

    if (!project) return <div className="p-6">Loading...</div>;

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-4">{project.name}</h1>
            <div className="bg-white p-4 rounded shadow space-y-2">
                <p>
                    <b>Description:</b> {project.description}
                </p>
                <p>
                    <b>Status:</b> {project.status}
                </p>
                <p>
                    <b>Budget:</b> {project.budget}
                </p>
                <p>
                    <b>Start:</b> {project.startDate}
                </p>
                <p>
                    <b>End:</b> {project.endDate}
                </p>
                <p className="text-green-700 font-semibold">
                    HR Cost:{" "}
                    {hrCost !== null ? hrCost.toFixed(2) : "Loading..."}
                </p>
            </div>
        </div>
    );
}
