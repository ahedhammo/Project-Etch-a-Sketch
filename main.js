let isDrawing = false
let isErasing = false
let currentGridSize = 16


function random_bg_color() {

    let x = Math.floor(Math.random() * 256);
    let y = Math.floor(Math.random() * 256);
    let z = Math.floor(Math.random() * 256);

    let bgColor = "rgb(" + x + "," + y + "," + z + ")";

    return bgColor
}

function randomColor(){
    let letters = '0123456789ABCDEF'
    let color = '#'

    for(let i = 0; i < 6; i++){
        color += letters[Math.floor(Math.random()*16)]
    }
    return color;
}

function gridSizeBtn(){
const gridSizeBtn = document.querySelector('#btn')
gridSizeBtn.addEventListener('click', () =>{
    currentGridSize = prompt('what')
    createGrids(+currentGridSize)
})
}

function eraserBtn (){
    const eraserBtn = document.querySelector("#eraser-btn")
    eraserBtn.addEventListener('click', () => {
    isErasing =true
    })
}

function drawingBtn (){
    const drawingBtn = document.querySelector("#drawing-btn")
    drawingBtn.addEventListener('click', () => {
    isErasing = false
    })
}

function clearBtn(){
    const clearBtn = document.querySelector("#clear-btn")
    clearBtn.addEventListener('click', () => {
        createGrids(currentGridSize)
    })
}

function createGrids(gridSize){
 const gridContainer = document.querySelector(".container")
 const gap =  500 / gridSize / 10
 gridContainer.style.gap = gap + "px"
gridContainer.textContent=""


document.addEventListener("mousedown", () => {
isDrawing = true
})

document.addEventListener("mouseup", () => {
isDrawing = false
})
let i = 0
while(i < gridSize*gridSize){
   
    const gridDivs = document.createElement("div")
    gridContainer.appendChild(gridDivs)
    i++;
    gridDivs.style.width = (500-(gridSize-1)*gap) / gridSize + "px"
    gridDivs.style.height = (500-(gridSize-1)*gap) / gridSize + "px"
    gridDivs.classList.add("grid-item")
    gridDivs.addEventListener('mouseover', (event) => {
        if(isDrawing === true)
        {if(isErasing === true){
              event.target.classList.remove("grid-hover")
        } else{
            event.target.style.backgroundColor = random_bg_color()}
        } 
       else{return}
       
    })
}

}

drawingBtn()
eraserBtn()
gridSizeBtn()
createGrids(currentGridSize)
clearBtn()



