var str1 = 'Привет '
var str2 = 'Вася'
console.log(str1 + str2);


let name1 = (prompt('Введите имя'))
alert('Привет, ' + name1)


const login = (prompt('Введите ваш логин'))
const password = (Number(prompt('Придумайте уникальный пароль')))
const birth = (Number(prompt('Введите ваш год рождения')))
const gender = (prompt('Введите ваш пол'))

let person = {
    login: login,
    password: password,
    birth: birth,
    gender: gender,
}
console.log(person)


let sum = 0
while (sum < 3601) {
    console.log('Считаем секунды в 1 часе... ' + sum);
    (sum)
    sum++
}