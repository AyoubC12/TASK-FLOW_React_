import axios from "axios";
import { unwrapJsonServerList } from "./jsonServer";

const api = axios.create({
  baseURL: "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

api.interceptors.response.use((response) => {
  if (response.data && typeof response.data === "object" && "value" in response.data) {
    response.data = unwrapJsonServerList(response.data);
  }
  return response;
});

// Fonction pour gérer le token d'authentification
export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

// Export par défaut + export nommé (recommandé)
export { api };
export default api;