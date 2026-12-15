let heading = document.getElementsByClassName("head1")[0]
console.log(heading)

let heading2 = document.getElementById("head2")
console.log(heading2)

let heading3= document.getElementsByTagName("p")
console.log(heading3[0])

let heading4 = document.querySelector(".head1")
console.log(heading4)

// let heading5 = document.querySelector(".para")
// console.log(heading5)
// heading5.textContent = "<h5>Hii this is Bushra<h5>"

let heading5 = document.querySelector(".para")
console.log(heading5)
heading5.innerHTML = "<h1>HII this is bushra</h5>"

let image1 = document.querySelector(".image")
image1.src = "./image.png"
image1.style.width = "500px"
image1.style.height = "300px"

