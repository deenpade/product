let contact = [
    {
        id: 1,
        name: 'Deniz',
        number: '+996 707 87 99 87'
    },
    {
        id: 2,
        name: 'Rudolf',
        number: '+905 365 496 287'
    }
]
const name = document.querySelector('.name')
const number = document.querySelector('.number')
const email = document.querySelector('.email')
const addBtn = document.querySelector('.add_contact')
const ul = document.querySelector('.contact_list')

function render() {
    ul.innerHTML = '';
    contact.forEach((el) =>{
        const li = document.createElement('li')
        li.setAttribute('data-id', el.id)
        li.innerHTML = `<span>${el.name} -- ${el.number} -- ${el.email}</span>
        <button class = 'delete_btn'>Delete</button>`
        ul.append(li)
    })
}
const addContact = (newName, newNumber, newEmail) => {
    contact.push(
        {
            id: Date.now(),
            name: newName,
            number: newNumber,
            email: newEmail
        }
    )
}

const deleteContact = (currentId) => {
    const newContacts = contact.filter((el) => {
        if (el.id === currentId) {

        } else {
            return el;
        }
    })
}
contact = newContacts