const circle = document.getElementsByClassName("circle")[0]
const section = document.getElementsByClassName("section1")[0]
const menu = document.getElementById("menu")
const close = document.getElementById("close")

function menuState(mode) {
    if (mode == "open") {
        circle.style.transform = "rotate(-90deg)"
        section.style.transform = "rotate(-15deg)"
        section.classList.add("visible")
    }
    if (mode == "close") {
        circle.style.transform = "rotate(-0deg)"
        section.style.transform = "rotate(-0deg)"
        section.classList.remove("visible")
    }
}