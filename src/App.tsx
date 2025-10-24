import {Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/Employees/EmployeeList";
import EmployeeForm from "./pages/Employees/EmployeeForm";
import ProjectList from "./pages/Projects/ProjectList";
import ProjectDetail from "./pages/Projects/ProjectDetail";
import DepartmentList from "./pages/Departments/DepartmentList";
import ClientList from "./pages/Clients/ClientList";
import PrivateRoute from "./auth/PrivateRout";
import Layout from "./components/Layout";
import ProjectByDepartment from "./pages/Projects/ProjectByDepartment";
import TransferEmployee from "./pages/Employees/TransferEmployee";
import UpcomingClients from "./pages/Clients/UpcomingClients";

function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route
                path="/"
                element={
                    <PrivateRoute>
                        <Layout />
                    </PrivateRoute>
                }
            >
                <Route index element={<Dashboard />} />

                {/* Employees */}
                <Route path="employees" element={<EmployeeList />} />
                <Route path="employees/new" element={<EmployeeForm />} />
                <Route path="employees/:id" element={<EmployeeForm />} />
                <Route
                    path="employees/transfer"
                    element={<TransferEmployee />}
                />

                {/* Projects */}
                <Route path="projects" element={<ProjectList />} />
                <Route path="projects/:id" element={<ProjectDetail />} />
                <Route
                    path="projects/department"
                    element={<ProjectByDepartment />}
                />

                {/* Clients */}
                <Route path="clients" element={<ClientList />} />
                <Route path="clients/upcoming" element={<UpcomingClients />} />

                {/* Departments */}
                <Route path="departments" element={<DepartmentList />} />
            </Route>

            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}

export default App;
