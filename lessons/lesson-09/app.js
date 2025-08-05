//1
const books = [

    {title: "Игра пристолов", author: "Жордж Мартин", year: 1998},

    {title: "48 законов власти", author: "Роберт Грин", year: 1975},

    {title: "Труп в библиотеке", author: "Агата Кристи", year: 1959},

    {title: "Пикник на обочине", author: "Стругацкие", year: 1974},

    {title: "Война и Мир", author: "Достоевский", year: 1946},

    {title: "10 нигретят", author: "Агата Кристи", year: 1967},

]
function Agata() {
    let filtered = books.filter(f => f.author === "Агата Кристи")
    return filtered
}
console.log(Agata())
 
//2
const fruitsCurrent =  ['apple', 'banana', 'orange', 'apricot', 'Amalaki']
const fruitsNew = ['pineapple',  "blueberry", "cherry"]

function Fruits() {
    let allfruits = fruitsCurrent.concat(fruitsNew)
    return allfruits
}
console.log(Fruits());

//3
const numbers = [10, 22, 34, 40, 67];
function remove() {
    let removing = numbers.pop()
    return numbers
}

console.log(remove())