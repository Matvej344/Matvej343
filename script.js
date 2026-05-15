// ============================
// Проверка загрузки сайта
// ============================

console.log("Bird Attack загружен!");


// ============================
// ПЛАВНАЯ ПРОКРУТКА
// ============================

const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const id = this.getAttribute("href");

        const section = document.querySelector(id);

        section.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ============================
// АНИМАЦИЯ ПОЯВЛЕНИЯ
// ============================

const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const position = section.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){

            section.classList.add("show");

        }

    });

});