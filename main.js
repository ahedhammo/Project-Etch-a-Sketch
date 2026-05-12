function createGrids(){
let i = 0
 const gridContainer = document.querySelector("#container")
while(i < 256){
   
    const gridDivs = document.createElement("div")
    gridContainer.appendChild(gridDivs)
    i++;
    gridDivs.classList.add("grid-item")
    gridDivs.addEventListener('mouseover', (event) => {
        event.target.classList.add("grid-hover")
    })
}

}
function gridSizeBtn(){
const gridSizeBtn = document.querySelector('#btn')
gridSizeBtn.addEventListener('click', () =>{
    let GridSizePrompt = prompt('what')
    return (+GridSizePrompt)
})
}
createGrids()



