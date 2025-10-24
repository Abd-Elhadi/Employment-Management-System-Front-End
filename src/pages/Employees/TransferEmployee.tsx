import {useState, useEffect} from "react";
import {transferEmployee} from "../../services/employeeService";
import {getEmployees} from "../../services/employeeService";
import {getDepartments} from "../../services/departmentService";
import type {Employee, Department} from "../../types/models";

export default function TransferEmployee() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [departments, setDepartments] = useState<Department[]>([]);
    const [selectedEmp, setSelectedEmp] = useState<number>();
    const [newDept, setNewDept] = useState<number>();
    const [message, setMessage] = useState("");

    useEffect(() => {
        getEmployees().then(setEmployees);
        getDepartments().then(setDepartments);
    }, []);

    const handleTransfer = async () => {
        if (!selectedEmp || !newDept) return;
        await transferEmployee(selectedEmp, newDept);
        setMessage("Employee transferred successfully ✅");
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-4">Transfer Employee</h1>

            <div className="flex gap-2 mb-4">
                <select
                    className="border p-2 rounded"
                    onChange={(e) => setSelectedEmp(Number(e.target.value))}
                >
                    <option value="">Select Employee</option>
                    {employees.map((e) => (
                        <option key={e.id} value={e.id}>
                            {e.fullName}
                        </option>
                    ))}
                </select>

                <select
                    className="border p-2 rounded"
                    onChange={(e) => setNewDept(Number(e.target.value))}
                >
                    <option value="">Select New Department</option>
                    {departments.map((d) => (
                        <option key={d.id} value={d.id}>
                            {d.name}
                        </option>
                    ))}
                </select>

                <button
                    onClick={handleTransfer}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Transfer
                </button>
            </div>

            {message && <div className="text-green-600">{message}</div>}
        </div>
    );
}
