import {useState, useEffect} from "react";
import {getClientsByUpcomingDeadlines} from "../../services/clientService";
import type {Client} from "../../types/models";

export default function UpcomingClients() {
    const [clients, setClients] = useState<Client[]>([]);

    useEffect(() => {
        getClientsByUpcomingDeadlines(30).then(setClients);
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-4">Clients with Upcoming Deadlines</h1>
            <div className="bg-white rounded shadow">
                <table className="min-w-full">
                    <thead>
                        <tr>
                            <th>Client</th>
                            <th>Email</th>
                            <th>Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.map((c) => (
                            <tr key={c.id} className="border-t">
                                <td>{c.name}</td>
                                <td>{c.email}</td>
                                <td>{c.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
