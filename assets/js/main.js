let inputTask = document.querySelector("#tache")
let articleContainer = document.querySelector("#liste")
let errormsg = document.querySelector("#error")
let count = 0



function addTask() {
    if (inputTask.value != "") {
        let newDiv = document.createElement("div")
        let newP = document.createElement("p")
        let newSupbtn = document.createElement("button")
        let flagdashed = false

        errormsg.textContent = ""

        articleContainer.style.display = "block"
        articleContainer.appendChild(newDiv)
        newDiv.appendChild(newP)
        newDiv.appendChild(newSupbtn)
        newP.textContent = inputTask.value
        newSupbtn.textContent = "Supprimer"
        inputTask.value = ""
        count++

        newDiv.addEventListener("click", function () {
            if (!flagdashed) {
                newP.style.textDecoration = "line-through"
                newP.style.color = "green"
                flagdashed = true
            }
            else {
                newP.style.textDecoration = "none"
                newP.style.color = "black"
                flagdashed = false
            }

        })

        newSupbtn.addEventListener("click", function () {
            articleContainer.removeChild(newDiv)
            count--
            if (count == 0) {
                articleContainer.style.display = "none"
            }
        })
    }
    else {
        errormsg.textContent = "Entrez une tache"
        errormsg.style.color = "red"
    }
}


document.getElementById('tasktoadd').addEventListener('submit', function (event) {
    event.preventDefault()

    addTask()

});
