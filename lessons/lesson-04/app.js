// // alert( 0 === false)
// let a = 0 || 'привет'
// console.log('a =', a)

// let name = ''
// name ||= 'гости'
// console.log('name =', name)

// let role = 'Пользователь'
// role &&= 'Админ'
// console.log('role =', role)

// let isOnline = false
// let isOffline = !isOnline
// console.log('Оффлайн =', isOffline)

// let b = 1 && 'Мир'
// console.log('b =', b)

// let username = null
// displayname = username ?? 'Аноним'
// console.log('Имя =', displayname);

// let city = null
// city ??= 'Бишкек'
// console.log('city =', city);

// let i = 0;

// while (i < 3) {
//     console.log('while: ', i);
//     alert(i)
//     i++;
// }

// let j = 0

// do {
//     console.log('do...while: ', j);
//     j++;
// } while (j < 3);

// for (let k = 0; k < 3; k++) {
//     console.log('for: ', k)
// }

// let H = 0

// while (H < 10) {
//     console/log('while: ', H)
//     alert(H);
//     (H)
//     H++
// }

let N = 0;  
for (let i = 1; i <= 100; i++) {
  N += i;
}
console.log(N);