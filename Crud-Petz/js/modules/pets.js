import { SUPABASE_URL, API_KEY } from "./config.js";
import { logout } from "./auth.js";

const token = localStorage.getItem("sb_token");

export async function buscarPet() {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/pets?select=*,donos(nome,telefone)`,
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

export async function adicionarPet(pet) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/pets`, {
    method: "POST",
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(pet),
  });

  if (!res.ok) {
    const erro = await res.text();
    throw new Error(erro || "Erro ao adicionar pet.");
  }

  return res.json();
}

export async function editarPets(id, dados) {
  delete dados.id_pet;
  delete dados.id;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/pets?id_pet=eq.${id}`, {
    method: "PATCH",
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(dados),
  });

  if (!res.ok) {
    const erro = await res.text();
    throw new Error(erro || "Erro ao editar pet.");
  }

  return res.json();
}

export async function buscarPetsPeloID(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/pets?select=*,donos(*)&id_pet=eq.${id}`,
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

export async function excluirPets(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/pets?id_pet=eq.${id}`, {
    method: "DELETE",
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const erro = await res.text();
    throw new Error(erro);
  }

  return true;
}
