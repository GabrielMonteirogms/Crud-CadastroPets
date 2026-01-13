import { login,logout,signup } from "../modules/auth.js"

export function loginUi() {
    const form = document.getElementById('formLogin')
    if (!form) return

    form.addEventListener('submit', async (e) => {
        e.preventDefault()
        const email = document.getElementById('email').value
        const password = document.getElementById('password').value

        if (!email || !password) {
            Swal.fire({
                icon: 'error',
                title: 'Erro de login',
                text: 'É obrigatorio informar o email e a senha para fazer o login',
                confirmButtonText: 'Tentar novamente'
            })
            return
        }

        try {
            await login(email, password)
            await Swal.fire({
                icon: 'success',
                title: 'Login bem sucedido!',
                text: 'Redirecionando para o menu...',
                showConfirmButton: false,
                timer: 1500
            })
            window.location.href = 'menuPETZ.html'

        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'Erro ao efetuar o login',
                text: err.msg || 'Erro no login',
                confirmButtonText: 'Tentar novamente',
                timer: 1500
            })


        }
    })
}


export function logoutUi(){
    document.getElementById('btnLogout').addEventListener('click', logout)
}


export function signupUi() {
    const form = document.getElementById('formSignup')
    if (!form) return

    form.addEventListener('submit', async (e) => {
        e.preventDefault()
        const email = document.getElementById('email').value
        const password = document.getElementById('password').value

        if (!email || !password) {
            Swal.fire({
                icon: 'error',
                title: 'Erro de cadastro',
                text: 'É obrigatorio informar o email e a senha para fazer o cadastro',
                confirmButtonText: 'Tentar novamente'
            })
            return
        }

        try {
            await signup(email, password)
            await Swal.fire({
                icon: 'success',
                title: 'Cadastro bem sucedido!',
                text: 'Redirecionando para o menu...',
                showConfirmButton: false,
                timer: 1500
            })
            window.location.href = 'index.html'
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'Erro ao efetuar o cadastro',
                text: err.msg,
                confirmButtonText: 'Tentar novamente',
                timer: 1500
            })


        }
    })


}