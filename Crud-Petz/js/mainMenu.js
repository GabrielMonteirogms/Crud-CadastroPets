import { verificaAutenticacao } from "./modules/auth.js";
import { logoutUi } from "./ui/authUI.js";

document.addEventListener('DOMContentLoaded', () =>{
    if(!verificaAutenticacao()) {return}
    logoutUi()

})