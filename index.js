let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

let savedEntries = localStorage.getItem("entries") || ""
saveEl.textContent = "Previous entries: " + savedEntries

function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    savedEntries += countStr
    localStorage.setItem("entries", savedEntries)
    countEl.textContent = 0
    count = 0
}
