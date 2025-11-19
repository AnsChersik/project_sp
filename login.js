function createFormLogin() {
    const form = document.createElement('form')

    const inputLogin = document.createElement('input')
    const pLogin = document.createElement('p')

    const inputPassword = document.createElement('input')
    const pPassword = document.createElement('p')

    const button = document.createElement('button')

    form.classList.add('form')
    inputLogin.classList.add('formLoginInput')
    inputPassword.classList.add('formLoginInput')

    pLogin.classList.add('formLoginInput')
    pPassword.classList.add('formLoginInput')

    button.classList.add('formRegistButton')

    pLogin.textContent = 'Введите логин'
    pPassword.textContent = 'введите пароль'

    button.textContent = 'Войти'

    form.append(pLogin)
    form.append(inputLogin)

    form.append(pPassword)
    form.append(inputPassword)

    form.append(button)

    return {
        form,
        pLogin,
        inputLogin,
        pPassword,
        inputPassword,
        button
    }
}

function createButtonRegist(){
    const button = document.createElement('button')
    button.textContent = "Зарегестрироваться"
    button.disabled = true
    return button
}


function createApp() {
    const conteiner = document.getElementById('Login')

    const formLogin = createFormLogin()
    conteiner.append(formLogin.form)

    const buttonRegist = createButtonRegist()
    conteiner.append(buttonRegist)


    formLogin.button.addEventListener('click', (e) => {
        e.preventDefault()
        const inputLogin = formLogin.inputLogin.value.trim()
        const inputPassword = formLogin.inputPassword.value.trim()
        if (inputLogin !== '' && inputPassword !== '') {
            // window.location.href = 'login.html'
        } else {
            alert('Заполните все поля')
        }
    })
}


document.addEventListener('DOMContentLoaded', createApp)