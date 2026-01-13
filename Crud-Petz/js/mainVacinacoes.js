import { verificaAutenticacao } from "./modules/auth.js";
import { carregarVacinacoes,carregarSelects } from "./ui/vacinacaoUI.js";


document.addEventListener("DOMContentLoaded", () => {
  if (!verificaAutenticacao()) return;
  carregarVacinacoes();
  carregarSelects();
  
});