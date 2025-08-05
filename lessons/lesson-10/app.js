// //однократная задержка в setTimeOut
// setTimeout(function () {
//     console.log("Сообщение через 2 секунды");
// }, 2000)

// setTimeout (function () {
//     console.log("Зачем ждешь?");
// }, 10000)

// let count = 0;
// const intervalid = setInterval(function() {
//     count++;
//     console.log(`Интервал: прошло ${count} секунды`);
    
//     if (count === 5) {
//         clearInterval(intervalid);
//         console.log((`Интервал: остановлен после 5 секунд`));
//     }
// }, 1000)

// function sayHi() {
//     alert("ПРив ет");
// }

// setTimeout(sayHi, 1000)

// setTimeout(() => {
//     console.log('приветб пршло 3 секундес');
// }, 3000)

function number() {

}

const password1 = 5000;
let guess1 = 0;

function bruteForce() {
    console.log('Пробую пароль:', guess1);
    if (guess1 === password1) {
        console.log('Пароль найден! ->', guess1);
        return
    }

    guess1++;
    setTimeout(bruteForce, 10);
}

bruteForce();