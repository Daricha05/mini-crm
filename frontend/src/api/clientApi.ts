const API_URL = "http://localhost:8000";

function token(): string {
    return localStorage.getItem("token") || "";
}

export const clientApi = {
    getAll: (status = "") =>
        fetch(`${API_URL}/clients?status=${status}`, {
            headers: { Authorization: `Bearer ${token()}` },
        }).then((r) => {
            if (!r.ok) throw new Error("Erreur API");
            return r.json();
        }),

    create: (client: any) =>
        fetch(`${API_URL}/clients`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token()}`,
            },
            body: JSON.stringify(client),
        }).then((r) => {
            if (!r.ok) throw new Error("Erreur création");
            return r.json();
        }),
};