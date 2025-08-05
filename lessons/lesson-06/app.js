// function showmessage() {
//     alert(" Всем привет! ")
// }
// showmessage()

// let sayHi = function() {
//     alert(" Привет! ")
// }
// sayHi()

// function add (a, b) {
//     return a + b
// }

// console.log(result);
// let result = add(3, 5)

let userName = (prompt('Как вас зовут?'))
function greetUser() {
    return 'Привет, ' + userName
}


alert(greetUser())
console.log(greetUser());



let a = 5
let b = 6
function multiply(a, b) {
    return a * b
}
alert(multiply(a, b))
console.log(multiply(a, b));



const getSquare = (num) => {
    return num * num
}