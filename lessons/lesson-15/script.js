const div = document.querySelector('.render_cat');
const buttonS = document.querySelector('.get_cat');
const divTen = document.querySelector('.render_10_cats');
const buttonTen = document.querySelector('.get_10_cats');

const getCat = () => {
    fetch('https://api.thecatapi.com/v1/images/search')
    .then(response => response.json())
    .then(data => {
        console.log(data);
        render(data);
    });
};

const getTenCats = () => {
    fetch('https://api.thecatapi.com/v1/images/search?limit=10')
    .then(response => response.json())
    .then(data => {
        console.log(data);
        renderCats(data);
    });
};

const render = (cats) => {
    div.innerHTML = '';
    cats.forEach((el) => {
        const img = document.createElement('img');
        img.src = el.url;
        img.style.width = '100%';
        img.style.height = '200px';
        img.style.marginTop = '20px';
        div.append(img);
    });
};

const renderCats = (cats) => {
    divTen.innerHTML = '';
    cats.forEach((el) => {
        const img = document.createElement('img');
        img.src = el.url;
        img.style.width = '20%';
        img.style.height = '200px';
        img.style.marginTop = '20px';
        divTen.append(img);
    });
};

// Навешиваем обработчики событий
buttonS.addEventListener('click', getCat);
buttonTen.addEventListener('click', getTenCats);
