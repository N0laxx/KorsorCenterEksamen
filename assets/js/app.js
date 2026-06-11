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

// For at skabe modalerne til værdihuset, laves der først et objekt som pakkes ind i variablen modalData, derinde i ligger der for hver værdi endnu et objekt med arrayet pages. Variablen fungerer som vores database som vi senere skal loope igennem :).
const modalData = {
    mission: {
        title: "Mission",
        pages: [
            `<p>
            VI SKABER GODE RAMMER FOR PATIENTER OG ARBEJDET MED SUNDHED OG SYGDOM
            </p>
            <p>
                Vi har særlig opmærksomhed på de sårbare patienter i særlig sårbare situationer.
            </p>`
        ]
    },
    faellesskab: {
        title: "Fællesskab",
        pages: [
            `<p>
                Vi er enige om, at vi i fællesskab vil samarbejde internt og eksternt til patientens/fagets bedste, fordi vi vil yde et højt informationsniveau, overholde aftaler med patienter og samarbejdspartnere. Vi vil respektere hinandens holdninger og udnytte hinandens faglige kunnen i form af tovholder og teamarbejde. Vi vil kommunikere klart såvel skriftligt som mundtligt for at undgå tab af vigtig information og overvejelser. Alle er lige ansvarlige for at have øje for problemer og løsningsforslag på arbejdspladsen, enhver tager ledelsen, hvor man er kompetent.
            </p>`,
            `<ul>
                <li>Styrke ved forskellighed.</li>
                <li>Styrke ved fællesskab.</li>
                <li>Vi er rummelige.</li>
                <li>Vi prioriterer teamarbejde.</li>
                <li>Vi anerkender fælles indsats.</li>
                <li>Den der ser problemet er med til at sætte det på dagsordenen.</li>
                <li>Vi er afhængige af hinanden.</li>
                <li>Fælles mål.</li>
                <li>Sund økonomi og stabil arbejdsplads.</li>
            </ul>`
        ]
    },
    trivsel: {
        title: "Trivsel",
        pages: [
            `<ul>
                <li>Ligeværd - men ikke ens.</li>
                <li>Empati.</li>
                <li>Respekt.</li>
                <li>God tone.</li>
                <li>Humor - men aldrig ironi/sarkasme.</li>
                <li>Høj grad af informationsniveau.</li>
                <li>Hjælpsomhed.</li>
                <li>Fælles mål.</li>
                <li>Arbejdet skal give mening.</li>
            </ul>`,
            `<ul>
                <li>Tillid.</li>
                <li>Forståelse - gensidigt.</li>
                <li>“Aben” sendes ikke videre.</li>
                <li>Åbenhed.</li>
                <li>Vi passer på hinanden og støtter.</li>
                <li>Vi kommunikerer efter ”girafprincip”.</li>
                <li>Konflikter og dårlig dage håndteres.</li>
            </ul>`,
            `<ul>
                <li>Balance mellem krav og ressourcer.</li>
                <li>Vi tør give noget af os selv.</li>
                <li>Vi sparrer med hinanden.</li>
                <li>Bagtaleri og sladder vil blive taklet med stor alvor, som symptom på generel mistrivsel i fællesskabet.</li>
                <li>Alle kender deres arbejdsopgaver og funktion i praksis.</li>
            </ul>`
        ]
    },
    laeringskultur: {
        title: "Læringskultur",
        pages: [
            `<h4>
            Hvad skaber en god læringskultur?
            </h4>
            <ul>
                <li>Vi er nysgerrige og lydhøre.</li>
                <li>Vi tør forandring og udvikling.</li>
                <li>Vi ser hinandens ressourcer og tør give noget af os selv.</li>
                <li>Vi tilstræber evidensbaseret høj faglighed.</li>
            </ul>`,
            `<h4>
            Hvad gør vi
            </h4>
            <ul>
                <li>Undervisning internt.</li>
                <li>Mulighed for kurser og herefter fremlægning for resten af kollegerne.</li>
                <li>Sygeplejemøder/personalemøder.</li>
                <li>Sparring/konferering med kolleger.</li>
                <li>Fortæller kolleger hvis vi undrer os.</li>
                <li>Vi giver og får positiv kritik/feedback.</li>
                <li>Vi holder os ajour med sidste nye faglige retningslinjer.</li>
                <li>Vi lærer af hinanden og vores patienter.</li>
                <li>Vi er trygge ved hinanden.</li>
            </ul>`
        ]
    },
    kvalitet: {
        title: "Kvalitet i patientarbejdet",
        pages: [
            `<p>Struktur (men struktur må ikke gå forud for det meningsfulde).</p>
            <ul>
                <li>Overblik over data.</li>
                <li>Passende tid til opgaver.</li>
                <li>Vi tør at ”se os selv i spejlet”.</li>
                <li>Vi bruger kvalitetscirklen i arbejdet.</li>
                <li>Måling af kvalitet og effekt af indsats via patientevalueringer, ordiprax, Dak-e mm.</li>
            </ul>`,
            `<ul>
                <li>Vi sikrer faglig opdatering løbende.</li>
                <li>Rettidig omhu.</li>
                <li>Ansvarlighed.</li>
                <li>Intuition er en kvalitet – selvom den ikke er målbar.</li>
                <li>Vi er ambitiøse.</li>
                <li>Forandringsarbejdet er en arbejdsmetode.</li>
                <li>Udnytte alles kompetencer.</li>
            </ul>`
        ]
    },
    samfund: {
        title: "Samfundsmæssigt engagement",
        pages: [
            `<ul>
                <li>Vi arbejder for lighed i sundhed.</li>
                <li>Vi har mod til at tage os af de socialt mest klemte – også misbrugere og kriminelle.</li>
                <li>Medicinalindustrien skal i mindst mulig omfang påvirke vores beslutninger.</li>
                <li>Vi er ansvarlige i forhold til sundhedsudgifter – herunder medicinudgifter.</li>
                <li>Respekt for samarbejdspartnere og for vejledninger/anbefalinger fra relevante myndigheder.</li>
            </ul>`
        ]
    },
    tillid: {
        title: "Tillid og troværdighed",
        pages: [
            `<p>
            Vi finder det vigtigt at alle mennesker er ligeværdige og mødes fordomsfrit med åbenhed og gensidig ærlighed.
            Vi finder det essentielt at være i stand til at erkende og beklage utilsigtede hændelser både internt og eksternt.
            Tavshedspligt og etik vægter vi højt for at gøre os fortjent til tillid.</p>`,
            `<ul>
                <li>Høj grad af integritet i arbejdsgruppen.</li>
                <li>Det er det gode arbejde, der skaber tillid/troværdighed.</li>
                <li>Patienten i centrum.</li>
                <li>Oprigtighed/ærlighed.</li>
                <li>“Holde i hånd”.</li>
                <li>“Kom bare du” – den rette timing kan betyde overbookning, det er ok.</li>
                <li>Respekt for patientens tid.</li>
            </ul>`,
            `<ul>
                <li>En chance til!</li>
                <li>Rum til gentagelser.</li>
                <li>Fordomsfri.</li>
                <li>Høflighed.</li>
                <li>Ydmyge i forhold til den tillid, der vises os.</li>
                <li>Plads til at sige stop!</li>
                <li>Plads til at være i tvivl.</li>
                <li>Kenskab til patienten over tid er vigtig.</li>
            </ul>`,
            `<ul>
                <li>Tillidsbrud håndteres med stor alvor.</li>
                <li>Vi erkender og undskylder tillidsbrud.</li>
                <li>Tryghed.</li>
                <li>Sikkerhed.</li>
                <li>Alle skal føle sig velkomne.</li>
                <li>Overholde aftaler.</li>
                <li>Etisk ansvarlighed.</li>
                <li>Omsorg. </li>
            </ul>`
        ]
    }
 
};

