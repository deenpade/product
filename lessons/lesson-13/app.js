function Add() {
    let li = document.createElement('li')
    let input = document.createElement('input')
    let delButton = document.createElement('button')

    li.className = 'item'
    delButton.id = 'delete'

    ul.appendChild(li)
    li.appendChild(input)
    li.appendChild(delButton)

    return li;
}
let addButton = document.getElementById('add')