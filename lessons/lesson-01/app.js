// console.log('Hello RDR2')
// const, let, var
// const не меняется
const name1 = "Aizada";
console.log(name1);

// let меняется
let nameUser = "Box1";
nameUser = "Ariet";
console.log(nameUser);

var age1 = 43;
console.log(age1);

const name2 = "Deniz";
const secname2 = "Murataliev";
var age2 = 15;
const gmail2 = "boywidepants@gmail.com";
const password2 = "*******";
console.log (name2, secname2, age2, gmail2, password2);

// типы данных
// string - строка
const name3 = "Ahmed";
const name4 = "Ruslan";
const name5 = "Marat";
const input = `INPUT NAME - ${name5}`;
console.log(name3,name4,name5);
console.log(input);

// number - число
const age3 = 22;
const height3 = 177;
console.log(age3, height3);

// boolean - true/false
let isstudent = true;
let isteacher = false;
console.log(isstudent, isteacher)

// null - пустое значение
let emptyvalue = null;
console.log(emptyvalue)

// undefined - Неопределенное значение
let a1 ;
console.log(a1);

// bigint - большие числа
let bignumber = 1234567890123456789012345678901234567890123456789012345678901234567890n;
console.log(bignumber);

// symbol - уникальный идентификатор
let id = Symbol("id1")
console.log(id)