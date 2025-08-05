const number = parseInt(prompt("Пожалуйста, введите число:"));

if (isNaN(number)) {
  console.log("Ошибка: Вы ввели не число. Пожалуйста, попробуйте еще раз.");
} else {
  console.log(`Таблица умножения для числа ${number}:`);
  for (let i = 1; i <= 10; i++) {
    const result = number * i;
    console.log(`${number} x ${i} = ${result}`);
  }
}

const userNum = parseInt(prompt("Введите число:"));

if (isNaN(userNum) || userNum <= 0) {
  console.log("Ошибка: Введите положительное число.");
} else {
  console.log(`\nКвадраты чисел от 1 до ${userNum}:\n`);
  let currentNum = 1; 
  
  do {
    const squaredVal = currentNum * currentNum;
    console.log(`Квадрат ${currentNum} = ${squaredVal}`);
    currentNum++;
  } while (currentNum <= userNum);
}