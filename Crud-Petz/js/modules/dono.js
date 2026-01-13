import { SUPABASE_URL, API_KEY } from "./config.js";
import { logout } from "./auth.js";

const token = localStorage.getItem("sb_token");

export async function buscarDono() {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/donos?select=*,pets(nome,especie)`,
    {
      headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (res.status === 401) logout();
  return res.json();
}


export async function adicionarDono(dono) {
  if (!dono || typeof dono !== "object") {
    throw new Error("Objeto 'dono' inválido.");
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/donos`, {
    method: "POST",
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dono),
  });

  if (res.status === 201) return true;
  if (res.ok) return res.json();

  try {
    const errorBody = await res.json();
    throw new Error(errorBody.message || `Erro do servidor: ${res.status}`);
  } catch {
    throw new Error(`Falha na requisição: Status ${res.status}`);
  }
}

export async function editarDono(id, dados) {

  
  delete dados.id_dono;
  delete dados.id;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/donos?id_dono=eq.${id}`, {
    method: "PATCH",
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  if (res.status === 204) return true;
  if (res.ok) return res.json();

  try {
    const errorBody = await res.json();
    throw new Error(errorBody.message || `Erro do servidor: ${res.status}`);
  } catch {
    throw new Error(`Falha na requisição: Status ${res.status}`);
  }
}

export async function buscarDonoPeloID(id) {
  if (!id) return null;

  id = Number(id);

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/donos?id_dono=eq.${id}&select=*`,
    {
      headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error(`Erro ao buscar Dono: ${res.statusText}`);
  }

  const data = await res.json();
  return data[0] ?? null;
}

export async function excluirDono(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/donos?id_dono=eq.${id}`, {
    method: "DELETE",
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${token}`,
    },
  });

  return res.ok;
}