// Her henter vi alle elementerne vi skal bruge på deres ID og gemmer dem i variabler.
const houseModal = document.getElementById("houseModal");
const houseModalTitle = document.getElementById("houseModalTitle");
const houseModalText = document.getElementById("houseModalText");
const houseModalClose = document.getElementById("houseModalClose");
const houseModalPrev = document.getElementById("houseModalPrev");
const houseModalNext = document.getElementById("houseModalNext");
const navEl = document.getElementById("houseModalNav");

// Med disse to variabler kan vi tjekke "hvor brugeren er", altså hvorhenne i værdihuset brugeren befinder sig. currentPages vil altid starte som som og der bliver senere brugt (const entry) til at skyde indhold derind i. I mens vil currentPage fortælle hvorhenne i arrayet page vi befinder os, den starter som 0 da 0 i et array vil være første side.
let currentPages = [];
let currentPage  = 0;

// Her laver vi så en funktion som vi har kaldt "renderPage".
function renderPage() {
    // I renderPage ligger en variablen "totalPages" som skal tjekke hvor mange sider der er i den værdi vi klikker ind på ved brug af currentPages.length, så hvis arrayet har 3 sider så skriver den 3.
    const totalPages = currentPages.length;
    // Det som vi gerne vil nu, er at vi gerne vil have at javascripten læser vores indhold og her siger vi så til den at vores indhold er currentPages og så den side vi befinder os på i currentPage.
    houseModalText.innerHTML = currentPages[currentPage];
    // Afslutningsvist vil vi i renderPage funktionen nu tilføje navigationen på vores modaler med en if else. så først spørger vi om variablen totalPages er større end en og hvis ja så skal vores variabel vise pilene med style.display = "flex". 
    if (totalPages > 1) {
        navEl.style.display = "flex";
        // I de næste to linjer her bestemmer vi om vores navigation i modalet skal vises. Ved at spørge for den første er currentPage præcis det samme som 0 altså at det er true skal den være hidden ellers skal den vises. For den anden skal vi spørge om currentPage er lige med totalPages - 1 da vores currentPage læser arrayet 0-1-2 mens vores totalPages vil læse det som 1-2-3 så hvis tallene her igen passer sammen altså hvis det er true skal den være hidden ellers skal den vises.
        houseModalPrev.style.visibility = currentPage === 0 ? "hidden" : "visible";
        houseModalNext.style.visibility = currentPage === totalPages - 1 ? "hidden" : "visible";
    } else {
        // Ellers skal der ikke vises noget.
        navEl.style.display = "none";
    }
}

