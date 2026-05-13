// ============================================================
// State
// ============================================================
let isDrawing = false
let isErasing = false
let rainbowMode = false
let gapOn = false
let currentGridSize = 16
let currentColor = "#9e2525"


// ============================================================
// Utilities
// ============================================================
function randomColor() {
    const x = Math.floor(Math.random() * 256)
    const y = Math.floor(Math.random() * 256)
    const z = Math.floor(Math.random() * 256)
    return "rgb(" + x + "," + y + "," + z + ")"
}


// ============================================================
// Grid
// ============================================================
function createGrids(gridSize) {
    currentGridSize = gridSize

    const gridContainer = document.querySelector(".container")
    const gap = 500 / gridSize / 10

    gridContainer.style.gap = gapOn ? gap + "px" : "0"
    gridContainer.textContent = ""

    for (let i = 0; i < gridSize * gridSize; i++) {
        const gridDiv = document.createElement("div")
        gridDiv.classList.add("grid-item")

        if (gapOn) {
            gridDiv.style.width = (500 - (gridSize - 1) * gap) / gridSize + "px"
            gridDiv.style.height = (500 - (gridSize - 1) * gap) / gridSize + "px"
        } else {
            gridDiv.style.width = 500 / gridSize + "px"
            gridDiv.style.height = 500 / gridSize + "px"
        }

        gridDiv.addEventListener('mouseover', (event) => {
            if (!isDrawing) return

            if (isErasing) {
                event.target.style.backgroundColor = ""
            } else if (rainbowMode) {
                event.target.style.backgroundColor = randomColor()
            } else {
                event.target.style.backgroundColor = currentColor
            }
        })

        gridContainer.appendChild(gridDiv)
    }
}


// ============================================================
// Controls
// ============================================================
function initColorPicker() {
    document.querySelector("#color-picker").addEventListener('change', (event) => {
        currentColor = event.target.value
    })
}

function initDrawingBtn() {
    const btn = document.querySelector("#drawing-btn")
    btn.addEventListener('click', (event) => {
        isErasing = !isErasing
        btn.textContent = isErasing ? "Eraser" : "Brush"
        event.target.classList.toggle("active", isErasing)
    })
}

function initClearBtn() {
    document.querySelector("#clear-btn").addEventListener('click', () => {
        createGrids(currentGridSize)
    })
}

function initRainbowBtn() {
    document.querySelector("#rainbow-btn").addEventListener('click', (event) => {
        rainbowMode = !rainbowMode
        event.target.classList.toggle("active", rainbowMode)
    })
}

function initGapBtn() {
    document.querySelector("#gap-btn").addEventListener('click', (event) => {
        gapOn = !gapOn
        event.target.classList.toggle("active", gapOn)
        createGrids(currentGridSize)
    })
}

function initSlider() {
    const output = document.querySelector('#slider-p')
    document.querySelector('#slider').addEventListener('input', (event) => {
        currentGridSize = +event.target.value
        output.textContent = currentGridSize + ' x ' + currentGridSize
        createGrids(currentGridSize)
    })
}


// ============================================================
// Mouse state
// ============================================================
document.addEventListener("mousedown", () => { isDrawing = true })
document.addEventListener("mouseup", () => { isDrawing = false })


// ============================================================
// Init
// ============================================================
initColorPicker()
initDrawingBtn()
initClearBtn()
initRainbowBtn()
initGapBtn()
initSlider()
createGrids(currentGridSize)