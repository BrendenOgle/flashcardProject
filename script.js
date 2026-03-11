let html = ""
let tip = document.getElementById("tip")
let terms = []

function saveTerm(){
    let term = document.getElementById("inputTerm").value
    let definition = document.getElementById("definitionInput").value

    if(term === "" || definition === ""){
        tip.innerHTML = `Tip: please enter both a term AND a definition!`
        return
    }

    let object = {
        term: term,
        definition: definition
    }
    terms.push(object)

    term.value = ""
    definition.value = ""
    tip.innerHTML = `Tip: your new term has been saved`
    document.getElementById("inputTerm").value = ""
    document.getElementById("definitionInput").value = ""
}

function generateFlashcards(){
    let flashcards = document.getElementById("flashcards")
    html = ""
    flashcards.innerHTML = html

    if(terms.length === 0){
        tip.innerHTML = `Tip: make sure to add at least 1 term`
        flashcards.innerHTML = ""
        return
    }

    for(let i = 0; i < terms.length; i++){
        html += `
            <div class="flashcard" onclick=flipCard(${i})>
                <div class="flashcard-inner" id=${i}>
                    <div class="front">${terms[i].term}</div>
                    <div class="back">${terms[i].definition}</div>
                </div>
            </div>
        `
    }

    flashcards.innerHTML = html
    tip.innerHTML = `Tip: click on a flashcard to make it flip`
    document.getElementById("inputTerm").value = ""
    document.getElementById("definitionInput").value = ""
}

function flipCard(index){
    let card = document.getElementById(index)

    if(card.style.transform == "rotateY(180deg)"){
        card.style.transform = "rotateY(0deg)"
    } else{
        card.style.transform = "rotateY(180deg)"
    }
}

function clearCards(){
    terms = []
    generateFlashcards()
    tip.innerHTML = `Tip: Cards Cleared`
}