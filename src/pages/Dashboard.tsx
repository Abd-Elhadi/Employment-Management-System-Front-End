import {useEffect, useState} from "react";
import {getProjects, getProjectHRCost} from "../services/projectService";
import {getDepartments} from "../services/departmentService";
import {getEmployees} from "../services/employeeService";
import ProjectsBarChart from "../components/Charts/ProjectsBarChart";
import {
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import type {Project, Department, Employee} from "../types/models";

export default function Dashboard() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [chartData, setChartData] = useState<any[]>([]);
    const [departments, setDepartments] = useState<Department[]>([]);
    const [employees, setEmployees] = useState<Employee[]>([]);

    useEffect(() => {
        (async () => {
            const [p, d, e] = await Promise.all([
                getProjects(),
                getDepartments(),
                getEmployees(),
            ]);

            setProjects(p);
            setDepartments(d);
            setEmployees(e);

            // HR cost for top projects
            const hrCosts = await Promise.all(
                p.slice(0, 6).map(async (proj) => {
                    const hr = await getProjectHRCost(proj.id!);
                    return {name: proj.name, hrCost: hr};
                })
            );
            setChartData(hrCosts);
        })();
    }, []);

    // --- Derived data for charts ---
    const projectBudgetData = projects.map((p) => ({
        name: p.name,
        budget: Number(p.budget),
    }));

    const employeePerDeptData = departments.map((d) => ({
        name: d.name,
        count: employees.filter((e) => e.department?.id === d.id).length,
    }));

    const COLORS = [
        "#00C49F",
        "#0088FE",
        "#FFBB28",
        "#FF8042",
        "#AF19FF",
        "#FF4560",
    ];

    // --- Summary metrics ---
    const totalProjects = projects.length;
    const totalEmployees = employees.length;
    const totalBudget = projects.reduce(
        (sum, p) => sum + Number(p.budget || 0),
        0
    );

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold mb-4">Dashboard Overview</h1>

            {/* --- Summary Cards --- */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded shadow text-center">
                    <h3 className="text-gray-600">Total Projects</h3>
                    <p className="text-2xl font-bold text-blue-600">
                        {totalProjects}
                    </p>
                </div>
                <div className="bg-white p-4 rounded shadow text-center">
                    <h3 className="text-gray-600">Total Employees</h3>
                    <p className="text-2xl font-bold text-green-600">
                        {totalEmployees}
                    </p>
                </div>
                <div className="bg-white p-4 rounded shadow text-center">
                    <h3 className="text-gray-600">Total Budget</h3>
                    <p className="text-2xl font-bold text-purple-600">
                        ${totalBudget.toLocaleString()}
                    </p>
                </div>
            </div>

            {/* --- HR Cost Chart --- */}
            <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold mb-2">Top Projects HR Cost</h3>
                <ProjectsBarChart data={chartData} />
            </div>

            {/* --- Project Budgets --- */}
            <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold mb-2">Project Budgets</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={projectBudgetData}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar
                            dataKey="budget"
                            fill="#0088FE"
                            name="Budget ($)"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* --- Employees per Department --- */}
            <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold mb-2">Employees per Department</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={employeePerDeptData}
                            dataKey="count"
                            nameKey="name"
                            outerRadius={120}
                            label
                        >
                            {employeePerDeptData.map((_, i) => (
                                <Cell
                                    key={i}
                                    fill={COLORS[i % COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