// Her beder vi så javascript om at finde alle vores data-modal fra HTML, så alle knapperne med denne attribute på og så siger den skal gå dem igennem og derefter siger vi at den for hver knap skal lytte efter et klik. og når der klikkes skal den kører koden nedenfor.
document.querySelectorAll("[data-modal]").forEach(button => {
    button.addEventListener("click", () => {
        // Her beder vi den så finde værdien af data-model ved at gemme den i variablen htmlKey. så når vi skriver button.dataset.modal så vil den kigge på hvilken knap vi har kigget på så hvis vi klikker mission så er htmlKey = mission.
        const htmlKey = button.dataset.modal;
        // Her skal den så gå op og tjekke vores modalData altså vores store objekt og finde den htmlKey med samme navn i title.
        const entry = modalData[htmlKey];
        // Her siger vi så at vores currentPages er = entry.pages så altså den vi klikkede på i vores værdihus (objektet) og så dens pages.
        currentPages = entry.pages;
        // Lige bagefter nulstiller vi så currentPage og det gøres hver gang der åbnes en ny modal, da den ellers vil tro at hvis vi nu pbnede en af modalerne med 3 sider at den så i en næste modal med måske kun en side, stadig stod på 3 side.
        currentPage  = 0;
        // Så sætter vi titlen ind for det den entry vi har pben
        houseModalTitle.textContent = entry.title;
        // Så kalder vi funktionen
        renderPage();
        // Gør modalen synlig når vi kører vores javascript
        houseModal.classList.add("visible");
        // Og gør sådan så at man ikke kan scrolle på siden.
        document.body.style.overflow = "hidden";
    });
});

// Så er der kode for frem og tilbage pilene her skal den lytte efter et klik så når der klikkes og den er større en nul altså på side 2 eller 3 skal den gå en side tilbage.
houseModalPrev.addEventListener("click", () => {
    if (currentPage > 0) {
        currentPage--;
        renderPage();
    }
});
// Og for frem pilen er spørgsmålet om vi er på noget mindre end sidste side skal den gå en side frem.
houseModalNext.addEventListener("click", () => {
    if (currentPage < currentPages.length - 1) {
        currentPage++;
        renderPage();
    }
});

// Her laver vi en funktion som hedder hideModal, her skal vi fjerne classen visible som vi tilføjede tidligere og igen gøre det muligt at scrolle.
function hideModal() {
    houseModal.classList.remove("visible");
    document.body.style.overflow = "";
}

// Og når så der klikkes på elementet som er gemt i variablen houseModalClose skal den køre hideModal.
houseModalClose.addEventListener("click", hideModal);

// NY: indlæser spatialNavigation.js så brugeren kan navigere med piletaster og WASD.
// NY: logikken ligger i spatialNavigation.js – ingen CSS eller klasser er ændret her.
const spatialNavigationScript = document.createElement("script");
spatialNavigationScript.src = "assets/js/spatialNavigation.js";
document.head.appendChild(spatialNavigationScript);