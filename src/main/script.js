const container = document.getElementById("container"); 
const addBtn = document.getElementById("addElements"); 
const removeBtn = document.getElementById("removeElements"); 
const optimizeBtn = document.getElementById("optimize"); 
const deoptimizeBtn = document.getElementById("deoptimize"); 
 
function addElements() { 
    for (let i = 0; i < 10; i++) { 
        const box = document.createElement("div"); 
        box.classList.add("box"); 
        container.appendChild(box); 
    } 
} 
 
function removeElements() { 
    for (let i = 0; i < 10; i++) { 
        if (container.lastChild) { 
            container.removeChild(container.lastChild); 
        } 
    } 
} 
 
function optimize() { 
    container.classList.add("optimized"); 
} 
 
function deoptimize() { 
    container.classList.remove("optimized"); 
}
addBtn.addEventListener("click", addElements); 
removeBtn.addEventListener("click", removeElements); 
optimizeBtn.addEventListener("click", optimize); 
deoptimizeBtn.addEventListener("click", deoptimize);