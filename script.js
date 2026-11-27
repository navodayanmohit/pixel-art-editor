const canvas = document.getElementById("pixelCanvas");
const ctx = canvas.getContext("2d");
let selectedColor = "black";
let selectedTool = "brush";

console.log("Pixel Art Editor Initialized");

const pixelSize = 25;
const columns = canvas.width / pixelSize;
const rows = canvas.height / pixelSize;

const colorButtons = document.querySelectorAll("[data-color]");

colorButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedColor = button.dataset.color;
        console.log("Selected color:", selectedColor);
    });
});

document.getElementById("brush").addEventListener("click", function() {
    selectedTool = "brush";
});

document.getElementById("eraser").addEventListener("click", function() {
    selectedTool = "eraser";
});

document.getElementById("clear").addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

canvas.addEventListener("click", function(event) {

    const rect = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - rect.left)*(canvas.width / rect.width);
    const mouseY = (event.clientY - rect.top)*(canvas.height / rect.height);

    const column = Math.floor(mouseX / pixelSize);
    const row = Math.floor(mouseY / pixelSize);


    if (selectedTool == "brush") {
        ctx.fillStyle = selectedColor;

        ctx.fillRect(
            column * pixelSize,
            row * pixelSize,
            pixelSize,
            pixelSize
        );

    } else if (selectedTool == "eraser") {
        ctx.clearRect(
            column * pixelSize,
            row * pixelSize,
            pixelSize,
            pixelSize
        );
}


    console.log("Column:", column, "Row:", row);
});