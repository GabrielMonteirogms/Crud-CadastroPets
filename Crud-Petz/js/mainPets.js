import { verificaAutenticacao } from "./modules/auth.js";
import { carregarPets, carregarSelectDonos } from "./ui/petsUI.js"


document.addEventListener("DOMContentLoaded", () => {
  if (!verificaAutenticacao()) return;
  
  carregarPets();
  carregarSelectDonos()
});