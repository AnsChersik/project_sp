function createFormRegister() {
    const form = document.createElement('form')

    const inputName = document.createElement('input')
    const pName = document.createElement('p')

    const inputSurname = document.createElement('input')
    const pSurname = document.createElement('p')

    const inputLogin = document.createElement('input')
    const pLogin = document.createElement('p')

    const inputPassword = document.createElement('input')
    const pPassword = document.createElement('p')

    const button = document.createElement('button')

    form.classList.add('form')
    inputName.classList.add('formRegistInput')
    inputSurname.classList.add('formRegistInput')
    inputLogin.classList.add('formRegistInput')
    inputPassword.classList.add('formRegistInput')

    pName.classList.add('formRegistInput')
    pSurname.classList.add('formRegistInput')
    pLogin.classList.add('formRegistInput')
    pPassword.classList.add('formRegistInput')

    button.classList.add('formRegistButton')

    pName.textContent = 'Введите имя'
    pSurname.textContent = 'Введите фамилию'
    pLogin.textContent = 'Введите логин'
    pPassword.textContent = 'введите пароль'

    button.textContent = 'Зарегестрироваться'

    form.append(pName)
    form.append(inputName)

    form.append(pSurname)
    form.append(inputSurname)

    form.append(pLogin)
    form.append(inputLogin)

    form.append(pPassword)
    form.append(inputPassword)

    form.append(button)

    return {
        form,
        pName,
        inputName,
        pSurname,
        inputSurname,
        pLogin,
        inputLogin,
        pPassword,
        inputPassword,
        button
    }
}

function createDiv(text) {
    const div = document.createElement('div')
    div.className = text
    return div
}

function saveToLocalStorage(arr) {
    localStorage.setItem('Students', JSON.stringify(arr));
}

let arrayStudents = []

function createApp() {
    const conteiner = document.getElementById('app')

    const avtorizationDiv = createDiv('avtorizationDiv')
    conteiner.append(avtorizationDiv)


    const formRegister = createFormRegister()
    avtorizationDiv.append(formRegister.form)

    formRegister.button.addEventListener('click', (e) => {
        e.preventDefault()
        const inputName = formRegister.inputName.value.trim()
        const inputSurname = formRegister.inputSurname.value.trim()
        const inputLogin = formRegister.inputLogin.value.trim()
        const inputPassword = String(formRegister.inputPassword.value.trim())

        if (inputName !== '' && inputSurname !== '' && inputLogin !== '' && inputPassword !== '') {
            if (inputPassword.length >= 6) {

                let student = {
                    name: inputName,
                    surname: inputSurname,
                    login: inputLogin,
                    password: inputPassword
                }
                arrayStudents.push(student)
                saveToLocalStorage(arrayStudents)
                avtorizationDiv.innerHTML = ''
                createAppLogin()

            } else {
                alert('Кароткий пароль!')
            }
        } else {
            alert('Заполните все поля!')
        }
    })
}

document.addEventListener('DOMContentLoaded', createApp)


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

function createButtonRegist() {
    const button = document.createElement('button')
    button.textContent = "Зарегестрироваться"
    button.disabled = true
    return button
}









function createAppLogin() {
    const conteiner = document.getElementById('app')

    const loginDiv = createDiv('loginDiv')
    conteiner.append(loginDiv)

    const loginForm = createFormLogin()
    loginDiv.append(loginForm.form)

    const registButton = createButtonRegist()
    loginDiv.append(registButton)

    loginForm.button.addEventListener('click', (e) => {
        e.preventDefault()
        const inputLogin = loginForm.inputLogin.value.trim()
        const inputPassword = String(loginForm.inputPassword.value.trim())

        let index = 0

        if (inputLogin !== '' && inputPassword !== '') {

            arrayStudents.forEach(student => {
                index += 1

                if (student.login == inputLogin && student.password == inputPassword) {
                    conteiner.innerHTML = ''
                    createAppWelcome()
                    return index
                } else {
                    alert('Зарегестрируйтесь')
                    registButton.disabled = false
                }
            })
        } else {
            alert('Заполните все поля!')
        }

    })
}


function craeteWelcomeText(name, surname){
    const p = document.createElement('p')
    p.textContent = 'Добрый день ' + surname + ' ' + name
    return p
}



function createAppWelcome() {
    const conteiner = document.getElementById('app')

    const welcomeDiv = createDiv('lowelcomeDivginDiv')
    conteiner.append(welcomeDiv)

    arrayStudents.forEach(student => {})

}

document.addEventListener('DOMContentLoaded', createAppWelcome)
