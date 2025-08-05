const title = document.getElementById('mainTitle')
title.style.color = "blue"
console.log(title.innerText);

const inputField = document.querySelector('.form-field')
console.log(inputField.placeholder);

const greetButton = document.querySelector('#greetBtn')
console.log(greetBtn.innerText);

const messages = document.querySelectorAll('.message')
messages.forEach((msg, index) => {
    msg.innerText = `новое сообщение ${index + 1}`
})
console.log('querySelectorAll NodeList:', messages);

const listItems = document.getElementsByClassName('list-item')
for (let i = 0; i < listItems.length; i++) {
    listItems[i].style.fontWeight = 'bold';
    listItems[i].style.color = 'green';
}
console.log('getElementByClassName HTMLCollection:', listItems)

const allParagraphs = document.getElementsByTagName('p')
console.log('getElementsByTagName:');
for (let p of allParagraphs) {
    console.log(p.textContent);    
}

greetButton.addEventListener('click', () => {
    const name = inputField.value
    if (name.trim() === '') {
        alert('Пожалуйста, введите имя!')
    } else {
        alert(`Приветики рулетик, ${name}!`)
        title.innerText = `Дарова ${name}`
        title.classList.add('highlight')
    }
})