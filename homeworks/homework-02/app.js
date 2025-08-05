let sleephours = (prompt('Сколько вы спали сегодня?')) 

if (sleephours <= 5) {
    alert('Такое количество часов вашего сна не является нормой!');
} else if (sleephours >= 6) {
    alert('Данное количество часов вашего сна входит в норму');
} else if (sleephours >= 10) {
    alert('Вы слишком много спали, что может повлиять на ваше здоровье!');
} else {
    alert('Вы ввели неправильное значение');
}

let themeunderstand = (confirm('Поняли ли вы сегодняшнюю тему?'))

if (themeunderstand) {
    alert(true)
} else {
    alert(false)
}

let hasplace = (confirm('Есть ли у вас место?'))
let hasmoney = (confirm('Оплачивали ли вы место в зале?'))
if (hasmoney, hasplace = true) {
    alert('Вы не можете купить билет.')
} else if (hasmoney, hasplace = false) {
    alert('Вы можете купить билет.')
}

let str = 'Codify'
if (str = toString) {
    alert('да это строка')
} else {
    alert('I dont know')
}