// Til sprogknapperne fanger vi først alle HTML-elementer med .langButton og gemmer det i variablen langButtons. Så siger vi for hver knap skal den lytte efter et klik og så beder vi den nulstille for alle med classen activeButton og så tage den knap vi klikkede på.
const langButtons = document.querySelectorAll(".langButton");

langButtons.forEach(button => {
    button.addEventListener("click", () => {

        langButtons.forEach(btn => {
            btn.classList.remove("activeButton");
        });

        button.classList.add("activeButton");

    });
});

// Til navigationsbaren, først fanger vi HTML-elementet burgerButton og gemmer det i variablen burgerButton og samme for navLinkContainer, og beder den om at når der bliver klikket på burgerButton skal den toggle classen activeMenu
const burgerButton = document.querySelector(".burgerButton");
const navMenu = document.querySelector(".navLinkContainer");

burgerButton.addEventListener("click", () => {
    navMenu.classList.toggle("activeMenu");
}
);

//  Til Personale 
