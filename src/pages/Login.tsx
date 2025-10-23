import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import {login} from "../services/authService";
import {setToken} from "../auth/auth";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const nav = useNavigate();

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await login({username, password});
            setToken(res.token);
            nav("/");
        } catch (err: any) {
            setError(err?.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={submit}
                className="p-8 bg-white rounded shadow-md w-96"
            >
                <h2 className="text-2xl mb-4">Login</h2>
                {error && <div className="text-red-600 mb-2">{error}</div>}
                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="username"
                    className="w-full p-2 border mb-2 rounded"
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="password"
                    className="w-full p-2 border mb-4 rounded"
                />
                <button className="w-full py-2 bg-blue-600 text-white rounded">
                    Login
                </button>
            </form>
        </div>
    );
}
