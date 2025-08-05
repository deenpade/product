const animeCards = document.querySelector('.anime_cards');
const swiperWrapper = document.querySelector('.swiper-wrapper');
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');
const themeToggle = document.getElementById('themeToggle');

const BASE_URL = 'https://anilibria.top/api/v1/anime/releases/latest?limit=14';

let allAnimes = [];

let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

document.body.className = localStorage.getItem('theme') || 'light';

themeToggle?.addEventListener('click', () => {
    const current = document.body.className;
    const newTheme = current === 'light' ? 'dark' : 'light';
    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
    console.log(`Тема переключена на: ${newTheme}`);
});

const showCards = (array) => {
    if (!animeCards) {  
        console.log("Не найден элемент с классом 'anime_cards'");
        return;
    }

    animeCards.innerHTML = '';

    array.forEach(anime => {
        const card = document.createElement('div');
        card.className = 'card_anime';
        const isFav = favorites.includes(anime.id);
        card.innerHTML = `
            <img src="https://anilibria.top${anime.poster.src}" alt="${anime.name.main}" style="width:100%; border-radius:8px;">
            <h3 style="text-align:center;">${anime.name.main}</h3>
            <button class="fav_btn">${isFav ? '★' : '☆ В избранное'}</button>
        `;

        const favButton = card.querySelector('.fav_btn');
        favButton.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(anime.id, e.target);
        });

        card.addEventListener('click', () => {
            window.location.href = `../html/about_page.html?id=${anime.id}`;
        });

        animeCards.appendChild(card);
    });
};


const toggleFavorite = (id, button) => {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        button.textContent = '☆ В избранное';
    } else {
        favorites.push(id);
        button.textContent = '★ В избранном';
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
};

const showSwiper = (array) => {
    if (!swiperWrapper) {
        console.error("Не найден элемент с классом 'swiper-wrapper'");
        return;
    }

    swiperWrapper.innerHTML = '';

    array.slice(0, 5).forEach(anime => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = `
            <img src="https://anilibria.top${anime.poster.src}" alt="${anime.name.main}" style="width:100%; border-radius:12px;">
            <h4 style="text-align:center">${anime.name.main}</h4>
        `;
        swiperWrapper.appendChild(slide);
    });

new Swiper('.swiper-container', {
        loop: true,
        pagination: {
            el: '.swiper-pagination',
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
    });
};

const fetchData = async (url) => {
    try {    
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Ошибка при запуске', error);
        return null;
    }
};

const applyFilters = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;

    const filtered = allAnimes.filter(anime => {
        const matchName = anime.name.main.toLowerCase().includes(searchTerm);
        const matchGenre = selectedGenre === '' || (anime.genres && anime.genres.some(g => g.name === selectedGenre));
        return matchName && matchGenre;
    });
    showCards(filtered);
};

searchInput?.addEventListener('input', applyFilters);

genreFilter?.addEventListener('change', applyFilters);

document.addEventListener('DOMContentLoaded', async () => {
    const data = await fetchData(BASE_URL);
    if (data) {
        allAnimes = data;
        showCards(allAnimes);
        showSwiper(allAnimes);
    }
});