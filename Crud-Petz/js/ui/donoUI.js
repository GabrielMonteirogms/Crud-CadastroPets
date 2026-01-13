import {
  adicionarDono,
  buscarDono,
  editarDono,
  excluirDono,
  buscarDonoPeloID,
} from "../modules/dono.js";

export async function carregarDono() {
  const dados = await buscarDono();
  const tbody = document.getElementById("tabelaDono");
  tbody.innerHTML = "";

  if (dados.length === 0) {
    tbody.innerHTML = `<tr>
        <td colspan="4">Ainda não há nenhum dono cadastrado</td>
      </tr>`;
    return;
  }

  dados.forEach((d) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `  
      <td class="border p-2">${d.nome}</td>        
      <td class="border p-2">${d.email}</td>
      <td class="border p-2">${d.telefone}</td>
      <td class="border p-2">${d.endereco}</td>
      
      <td class="border p-2 text-center">

        <button 
          class="btnEditar bg-blue-400 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"
          data-id="${d.id_dono}">
          Editar
        </button>

        <button 
          class="btnExcluir bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          data-id="${d.id_dono}">
          Excluir
        </button>

      </td>

    `;

    tbody.appendChild(tr);
  });

  
  document.querySelectorAll(".btnExcluir").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = e.target.dataset.id;

      const result = await Swal.fire({
        title: "Confirma a exclusão?",
        text: "Isso irá excluir o dono cadastrado e NÃO poderá ser desfeito!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Sim, excluir!",
        cancelButtonText: "Cancelar",
      });

      if (result.isConfirmed) {
        await excluirDono(id);
        carregarDono();
      }
    });
  });

  
  document.querySelectorAll(".btnEditar").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.target.dataset.id;
      carregarDononoFormulario(id);
    });
  });
}


document.getElementById("formDonos").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const id = form.dataset.id;  

  const dono = {
    nome: document.getElementById("nomeDono").value.trim(),
    telefone: document.getElementById("telefone").value.trim(),
    email: document.getElementById("email").value.trim(),
    endereco: document.getElementById("endereco").value.trim(),
  };

  try {
    if (id) {
      await editarDono(id, dono);
      Swal.fire("Sucesso!", "Dono editado com sucesso!", "success");
    } else {
      await adicionarDono(dono);
      Swal.fire("Sucesso!", "Novo dono cadastrado!", "success");
    }

    limparFormulario();
    carregarDono();
  } catch (error) {
    Swal.fire("Erro", error.message);
  }
});


async function carregarDononoFormulario(id) {
  const dono = await buscarDonoPeloID(id);
  if (!dono) return;

  const form = document.getElementById("formDonos");
  form.dataset.id = dono.id_dono; 

  document.getElementById("nomeDono").value = dono.nome;
  document.getElementById("telefone").value = dono.telefone;
  document.getElementById("email").value = dono.email;
  document.getElementById("endereco").value = dono.endereco;
}

function limparFormulario() {
  const form = document.getElementById("formDonos");
  form.reset();
  form.removeAttribute("data-id"); 
}

carregarDono();
