import { verificaAutenticacao } from "./modules/auth.js";
import { carregarVacinas } from "./ui/vacinasUI.js";


document.addEventListener("DOMContentLoaded", () => {
  if (!verificaAutenticacao()) return;
  carregarVacinas();
});