let img = document.querySelector(".image")
img.style.backgroundImage = "url('./images.jpeg')"
img.style.height = "100vh"
img.style.width = "100%"
img.style.backgroundSize = "cover"
img.style.backgroundposition = "center"
img.style.display = "flex"
img.style.alignItems = "center"

let orange = document.querySelector(".orange")
let hero = document.querySelector(".hero")
let box = document.querySelector(".box")
let heading = document.querySelector("h1")
let para = document.querySelector("p")
let btn = document.querySelector("button")

document.body.style.margin = "0"
document.body.style.fontFamily = "Inter, sans-serif"
document.body.style.color = "white"

box.style.display = "inline-flex"
box.style.alignItems = "center"
box.style.gap = "12px"
box.style.padding = "3px 3px 3px 14px"
box.style.border = "1px solid white"
box.style.borderRadius = "50px"
box.style.fontSize = "15px"
box.style.width = "200px"
box.style.height = "40px"
box.textContent = "Secrets of the Jungle"

heading.style.fontSize = "58px"
heading.style.margin = "30px 0 18px"

orange.style.color = "#EA580C"

para.style.maxWidth = "400px"
para.style.margin = "0 0 43px"
para.textContent = "Travelling in the jungle can be an exciting and rewarding adventure, but it requires careful preparation an awareness of potential hazards to ensure a safe experience."

btn.style.backgroundColor = "#EA580C"
btn.style.color = "white"
btn.style.borderRadius = "40px"
btn.style.padding = "12px 20px"
btn.style.width = "200px"
btn.style.height = "40px"
btn.textContent = "Learn More"
btn.style.fontSize = "15px"

hero.style.padding = "150px"