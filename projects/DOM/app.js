const box = document.getElementById('box');
const textInput = document.getElementById('textInput');
const changeTextBtn = document.getElementById('changeTextBtn');
const changeColorBtn = document.getElementById('changeColorBtn');
const addElementBtn = document.getElementById('addElementBtn');
const removeElementBtn = document.getElementById('removeElementBtn');
const itemList = document.getElementById('itemList');

// Смена текста в блоке
changeTextBtn.addEventListener('click', () => {
    const newText = textInput.value;
    box.textContent = newText || 'Пусто';
});

// Смена цвета фона
changeColorBtn.addEventListener('click', () => {
    box.style.backgroundColor =
        box.style.backgroundColor === 'lightblue' ? 'lightgreen' : 'lightblue';
});

// Добавление нового элемента в список
addElementBtn.addEventListener('click', () => {
    const newItem = document.createElement('li');
    newItem.textContent = `Новый элемент ${itemList.children.length + 1}`;
    itemList.appendChild(newItem);
});

// Удаление последнего элемента
removeElementBtn.addEventListener('click', () => {
    if (itemList.lastElementChild) {
        itemList.removeChild(itemList.lastElementChild);
    }
});