let moreFruits = ['apple', 'Orange', 'Watermelon']
console.log(moreFruits.at(-1));

let stack = ['Banana', 'Kiwi', 'Coconut']
console.log('  Stack: ' + stack);

console.log('- Pop end: ' + (stack.pop()));
console.log('= result: ' + stack);

stack.push('Mango')
console.log('+ push end: ' + stack);
 
let queue = ['AK47', 'Ak74']
console.log('  Queue: ' + queue);

console.log('- Shift first:' + (queue.shift()));
console.log('= result:'+ queue);

queue.unshift('AKM')
console.log('+ unshift end:' + queue);

let list = ['Apple', 'Mango', 'Orange']
for (let fruit of list) {
    console.log(fruit);
}

for (let fruit of list) {
    console.log(fruit);
}

for (let key in list) {
    console.log(list[key]);
}

let fruits = ['Apple', 'Orange', 'Banana']
fruits.push('Pinapple')
fruits.pop()
fruits.unshift('Strawberry')
fruits.shift()

console.log(fruits.includes('Banana'));
console.log(fruits.indexOf('Banana'));

fruits.forEach((fruit, index) => {
    console.log(index, fruit);
    
})

let upperFruits = fruits.map(f => f.toUpperCase())
console.log(upperFruits);

let filtered = fruits.filter(f => f.length > 6)
console.log(filtered);

let numbers = [1, 9, 5, 3]
numbers.sort((a, b) => a - b)
console.log(numbers);

numbers.reverse()
console.log(numbers);

let sum = numbers.reduce((acc, val) => acc + val, 0)
console.log(sum);

let sliced = fruits.slice(0, 2)
console.log(sliced);

let spliced = fruits.splice(1, 1)
console.log(spliced);
