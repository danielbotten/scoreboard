let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")


let homeScore = 0   // startverdi for hjemmelaget
let guestScore = 0  // startverdi for bortelaget

function homepoint1() {
    homeScore += 1
    homeEl.textContent = homeScore
}

function homepoint2() {
    homeScore += 2
    homeEl.textContent = homeScore
}

function homepoint3() {
    homeScore += 3
    homeEl.textContent = homeScore
}

function guestpoint1() {
    guestScore += 1
    guestEl.textContent = guestScore
}

function guestpoint2() {
    guestScore += 2
    guestEl.textContent = guestScore
}

function guestpoint3() {
    guestScore += 3
    guestEl.textContent = guestScore
}

function finish (){
    guestScore = 0
    homeScore = 0
    guestEl.textContent = guestScore
    homeEl.textContent = homeScore
}