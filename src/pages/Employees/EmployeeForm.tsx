import React, {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import type {Employee} from "../../types/models";
import {
    createEmployee,
    getEmployee,
    updateEmployee,
} from "../../services/employeeService";
import {getDepartments} from "../../services/departmentService";

export default function EmployeeForm() {
    const {id} = useParams();
    const nav = useNavigate();
    const [employee, setEmployee] = useState<Employee>({
        fullName: "",
        title: "",
        salary: 0,
    });
    const [departments, setDepartments] = useState<any[]>([]);

    useEffect(() => {
        getDepartments().then(setDepartments);
        if (id) getEmployee(Number(id)).then(setEmployee);
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (id) await updateEmployee(Number(id), employee);
        else await createEmployee(employee);
        nav("/employees");
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-4">
                {id ? "Edit Employee" : "Add Employee"}
            </h1>
            <form
                onSubmit={handleSubmit}
                className="bg-white p-4 rounded shadow grid grid-cols-2 gap-4"
            >
                <input
                    placeholder="Full Name"
                    value={employee.fullName}
                    onChange={(e) =>
                        setEmployee({...employee, fullName: e.target.value})
                    }
                    className="p-2 border rounded"
                />
                <input
                    placeholder="Title"
                    value={employee.title || ""}
                    onChange={(e) =>
                        setEmployee({...employee, title: e.target.value})
                    }
                    className="p-2 border rounded"
                />
                <input
                    type="number"
                    placeholder="Salary"
                    value={employee.salary || 0}
                    onChange={(e) =>
                        setEmployee({
                            ...employee,
                            salary: Number(e.target.value),
                        })
                    }
                    className="p-2 border rounded"
                />
                <input
                    type="date"
                    placeholder="Hire Date"
                    value={employee.hireDate || ""}
                    onChange={(e) =>
                        setEmployee({...employee, hireDate: e.target.value})
                    }
                    className="p-2 border rounded"
                />

                <select
                    value={
                        employee.department?.id || employee.departmentId || ""
                    }
                    onChange={(e) =>
                        setEmployee({
                            ...employee,
                            department: {id: Number(e.target.value)},
                        })
                    }
                    className="p-2 border rounded col-span-2"
                >
                    <option value="">Select Department</option>
                    {departments.map((d) => (
                        <option key={d.id} value={d.id}>
                            {d.name}
                        </option>
                    ))}
                </select>

                <button className="col-span-2 bg-blue-600 text-white py-2 rounded">
                    {id ? "Update" : "Add"}
                </button>
            </form>
        </div>
    );
}
