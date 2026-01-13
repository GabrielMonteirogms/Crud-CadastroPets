import { verificaAutenticacao } from "./modules/auth.js";

import { carregarDono } from "./ui/donoUI.js";


document.addEventListener("DOMContentLoaded", () => {
  if (!verificaAutenticacao()) return;
  
  
  carregarDono();
});