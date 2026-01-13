import {
  adicionarPet,
  buscarPet,
  editarPets,
  excluirPets,
  buscarPetsPeloID,
} from "../modules/pets.js";

import { buscarDono } from "../modules/dono.js";


export async function carregarSelectDonos() {
  const donos = await buscarDono();
  const select = document.getElementById("donoPet");

  select.innerHTML = `<option value="">Selecione o dono...</option>`;

  donos.forEach((d) => {
    const option = document.createElement("option");
    option.value = d.id_dono;
    option.textContent = d.nome;
    select.appendChild(option);
  });
}

export async function carregarPets() {
  const dados = await buscarPet();
  const tbody = document.getElementById("tabelaPets");
  tbody.innerHTML = "";

  if (!dados || dados.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center p-4">Nenhum pet cadastrado.</td>
      </tr>
    `;
    return;
  }

  dados.forEach((p) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `  
      <td class="border p-2">${p.nome}</td>        
      <td class="border p-2">${p.especie}</td>
      <td class="border p-2">${p.raca}</td>
      <td class="border p-2">${p.donos?.nome ?? "Sem dono"}</td>

      <td class="border p-2 text-center">

        <button 
          class="btnEditar bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"
          data-id="${p.id_pet}">
          Editar
        </button>

        <button 
          class="btnExcluir bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          data-id="${p.id_pet}">
          Excluir
        </button>

      </td>
    `;

    tbody.appendChild(tr);
  });

  ativarBotoes();
}


function ativarBotoes() {
  // EDITAR
  document.querySelectorAll(".btnEditar").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id; 
      carregarPetsnoFormulario(id);
    });
  });

  
  document.querySelectorAll(".btnExcluir").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = e.currentTarget.dataset.id; 

      const confirm = await Swal.fire({
        title: "Excluir pet?",
        text: "Essa ação não pode ser desfeita!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sim",
        cancelButtonText: "Cancelar",
      });

      if (confirm.isConfirmed) {
        await excluirPets(id);
        carregarPets();
      }
    });
  });
}


document.getElementById("formPets").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const id = form.dataset.id;

  const pet = {
    nome: document.getElementById("nomePet").value,
    especie: document.getElementById("especiePet").value,
    raca: document.getElementById("racaPet").value,
    data_nascimento: document.getElementById("dataNascPet").value,
    id_dono: document.getElementById("donoPet").value,
    sexo: document.querySelector("input[name='sexo']:checked")?.value ?? null,
  };

  try {
    if (id) {
      await editarPets(id, pet);
      Swal.fire("Sucesso", "Pet editado com sucesso!", "success");
    } else {
      await adicionarPet(pet);
      Swal.fire("Sucesso", "Pet cadastrado com sucesso!", "success");
    }

    limparFormulario();
    carregarPets();
  } catch (error) {
    Swal.fire("Erro", error.message, "error");
  }
});


async function carregarPetsnoFormulario(id) {
  const pet = await buscarPetsPeloID(id);
  if (!pet) return;

  const form = document.getElementById("formPets");
  form.dataset.id = pet.id_pet;

  document.getElementById("nomePet").value = pet.nome;
  document.getElementById("especiePet").value = pet.especie;
  document.getElementById("racaPet").value = pet.raca;
  document.getElementById("dataNascPet").value = pet.data_nascimento;
  document.getElementById("donoPet").value = pet.id_dono;

  if (pet.sexo === "M") document.getElementById("mascPet").checked = true;
  if (pet.sexo === "F") document.getElementById("femPet").checked = true;

  form.scrollIntoView({ behavior: "smooth" });
}

function limparFormulario() {
  const form = document.getElementById("formPets");
  form.reset();
  delete form.dataset.id;
}


carregarSelectDonos();
carregarPets();
