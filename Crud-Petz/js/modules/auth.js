import { SUPABASE_URL, API_KEY } from "./config.js"

export async function login(email, password) { // async pois a função vai esperar acontecer tudo para ser executada
    //await signifca que vai esperar acontecer algo, que nesse caso, é a requisição(fetch)
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: {
            'apikey': API_KEY,
            'Content-Type': 'application/json' //informa que o conteúdo será um JSON file
        },
        body: JSON.stringify({ email, password }) //converte o email e a senha em JSON
        
    })

    const data = await res.json() 
    
    //espera a resposta (res) ser confirmada pelo servidor e converte o JSON para um objeto JS


    
    if (res.status === 400) {
    
    const errorData = await res.json();
    console.error("Erro 400: Bad Request.", errorData);
} else {
    
}

    if (res.ok) {
      
        localStorage.setItem('sb_token', data.access_token)
        return true
    } else {
        throw new Error(data.msg || "Erro no login")
        
    }

    

}

export async function verificaAutenticacao() {

    const token = localStorage.getItem('sb_token')

    if (!token) {
        window.location.href = 'index.html'
        return false
    }
}

export function logout(){
    localStorage.removeItem('sb_token')
    window.location.href='index.html'
}


export async function signup(email, password) {
    
    console.log("Tentativa de Cadastro:", { email, password });

    const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
        method: 'POST',
         headers: {
            'apikey': API_KEY,
            'Content-Type': 'application/json' 
        },
        
        body: JSON.stringify({ email, password })
    });
    
 
    const data = await res.json(); 

    if (res.ok) {
       
        return true;
    } else {
        
        const errorMessage = data.msg || data.error_description || "Erro desconhecido no cadastro.";
        
        console.error("ERRO DETALHADO SUPABASE:", errorMessage);
        
        throw new Error(errorMessage);
    }
}