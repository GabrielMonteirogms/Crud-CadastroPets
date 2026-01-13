import {
  listarVacinacoes,
  buscarVacinacaoPeloID,
  aplicarVacina,
  editarVacinacao,
  excluirVacinacao
} from "../modules/vacinacao.js";

import { buscarPet } from "../modules/pets.js";
import { buscarVacinas } from "../modules/vacinas.js";

export async function carregarVacinacoes() {
  const dados = await listarVacinacoes();
  const tbody = document.getElementById("tabelaVacinacoes");
  tbody.innerHTML = "";

  if (!dados || dados.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="p-4 text-center">Nenhuma vacinação registrada.</td>
      </tr>
    `;
    return;
  }

  dados.forEach((vacinacao) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td class="border p-2">${vacinacao.pets.nome }</td>
      <td class="border p-2">${vacinacao.vacinas.nome}</td>
      <td class="border p-2">${vacinacao.data_aplicacao}</td>

      <td class="border p-2 text-center">
        <button class="btnEditar bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2" data-id="${vacinacao.id_vacinacao}">Editar</button>
        <button class="btnExcluir bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded" data-id="${vacinacao.id_vacinacao}">Excluir</button>
      </td>
    `;

    tbody.appendChild(tr);
  });

  ativarBotoes();
}


function ativarBotoes() {
  document.querySelectorAll(".btnEditar").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id;
      carregarFormularioVacinacao(id);
    });
  });

  document.querySelectorAll(".btnExcluir").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = e.currentTarget.dataset.id;

      const confirm = await Swal.fire({
        title: "Excluir vacinação?",
        text: "Essa ação não poderá ser desfeita!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sim",
        cancelButtonText: "Cancelar"
      });

      if (confirm.isConfirmed) {
        await excluirVacinacao(id);
        carregarVacinacoes();
      }
    });
  });
}


export async function carregarSelects() {
  const pets = await buscarPet();
  const vacinas = await buscarVacinas();

  const selectPet = document.getElementById("petVacinacao");
  const selectVacina = document.getElementById("vacinaVacinacao");

  selectPet.innerHTML = "";
  selectVacina.innerHTML = "";

  pets?.forEach((p) => {
    selectPet.innerHTML += `<option value="${p.id_pet}">${p.nome} (${p.especie})</option>`;
  });

  vacinas?.forEach((v) => {
    selectVacina.innerHTML += `<option value="${v.id_vacina}">${v.nome}</option>`;
  });
}


document.getElementById("formVacinacao").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const id = form.dataset.id;

  const dados = {
    id_pet: document.getElementById("petVacinacao").value,
    id_vacina: document.getElementById("vacinaVacinacao").value,
    data_aplicacao: document.getElementById("dataAplicacao").value,
  };

  try {
    if (id) {
      await editarVacinacao(id, dados);
      Swal.fire("Sucesso", "Vacinação atualizada!", "success");
    } else {
      await aplicarVacina(dados);
      Swal.fire("Sucesso", "Vacinação registrada!", "success");
    }

    limparFormulario();
    carregarVacinacoes();

  } catch (err) {
    Swal.fire("Erro", err.message, "error");
  }
});


async function carregarFormularioVacinacao(id) {
  await carregarSelects();

  const vacinacao = await buscarVacinacaoPeloID(id);
  if (!vacinacao) return;

  const form = document.getElementById("formVacinacao");
  form.dataset.id = vacinacao.id_vacinacao;

  document.getElementById("petVacinacao").value = vacinacao.id_pet;
  document.getElementById("vacinaVacinacao").value = vacinacao.id_vacina;
  document.getElementById("dataAplicacao").value = vacinacao.data_aplicacao;
  console.log(vacinacao);

  form.scrollIntoView({ behavior: "smooth" });
}


function limparFormulario() {
  const form = document.getElementById("formVacinacao");
  form.reset();
  delete form.dataset.id;
}

carregarSelects();
carregarVacinacoes();