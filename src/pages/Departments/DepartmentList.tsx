import React, {useEffect, useState} from "react";
import {
    getDepartments,
    createDepartment,
    updateDepartment,
    deleteDepartment,
} from "../../services/departmentService";
import type {Department} from "../../types/models";

export default function DepartmentList() {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [form, setForm] = useState<Department>({
        name: "",
        location: "",
        annualBudget: 0,
    });
    const [editing, setEditing] = useState<Department | null>(null);

    const load = async () => setDepartments(await getDepartments());
    useEffect(() => {
        load();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editing) await updateDepartment(editing.id!, form);
        else await createDepartment(form);
        setEditing(null);
        setForm({name: "", location: "", annualBudget: 0});
        load();
    };

    const edit = (d: Department) => {
        setEditing(d);
        setForm(d);
    };
    const del = async (id?: number) => {
        if (!id || !confirm("Delete department?")) return;
        await deleteDepartment(id);
        load();
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-4">Departments</h1>
            <form
                onSubmit={handleSubmit}
                className="bg-white p-4 mb-4 rounded shadow grid grid-cols-3 gap-2"
            >
                <input
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    className="p-2 border rounded"
                />
                <input
                    placeholder="Location"
                    value={form.location || ""}
                    onChange={(e) =>
                        setForm({...form, location: e.target.value})
                    }
                    className="p-2 border rounded"
                />
                <input
                    placeholder="Budget"
                    type="number"
                    value={form.annualBudget || 0}
                    onChange={(e) =>
                        setForm({...form, annualBudget: Number(e.target.value)})
                    }
                    className="p-2 border rounded"
                />
                <button className="bg-blue-600 text-white rounded col-span-3 py-2">
                    {editing ? "Update" : "Add"}
                </button>
            </form>

            <div className="bg-white rounded shadow overflow-auto p-4">
                <table className="min-w-full">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Location</th>
                            <th>Budget</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map((d) => (
                            <tr key={d.id} className="border-t">
                                <td>{d.name}</td>
                                <td>{d.location}</td>
                                <td>{d.annualBudget}</td>
                                <td>
                                    <button
                                        onClick={() => edit(d)}
                                        className="text-blue-600 mr-2"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => del(d.id)}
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
