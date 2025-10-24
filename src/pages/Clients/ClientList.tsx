import React, {useEffect, useState} from "react";
import {
    getClients,
    deleteClient,
    createClient,
    updateClient,
} from "../../services/clientService";
import type {Client} from "../../types/models";

export default function ClientList() {
    const [clients, setClients] = useState<Client[]>([]);
    const [editing, setEditing] = useState<Client | null>(null);
    const [form, setForm] = useState<Client>({
        name: "",
        industry: "",
        contactName: "",
        contactPhone: "",
        contactEmail: "",
    });

    const load = async () => setClients(await getClients());
    useEffect(() => {
        load();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editing) await updateClient(editing.id!, form);
        else await createClient(form);
        setEditing(null);
        setForm({
            name: "",
            industry: "",
            contactName: "",
            contactPhone: "",
            contactEmail: "",
        });
        load();
    };

    const edit = (c: Client) => {
        setEditing(c);
        setForm(c);
    };

    const del = async (id?: number) => {
        if (!id || !confirm("Delete client?")) return;
        await deleteClient(id);
        load();
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-4">Clients</h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-4 mb-4 rounded shadow"
            >
                <h2 className="font-semibold mb-2">
                    {editing ? "Edit Client" : "Add Client"}
                </h2>
                <div className="grid grid-cols-2 gap-2">
                    <input
                        placeholder="Name"
                        value={form.name}
                        onChange={(e) =>
                            setForm({...form, name: e.target.value})
                        }
                        className="p-2 border rounded"
                    />
                    <input
                        placeholder="Industry"
                        value={form.industry || ""}
                        onChange={(e) =>
                            setForm({...form, industry: e.target.value})
                        }
                        className="p-2 border rounded"
                    />
                    <input
                        placeholder="Contact Name"
                        value={form.contactName || ""}
                        onChange={(e) =>
                            setForm({...form, contactName: e.target.value})
                        }
                        className="p-2 border rounded"
                    />
                    <input
                        placeholder="Contact Email"
                        value={form.contactEmail || ""}
                        onChange={(e) =>
                            setForm({...form, contactEmail: e.target.value})
                        }
                        className="p-2 border rounded"
                    />
                    <input
                        placeholder="Contact Phone"
                        value={form.contactPhone || ""}
                        onChange={(e) =>
                            setForm({...form, contactPhone: e.target.value})
                        }
                        className="p-2 border rounded"
                    />
                </div>
                <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded">
                    {editing ? "Update" : "Add"}
                </button>
                {editing && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditing(null);
                            setForm({
                                name: "",
                                industry: "",
                                contactName: "",
                                contactPhone: "",
                                contactEmail: "",
                            });
                        }}
                        className="ml-2 text-gray-600"
                    >
                        Cancel
                    </button>
                )}
            </form>

            <div className="bg-white rounded shadow overflow-auto p-4">
                <table className="min-w-full">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Industry</th>
                            <th>Contact</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.map((c) => (
                            <tr key={c.id} className="border-t">
                                <td>{c.name}</td>
                                <td>{c.industry}</td>
                                <td>{c.contactName}</td>
                                <td>
                                    <button
                                        onClick={() => edit(c)}
                                        className="text-blue-600 mr-2"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => del(c.id)}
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
