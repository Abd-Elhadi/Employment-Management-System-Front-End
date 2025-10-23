import React, {useEffect, useState} from "react";
import {getProjects} from "../services/projectService";
import ProjectsBarChart from "../components/Charts/ProjectsBarChart";
import type {Project} from "../types/models";
import {getProjectHRCost} from "../services/projectService";

export default function Dashboard() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        (async () => {
            const p = await getProjects();
            setProjects(p);

            // get hr-cost for top few projects (parallel)
            const items = await Promise.all(
                p.slice(0, 6).map(async (proj) => {
                    const hr = await getProjectHRCost(proj.id!);
                    return {name: proj.name, hrCost: hr};
                })
            );
            setChartData(items);
        })();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-4">Dashboard</h1>
            <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold mb-2">Top projects HR Cost</h3>
                <ProjectsBarChart data={chartData} />
            </div>
        </div>
    );
}
