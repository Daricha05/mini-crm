import { useEffect, useState } from "react";
import { clientApi } from "../api/clientApi";

export function ClientTable() {
  const [clients, setClients] = useState<any[]>([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    clientApi.getAll(filter).then(setClients);
  }, [filter]);

  const badgeColor = (status: string) =>
    status === "actif"
      ? "bg-green-100 text-green-800"
      : "bg-yellow-100 text-yellow-800";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Liste des clients</h2>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="mt-2 sm:mt-0 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">Tous les statuts</option>
          <option value="prospect">Prospect</option>
          <option value="actif">Actif</option>
        </select>
      </div>

      {/* Table wrapper pour mobile */}
      <div className="overflow-auto">
        <table className="min-w-full text-sm text-left text-gray-600">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50">
            <tr>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">E-mail</th>
              <th className="px-4 py-3">Téléphone</th>
              <th className="px-4 py-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{c.name}</td>
                <td className="px-4 py-3">{c.email}</td>
                <td className="px-4 py-3">{c.phone || "—"}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeColor(
                      c.status
                    )}`}
                  >
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!clients.length && (
        <p className="text-center text-gray-500 py-6">Aucun client pour le moment.</p>
      )}
    </div>
  );
}