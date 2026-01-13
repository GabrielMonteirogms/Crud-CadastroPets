import { SUPABASE_URL, API_KEY } from "./config.js";
import { logout } from "./auth.js";

const token = localStorage.getItem("sb_token");


export async function buscarVacinas() {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/vacinas?select=*`,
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


export async function adicionarVacina(vacina) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/vacinas`, {
    method: "POST",
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(vacina),
  });

  if (!res.ok) {
    const erro = await res.text();
    throw new Error(erro || "Erro ao adicionar vacina.");
  }

  return res.json();
}


export async function editarVacina(id, dados) {
  delete dados.id_vacina;
  delete dados.id;

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/vacinas?id_vacina=eq.${id}`,
    {
      method: "PATCH",
      headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(dados),
    }
  );

  if (!res.ok) {
    const erro = await res.text();
    throw new Error(erro || "Erro ao editar vacina.");
  }

  return res.json();
}


export async function buscarVacinaPeloID(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/vacinas?id_vacina=eq.${id}`,
    {
      headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await res.json();
  return data[0] ?? null;
}


export async function excluirVacina(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/vacinas?id_vacina=eq.${id}`,
    {
      method: "DELETE",
      headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const erro = await res.text();
    throw new Error(erro);
  }

  return true;
}
