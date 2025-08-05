const div = document.querySelector('.render_dog');
const buttonS = document.querySelector('.get_dog');

const getDogs = () => {
    fetch('https://dog.ceo/api/breeds/image/random')
    .then(response => response.json())
    .then(data => {
        console.log(data);
        render(data);
    });
};

const render = (dogs) => {
    div.innerHTML = '';
    dogs.forEach((el) => {
        const img = document.createElement('img');
        img.src = el.url;
        img.style.width = '100%';
        img.style.height = '200px';
        img.style.marginTop = '20px';
        div.append(img);
    });
};

buttonS.addEventListener('click', getDogs);