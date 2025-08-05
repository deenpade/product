let a = 6
let b = 4
let c = 2
let first = 36325
let second = 9824
let third = 777


let day = 2
// 1
function multiply() {
    return first * second
}
function add() {
    return multiply() + third
}
let result = add()
console.log(result);



// 2
function getSquare() {
    return a ** b
}
console.log(getSquare());
// 3
function add1() {
    return a + b
}
console.log(add1());
// 4
function remake1() {
    return a - b / c
}
console.log(remake1());
// 5
function weekdays() {
    switch (day) {
        case 1:
            return('понедельник')
            break
        case 2:
            return('Вторник')
            break
        case 3:
            return('Среда')
            break
        case 4:
            return('Четверг')
            break
        case 5:
            return('Пятница')
            break
        case 6:
            return('Суббота')
            break
        case 7:
            return('Воскресенье')
            break

        default:
            return('нерпавильное значение')
            break
    }
}
console.log(weekdays());
// 6
let num = 2
function non() {
    if (num % 2 == 0) {
        return(true)
    } else {
        return(false)
    }
}
console.log(non());

const userInput = parseInt(prompt("Введите число:"));

if (isNaN(userInput)) {
  console.log("Ошибка: Вы ввели не число.");
} else {
  console.log(`Таблица умножения для ${userInput}:`);
  for (let multiplier = 1; multiplier <= 10; multiplier++) {
    const product = userInput * multiplier;
    console.log(`${userInput} x ${multiplier} = ${product}`);
  }
}

const entryNumber = parseInt(prompt("Введите число:"));

if (isNaN(entryNumber) || entryNumber <= 0) {
  console.log("Ошибка: Введите положительное число.");
} else {
  console.log(`Квадраты чисел от 1 до ${entryNumber}:`);
  let counter = 1; 
  
  do {
    const currentSquare = counter * counter;
    console.log(`Квадрат ${counter} = ${currentSquare}`);
    counter++;
  } while (counter <= entryNumber);
}