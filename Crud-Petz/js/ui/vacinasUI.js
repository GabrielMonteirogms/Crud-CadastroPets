import {
    adicionarVacina,
    buscarVacinas,
    buscarVacinaPeloID,
    editarVacina,
    excluirVacina
} from "../modules/vacinas.js";



export async function carregarVacinas() {
    const dados = await buscarVacinas();
    const tbody = document.getElementById("tabelaVacinas");
    tbody.innerHTML = "";

    if (!dados || dados.length === 0) {
        tbody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center p-4">Nenhuma vacina cadastrada.</td>
      </tr>
    `;
        return;
    }

    dados.forEach((v) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `  
      <td class="border p-2">${v.nome}</td>        
      <td class="border p-2">${v.descricao}</td>
      <td class="border p-2">${v.fabricante}</td>
      <td class="border p-2">${v.doses}</td>
      <td class="border p-2">${v.validade}</td>

      <td class="border p-2 text-center">

        <button 
          class="btnEditar bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"
          data-id="${v.id_vacina}">
          Editar
        </button>

        <button 
          class="btnExcluir bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          data-id="${v.id_vacina}">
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
            carregarVacinasnoFormulario(id);
        });
    });


    document.querySelectorAll(".btnExcluir").forEach((btn) => {
        btn.addEventListener("click", async (e) => {
            const id = e.currentTarget.dataset.id;

            const confirm = await Swal.fire({
                title: "Excluir vacina?",
                text: "Essa ação não pode ser desfeita!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Sim",
                cancelButtonText: "Cancelar",
            });

            if (confirm.isConfirmed) {
                await excluirVacina(id);
                carregarVacinas();
            }
        });
    });
}



document.getElementById("formVacinas").addEventListener("submit", async (e) => {
    e.preventDefault();

    const form = e.target;
    const id = form.dataset.id;

    const vacina = {
        nome: document.getElementById("nomeVacina").value,
        descricao: document.getElementById("descricao").value,
        fabricante: document.getElementById("fabricante").value,
        doses: document.getElementById("doses").value,
        validade: document.getElementById("dataValidade").value,
    };

    try {
        if (id) {
            await editarVacina(id, vacina);
            Swal.fire("Sucesso", "Vacina editada com sucesso!", "success");
        } else {
            await adicionarVacina(vacina);
            Swal.fire("Sucesso", "Vacina cadastrada com sucesso!", "success");
        }

        limparFormulario();
        carregarVacinas();
    } catch (error) {
        Swal.fire("Erro", error.message, "error");
    }
});


async function carregarVacinasnoFormulario(id) {
    const vacina = await buscarVacinaPeloID(id);
    if (!vacina) return;

    const form = document.getElementById("formVacinas");
    form.dataset.id = vacina.id_vacina;

    document.getElementById("nomeVacina").value = vacina.nome;
    document.getElementById("descricao").value = vacina.descricao;
    document.getElementById("fabricante").value = vacina.fabricante;
    document.getElementById("doses").value = vacina.doses
    document.getElementById("dataValidade").value = vacina.validade;

    form.scrollIntoView({ behavior: "smooth" });
}

function limparFormulario() {
    const form = document.getElementById("formVacinas");
    form.reset();
    delete form.dataset.id;
}
carregarVacinas();