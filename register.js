let questionArray = [{
    id: 1,
    question: "Почему трава зеленая?",
    options: ["Потому что", "Да", "Нет", "Фотозинтез"],
    correctAnswer: 4
}, {
    id: 2,
    question: "Вести груша нельзя скушать",
    options: ["Яблоко", "Груша", "Лампочка", "Лапочка"],
    correctAnswer: 3
}, {
    id: 3,
    question: "Js это",
    options: ["Язык программирования", "Язык", "Буквы", "Да"],
    correctAnswer: 1
}]

let questionIndex = 0
let countResult = 0

let arrayStudents = JSON.parse(localStorage.getItem('Students')) || []
let loginStudents = []

function random(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]
    }
}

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

function saveToLocalStorage(arr, text) {
    localStorage.setItem(text, JSON.stringify(arr))
}

function createButton(text) {
    const button = document.createElement('button')
    button.textContent = text
    return button
}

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

function craeteWelcomeText(name, surname) {
    const p = document.createElement('p')
    p.textContent = 'Добрый день ' + surname + ' ' + name
    return p
}


function createAppWelcome(name, surname) {
    const conteiner = document.getElementById('app')
    conteiner.innerHTML = ''

    const welcomeDiv = createDiv('welcomeDiv')
    conteiner.append(welcomeDiv)

    const welcomeText = craeteWelcomeText(name, surname)
    welcomeDiv.append(welcomeText)

    const buttonContinue = createButton('Перейти к квесту')
    welcomeDiv.append(buttonContinue)

    buttonContinue.addEventListener('click', () => {
        conteiner.innerHTML = ''

        createAppKviz()
    })


}


function createAppRegister() {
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
                saveToLocalStorage(arrayStudents, 'Students')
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

function createAppLogin() {
    const conteiner = document.getElementById('app')

    conteiner.innerHTML = ''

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
        let foundStudentIndex = -1
        if (inputLogin !== '' && inputPassword !== '') {
            arrayStudents.forEach(student => {
                if (student.login == inputLogin && student.password == inputPassword) {

                    let loginStudent = {
                        name: student.name,
                        surname: student.surname,
                        login: student.login,
                        password: student.password
                    }
                    foundStudentIndex = 1
                    loginStudents = [loginStudent]
                    createAppWelcome(loginStudent.name, loginStudent.surname)
                    return
                }
            })
            if (foundStudentIndex == -1) {
                alert('Зарегестрируйтесь')
                registButton.disabled = false
            }
        } else {
            alert('Заполните все поля!')
        }

    })

    registButton.addEventListener('click', () => {
        conteiner.innerHTML = ''
        createAppRegister()
    })
}

function craeteQuestion() {
    const kvizDiv = document.getElementById('kvizDiv');
    kvizDiv.innerHTML = ''

    if (questionIndex >= questionArray.length) {
        const resultP = document.createElement('p')
        resultP.textContent = 'Вы набрали ' + countResult + ' правильных ответов.'
        const buttonReset = createButton('Начать заново')

        kvizDiv.append(resultP)
        kvizDiv.append(buttonReset)

        buttonReset.addEventListener('click', () => {
            createAppKviz()
        })
        return
    }

    const questions = questionArray[questionIndex]

    const pQuestion = document.createElement('p')
    pQuestion.textContent = questions.question
    kvizDiv.append(pQuestion)

    questions.options.forEach((option, index) => {
        const btn = document.createElement('button')
        btn.textContent = option

        btn.addEventListener('click', () => {
            if (index + 1 === questions.correctAnswer) {
                countResult++
            }
            questionIndex++
            craeteQuestion()
        })

        kvizDiv.append(btn)
    })
}

function createAppKviz() {
    questionIndex = 0
    countResult = 0
    const container = document.getElementById('app')
    container.innerHTML = ''

    const kvizDiv = document.createElement('div')
    kvizDiv.id = 'kvizDiv'
    container.append(kvizDiv)

    craeteQuestion()
}
document.addEventListener('DOMContentLoaded', createAppRegister)