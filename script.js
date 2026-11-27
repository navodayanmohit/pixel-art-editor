const canvas = document.getElementById("pixelCanvas");
const ctx = canvas.getContext("2d");
const undoStack = [];

function saveState() {
    undoStack.push(
        ctx.getImageData(0, 0, canvas.width, canvas.height)
    );
}

function undo() {
    if (undoStack.length == 0) {
        return;
    }
    const previousState = undoStack.pop();
    ctx.putImageData(previousState, 0, 0);
}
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
    saveState();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

document.getElementById("undo").addEventListener("click", function() {
    undo();
});

canvas.addEventListener("click", function(event) {

    const rect = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - rect.left)*(canvas.width / rect.width);
    const mouseY = (event.clientY - rect.top)*(canvas.height / rect.height);

    const column = Math.floor(mouseX / pixelSize);
    const row = Math.floor(mouseY / pixelSize);
    saveState();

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