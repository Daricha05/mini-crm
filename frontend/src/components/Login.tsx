import { useState } from "react";

export function Login({ onLogin }: { onLogin: (tok: string) => void }) {
    const [username, setUsername] = useState("admin");
    const [password, setPassword] = useState("admin");

    const handleLogin = async () => {
        const res = await fetch("http://localhost:8000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        if (!res.ok) return alert("Login échoué");

        const { access_token } = await res.json();
        localStorage.setItem("token", access_token);
        onLogin(access_token);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm">
                <h2 className="text-2xl font-semibold mb-6 text-center">Connexion</h2>

                <div className="flex flex-col gap-4">
                    <input
                        className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        value={username}
                        placeholder="Nom d'utilisateur"
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="password"
                        className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        value={password}
                        placeholder="Mot de passe"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                        onClick={handleLogin}
                        className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                        Se connecter
                    </button>
                </div>
            </div>
        </div>
    );
}
