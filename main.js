let isDrawing = false
let isErasing = false
let currentGridSize = 16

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
            event.target.classList.add("grid-hover")}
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



