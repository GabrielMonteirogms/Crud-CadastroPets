import { SUPABASE_URL, API_KEY } from "./config.js";
import { logout } from "./auth.js";

const token = localStorage.getItem("sb_token");


export async function listarVacinacoes() {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/vacinacao?select=*,pets(*),vacinas(*)`,
    {
      headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    }
  );

  if (res.status === 401) logout();

  const data = await res.json();


  return Array.isArray(data) ? data : data.data || [];
}




export async function aplicarVacina(registro) {

  const res = await fetch(`${SUPABASE_URL}/rest/v1/vacinacao`, {
    method: "POST",
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(registro),
  });

  if (!res.ok) {
    const erro = await res.text();
    throw new Error(erro || "Erro ao aplicar vacina.");
  }

  return res.json();
}


export async function editarVacinacao(id, dados) {

 

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/vacinacao?id_vacinacao=eq.${id}`,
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
    throw new Error(erro || "Erro ao editar vacinação.");
  }

  return res.json();
}


export async function buscarVacinacaoPeloID(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/vacinacao?select=*,vacinas(*),pets(*)&id_vacinacao=eq.${id}`,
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

export async function excluirVacinacao(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/vacinacao?id_vacinacao=eq.${id}`,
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
