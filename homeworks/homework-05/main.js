const div = document.querySelector('.render_dog');
const button = document.querySelector('.get_dog');
const divTen = document.querySelector('.render_10_dogs');
const buttonTen = document.querySelector('.get_10_dogs');

const getDog = () => {
    fetch('https://api.thedogapi.com/v1/images/search')
    .then(respone => respone.json())
    .then(data => {
        console.log(data);
        render(data);
    });
}


const getTenDogs = () => {
    fetch('https://api.thedogapi.com/v1/images/search?limit=10')
    .then(respone => respone.json())
    .then(data => {
        console.log(data);
        renderDogs(data);
    })
};

const render = (Dogs) =>{
    div.innerHTML = "";
    Dogs.forEach((el) => {
        const img = document.createElement("img");
        img.src = el.url;
        img.style.width = "100%";
        img.style.height = "200px"
        img.style.marginTop = "20px";
        div.append(img);
    });
}

const renderDogs = (Dogs) =>{
    divTen.innerHTML = "";
    Dogs.forEach((el) => {
        const img = document.createElement("img");
        img.src = el.url;
        img.style.width = "20%";
        img.style.height = "200px"
        img.style.marginTop = "20px";
        divTen.append(img);
    });
}

button.addEventListener('click', getDog);
buttonTen.addEventListener('click', getTenDogs);