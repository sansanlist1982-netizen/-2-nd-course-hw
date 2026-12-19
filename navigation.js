// Навигация по странице.
// На мобильной версии блок «Об играх» скрыт, поэтому кнопка «Поехали!»
// прокручивает страницу к блоку «Мини-игры».

(function () {
    const mobileMediaQuery = window.matchMedia("(max-width: 767px)");
    const heroLink = document.querySelector(".hero-page__link");

    if (!heroLink) {
        return;
    }

    heroLink.addEventListener("click", function (event) {
        if (!mobileMediaQuery.matches) {
            return;
        }

        const miniGamesSection = document.querySelector(".mini-games");

        if (!miniGamesSection) {
            return;
        }

        event.preventDefault();
        miniGamesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
})();
