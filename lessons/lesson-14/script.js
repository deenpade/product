const root = document.getElementById('root')
const users_wrapper = document.createElement('div')
users_wrapper.className = 'users_wrapper'
root.appendChild(users_wrapper)

function createElement(user) {
    let html = `
        <div class="user_info">
            <h2 class="user_title">User</h2>
                <div class="user_description">
                    <p class="user_name"> ${user.name}</p>
                    <p class="user_login"> ${user.username}</p>
                    <ul class="address">
                        <li>
                            City: ${user.address.city}
                        </li>
                        <li>
                            Street: ${user.address.street}
                        </li>
                    </ul>
                </div>
        </div>
    `
    return html
}

function render(users, htmlFragment) {

    let html = '';
    users.forEach(user => {
        html += createElement(user);
    });
    htmlFragment.innerHTML = html
}

fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()   
})
.then(users => {
    render(users, users_wrapper)
})
.catch((error) => {
    console.error('Error fetching users:', error)
});

const btn = document.querySelector('#btn')
const body = document.querySelector('body')
btn.addEventListener('click', () => {
    const theme = body.className
    if (theme ==='dark') {
        body.className = 'light'
    } else {
        body.className = 'dark'
    }
})