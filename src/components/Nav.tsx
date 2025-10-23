import {NavLink, useNavigate} from "react-router-dom";
import {logout} from "../auth/auth";

export default function Nav() {
    const nav = useNavigate();

    const linkClass = ({isActive}: {isActive: boolean}) =>
        `block px-4 py-2 rounded hover:bg-gray-200 ${
            isActive ? "bg-gray-300 font-semibold" : ""
        }`;

    return (
        <nav className="w-56 bg-white border-r shadow-sm flex flex-col">
            <div className="p-4 font-bold text-lg border-b">EEMS</div>
            <div className="flex-1 p-2 space-y-1">
                <NavLink to="/" className={linkClass}>
                    Dashboard
                </NavLink>
                <NavLink to="/employees" className={linkClass}>
                    Employees
                </NavLink>
                <NavLink to="/projects" className={linkClass}>
                    Projects
                </NavLink>
                <NavLink to="/departments" className={linkClass}>
                    Departments
                </NavLink>
                <NavLink to="/clients" className={linkClass}>
                    Clients
                </NavLink>
            </div>
            <button
                onClick={() => {
                    logout();
                    nav("/login");
                }}
                className="m-4 py-2 bg-red-500 text-white rounded"
            >
                Logout
            </button>
        </nav>
    );
}
