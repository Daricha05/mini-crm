import { useState } from "react";
import { clientApi } from "../api/clientApi";

export function ClientForm({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    status: "prospect" as "prospect" | "actif",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await clientApi.create(form);
    onSuccess();
    setForm({ name: "", email: "", phone: "", status: "prospect" });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Ajouter un client
      </h2>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <input
          required
          placeholder="Nom complet"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="sm:col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          type="email"
          required
          placeholder="E-mail"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          placeholder="Téléphone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value as any })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="prospect">Prospect</option>
          <option value="actif">Actif</option>
        </select>

        <button
          type="submit"
          className="sm:col-span-2 mt-2 w-full bg-indigo-600 text-white font-medium py-2.5 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition"
        >
          Créer le client
        </button>
      </form>
    </div>
  );
}