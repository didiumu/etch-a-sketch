console.log("JavaScript is working");

const container = document.querySelector("#container");
const resizeButton = document.querySelector("#resize-grid");

function createGrid(size) {
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = `${960 / size}px`;
        square.style.height = `${960 / size}px`;

        let red = Math.floor(Math.random() * 256);
        let green = Math.floor(Math.random() * 256);
        let blue = Math.floor(Math.random() * 256);

        let darkness = 0;

        square.addEventListener("mouseenter", () => {
            if (darkness < 10) {
                darkness++;
            }

            const factor = 1 - darkness * 0.1;

            square.style.backgroundColor =
                `rgb(${Math.floor(red * factor)}, ${Math.floor(green * factor)}, ${Math.floor(blue * factor)})`;
        });

        container.appendChild(square);
    }
}

createGrid(16);

resizeButton.addEventListener("click", () => {
    const input = prompt("How many squares per side?");

    if (input === null) {
        return;
    }

    const size = Number(input);

    if (!Number.isInteger(size) || size < 1 || size > 100) {
        alert("Please enter a number between 1 and 100.");
        return;
    }

    container.innerHTML = "";

    createGrid(size);
});
