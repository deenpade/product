const root = document.getElementById("root");
const h1 = document.createElement("h1")
h1.textContent = 'Лучшие фильмы';
h1.className = 'title';
root.appendChild(h1);


const wrapper = document.createElement("div");
wrapper.className = 'wrapper';
root.appendChild(wrapper);

const movies = [
    {
        title: 'Жизнь человека. Последнее интервью',
        img: 'https://static.hdrezka.ac/i/2023/7/11/o3e842f44a207hw45l43i.jpg',
        description: '2020, Россия, Документальны',
    },

    {
        title: 'Побег из Шоушенка',
        img: 'https://static.hdrezka.ac/i/2021/3/6/o41759bd352dazn54q16d.jpeg',
        description: '1994, США, криминал',
    },

    {
        title: 'Зеленая миля',
        img: 'https://static.hdrezka.ac/i/2022/6/26/w9648805312b9ri89j82f.jpg',
        description: '1999, США, детективы',
    },

    {
        title: 'Милен Фармер',
        img: 'https://static.hdrezka.ac/i/2016/5/1/ga4647f6ddfe4er23s20u.jpg',
        description: '2009, Франция, документальные',
    },

    {
        title: 'Убежище. Истории о выживании в Альпах',
        img: 'https://static.hdrezka.ac/i/2023/4/5/kccad9cc3eab3kk34s20y.jpg',
        description: '2017, Великобритания, семейные',
    },

    {
        title: 'Земля: Один потрясающий день',
        img: 'https://static.hdrezka.ac/i/2020/12/26/y44c53acf0713lw40d62r.jpg',
        description: '2017, Великобритания, Документальные',
    },

    {
        title: 'Медведи Камчатки. Начало жизни',
        img: 'https://static.hdrezka.ac/i/2025/6/3/d7a31e1563a98lg77u45d.jpg',
        description: '2018, Россия, Документальныe',
    },

    {
        title: 'Шестой концертный тур Милен Фарме',
        img: 'https://static.hdrezka.ac/i/2014/12/19/a633520dbca39ba78i50i.jpg',
        description: '2013, Франция, Музыкальные',
    },

    {
        title: 'Форрест Гамп',
        img: 'https://static.hdrezka.ac/i/2013/11/24/f8cfabd5b4fb8lh96z58u.jpg',
        description: '1994, США, Драмы',
    },

    {
        title: 'Собор Парижской Богоматери',
        img: 'https://static.hdrezka.ac/i/2022/4/16/y94cbdeafbf83ca30t66j.jpg',
        description: '1998, Франция, Театр',
    },

    {
        title: 'Евгений Гришковец: Предисловие',
        img: 'https://static.hdrezka.ac/i/2025/6/18/c00cfea4e691epu37f14n.jpg',
        description: '2020, Россия, Драмы',
    },

    {
        title: 'Выбор щенка',
        img: 'https://static.hdrezka.ac/i/2022/12/10/n35705d5a1b2cbf16k49b.jpg',
        description: '2018, США, Документальные',
    },

    {
        title: 'Крестный отец: Трилогия 1901-1980',
        img: 'https://static.hdrezka.ac/i/2021/10/9/ff30995b7978bwx72s54v.jpg',
        description: '1992, США, Драмы',
    },
];


function createHtmlFragmentOne(objFilm) {
    return `
       <div class="card_title">
    <img class="img_film" src="${objFilm.img}" alt="${objFilm.title}">
    <h3 class="title_film">${objFilm.title}</h3>
    <p class="desc_film">${objFilm.description}</p> 
  </div>
`;
};
function renderOne(arrayFilms, htmlElement) {
    let html = '';
    arrayFilms.forEach((objFilm) => {
        html += createHtmlFragmentOne(objFilm);
    });
    htmlElement.innerHTML = html;
}

renderOne(movies, wrapper);

// function createHtmlFragmentOne (objFilm){
//     let div = document.createElement('div')
//     let img = document.createElement('img')
//     let h3 = document.createElement('h3')
//     let p = document.createElement('p')

//     div.className = 'card_film'
//     img.className = 'img_film'
//     h3.className = 'title_film'
//     p.className = 'desc_film'

//     img.setAttribute('src', objFilm.img)
//     img.setAttribute('alt', objFilm.title)
//     h3.textContent = objFilm.title
//     p.textContent = objFilm.description

//     div.appendChild(img)
//     div.appendChild(h3)
//     div.appendChild(p)

//     return div;
// }