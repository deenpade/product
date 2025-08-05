// let num = 123
// console.log(String(num))
// console.log(num.toString())
// console.log(typeof String(num))

// let str = '365'
// console.log(Number(str))
// console.log(typeof Number(str));

// console.log(parseInt('42px'))

// console.log(Boolean (0));

// let a = 10
// let b = 3

// console.log('Остаток деления: ', a % b);
// console.log('Деление: ', a / b);

// console.log(Math.round(4.9));


// let age = 17

// if (age >= 18){
//     console.log('Можн')
// } else {
//     console.log('Не')
// }
// let score = 100
// if (score >= 90 ) {
//     console.log('Отлично!');
// } else if (score >= 75) {
//     console.log('Хорошо!');
// } else if (score >= 50) {
//     console.log('Сойдет!');
// }

//     let num1 = "5";
//     let num2 = 5; 
//     console.log(num1 + num2);

// let age1 = 14
// let haspassport = true
// if (age1 >= 18) {
//  if (haspassport) {
//     console.log('Можно путешествовать')
//  } else {
//     console.log('Нужен паспорт');
//  }
// } else {
//     console.log('Слишком Молодой');
// }
let age = prompt ('Введите ваш возраст')
let hasaccount = prompt ('Введите номер вашего паспорта')

if (age >=14) {
    if (hasaccount) {
        alert('Вы уже имеет паспорт.')
    } else {
        console.log ('Вам требуется оформить паспорт')
    }
}
if (age <=13) {
    alert ('Вы не достигли 14-и летия для оформления паспорта')
}
if (hasaccount = hasaccount) {
    
} else {
    alert ('Вам требуется написать ваш номер паспорта')
}