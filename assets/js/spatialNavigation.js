// NY: spatialNavigation.js – navigation mellem fokuserbare elementer med piletaster og WASD.
// NY: Denne fil er tilføjet for at give spatial navigation på tværs af siderne uden at ændre CSS eller klasser.

(function () {
    // NY: kortlægning mellem taster og retning (piletaster og WASD).
    const directionKeys = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        W: "up",
        s: "down",
        S: "down",
        a: "left",
        A: "left",
        d: "right",
        D: "right"
    };

    // NY: selector for elementer brugeren kan fokusere og navigere mellem.
    const focusableSelector =
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    // NY: tjekker om et element faktisk er synligt på skærmen.
    function isVisibleElement(element) {
        const rect = element.getBoundingClientRect();

        if (rect.width === 0 && rect.height === 0) {
            return false;
        }

        const style = window.getComputedStyle(element);

        if (style.visibility === "hidden" || style.display === "none") {
            return false;
        }

        return true;
    }

    // NY: finder alle fokuserbare elementer – begrænset til modal hvis værdihus-modalen er åben.
    function getFocusableElements() {
        const houseModal = document.getElementById("houseModal");
        const searchRoot =
            houseModal && houseModal.classList.contains("visible")
                ? houseModal
                : document;

        return Array.from(searchRoot.querySelectorAll(focusableSelector)).filter(
            isVisibleElement
        );
    }

    // NY: finder midtpunktet for et element, så vi kan sammenligne positioner.
    function getElementCenter(element) {
        const rect = element.getBoundingClientRect();

        return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        };
    }

    // NY: finder det nærmeste element i den valgte retning (spatial navigation).
    function findNextFocusable(currentElement, direction, focusableElements) {
        const currentCenter = getElementCenter(currentElement);
        let closestElement = null;
        let closestScore = Infinity;

        focusableElements.forEach((element) => {
            if (element === currentElement) {
                return;
            }

            const elementCenter = getElementCenter(element);
            const deltaX = elementCenter.x - currentCenter.x;
            const deltaY = elementCenter.y - currentCenter.y;

            // NY: spring elementer over der ligger i den forkerte retning.
            if (direction === "up" && deltaY >= 0) {
                return;
            }
            if (direction === "down" && deltaY <= 0) {
                return;
            }
            if (direction === "left" && deltaX >= 0) {
                return;
            }
            if (direction === "right" && deltaX <= 0) {
                return;
            }

            // NY: primær afstand er i bevægelsesretningen, sekundær straffer elementer der ligger skævt.
            let primaryDistance;
            let secondaryDistance;

            if (direction === "up" || direction === "down") {
                primaryDistance = Math.abs(deltaY);
                secondaryDistance = Math.abs(deltaX);
            } else {
                primaryDistance = Math.abs(deltaX);
                secondaryDistance = Math.abs(deltaY);
            }

            const score = primaryDistance + secondaryDistance * 2;

            if (score < closestScore) {
                closestScore = score;
                closestElement = element;
            }
        });

        return closestElement;
    }

    // NY: undgå at overtage piletaster når brugeren skriver i et inputfelt.
    function isTypingElement(element) {
        if (!element) {
            return false;
        }

        const tagName = element.tagName;

        return (
            tagName === "INPUT" ||
            tagName === "TEXTAREA" ||
            tagName === "SELECT" ||
            element.isContentEditable
        );
    }

    // NY: lyt efter piletaster og WASD og flyt fokus til nærmeste element i den retning.
    document.addEventListener("keydown", (event) => {
        const direction = directionKeys[event.key];

        if (!direction) {
            return;
        }

        if (isTypingElement(event.target)) {
            return;
        }

        const focusableElements = getFocusableElements();

        if (focusableElements.length === 0) {
            return;
        }

        let currentElement = document.activeElement;

        // NY: hvis intet er i fokus endnu, sæt fokus på det første fokuserbare element.
        if (!focusableElements.includes(currentElement)) {
            focusableElements[0].focus();
            event.preventDefault();
            return;
        }

        const nextElement = findNextFocusable(
            currentElement,
            direction,
            focusableElements
        );

        if (nextElement) {
            event.preventDefault();
            nextElement.focus();
        }
    });
})();
