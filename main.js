function gridSizeBtn(){
const gridSizeBtn = document.querySelector('#btn')
gridSizeBtn.addEventListener('click', (event) =>{
    let GridSizePrompt = prompt('what')
    createGrids(+GridSizePrompt)
})
}

let GridSize = gridSizeBtn()

function createGrids(gridSize){
 const gridContainer = document.querySelector(".container")
 const gap =  500 / gridSize / 10
 gridContainer.style.gap = gap + "px"
gridContainer.textContent=""
let isDrawing = false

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
        { event.target.classList.add("grid-hover")}
       else{return}
       
    })
}

}

createGrids(16)



