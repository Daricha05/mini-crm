import { useState, useEffect } from "react";
import { ClientTable } from "./components/ClientTable";
import { ClientForm } from "./components/ClientForm";
import { Login } from "./components/Login";

function App() {
  const [refresh, setRefresh] = useState(0);
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) setToken(t);
  }, []);

  if (!token) return <Login onLogin={setToken} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-indigo-700 tracking-tight">
            Mini-CRM
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Gérez vos clients en quelques clics
          </p>
        </header>

        {/* Carte Formulaire */}
        <section className="mb-8">
          <ClientForm onSuccess={() => setRefresh((r) => r + 1)} />
        </section>

        {/* Carte Tableau */}
        <section>
          <ClientTable key={refresh} />
        </section>
      </div>
    </div>
  );
}
export default App;