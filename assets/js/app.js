// Til navigationsbaren, først fanger vi HTML-elementet burgerButton og gemmer det i variablen burgerButton og samme for navLinkContainer, og beder den om at når der bliver klikket på burgerButton skal den toggle classen activeMenu
const burgerButton = document.querySelector(".burgerButton");
const navMenu = document.querySelector(".navLinkContainer");

burgerButton.addEventListener("click", () => {
    navMenu.classList.toggle("activeMenu");
}
);