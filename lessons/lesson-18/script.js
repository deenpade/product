const wrapper = document.querySelector(".swiper-wrapper");
const btn = document.querySelector(".btn");
const result = document.querySelector(".result");

// Инициализируем Swiper **до** загрузки слайдов, чтобы иметь доступ к объекту
var swiper = new Swiper(".mySwiper", {
    direction: "vertical",
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});

const getTenCats = () => {
    axios.get("https://api.thedogapi.com/v1/images/search?limit=2")
        .then((response) => {
            renderSlideCats(response.data);
            swiper.update(); // ОБЯЗАТЕЛЬНО обновляем swiper после добавления слайдов
            console.log(response.data);
        })
        .catch(err => {
            console.error('Ошибка загрузки:', err);
        });
}

getTenCats();

const renderSlideCats = (cats) => {
    // Очищаем старые слайды (если нужно)
    wrapper.innerHTML = "";

    cats.forEach((el) => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        const img = document.createElement("img");
        img.src = el.url;
        img.width = 700;
        img.height = 500;
        slide.append(img);
        wrapper.append(slide);
    });
}