import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export default function ProjectsBarChart({data}: {data: any[]}) {
    return (
        <div style={{width: "100%", height: 300}}>
            <ResponsiveContainer>
                <BarChart data={data}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="hrCost" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
