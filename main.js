function gridSizeBtn(){
const gridSizeBtn = document.querySelector('#btn')
gridSizeBtn.addEventListener('click', (event) =>{
    let GridSizePrompt = prompt('what')
    createGrids(+GridSizePrompt)
})
}

let GridSize = gridSizeBtn()

function createGrids(gridSize){
 const gridContainer = document.querySelector("#container")
gridContainer.innerHTML=""
let i = 0
while(i < gridSize*gridSize){
   
    const gridDivs = document.createElement("div")
    gridContainer.appendChild(gridDivs)
    i++;
    gridDivs.classList.add("grid-item")
    gridDivs.addEventListener('mouseover', (event) => {
        event.target.classList.add("grid-hover")
    })
}

}

console.log(GridSize)

createGrids()



