import {useEffect, useState} from "react";
import {getEmployees, deleteEmployee} from "../../services/employeeService";
import type {Employee} from "../../types/models";
import {useNavigate} from "react-router-dom";

export default function EmployeeList() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const nav = useNavigate();

    useEffect(() => {
        (async () => setEmployees(await getEmployees()))();
    }, []);

    const remove = async (id?: number) => {
        if (!id || !confirm("Delete employee?")) return;
        await deleteEmployee(id);
        setEmployees(await getEmployees());
    };

    console.log(employees);

    return (
        <div className="p-6">
            <div className="flex justify-between mb-4">
                <h1 className="text-xl">Employees</h1>
                <button
                    onClick={() => nav("/employees/new")}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    New
                </button>
            </div>
            <div className="bg-white rounded shadow overflow-auto p-4">
                <table className="min-w-full">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Title</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((e) => (
                            <tr key={e.id} className="border-t">
                                <td>{e.fullName}</td>
                                <td>{e.title}</td>
                                <td>
                                    {typeof e.department === "object"
                                        ? e.department?.name
                                        : e.department}
                                </td>
                                <td>
                                    {new Intl.NumberFormat("en-US", {
                                        style: "currency",
                                        currency: "USD",
                                    }).format(e.salary || 0)}
                                </td>
                                <td>
                                    <button
                                        onClick={() =>
                                            nav(`/employees/${e.id}`)
                                        }
                                        className="mr-2 text-blue-600"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => remove(e.id)}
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
        </div>
    );
}
