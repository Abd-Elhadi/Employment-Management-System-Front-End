import {Outlet} from "react-router-dom";
import Nav from "./Nav";

export default function Layout() {
    return (
        <div className="flex min-h-screen bg-gray-100">
            <Nav />
            <div className="flex-1 p-6 overflow-auto">
                <Outlet />
            </div>
        </div>
    );
}
