const header = document.querySelector("h1");
const image = document.querySelector("img");

image.setAttribute("src", "https://images.unsplash.com/photo-1683702932856-24fa2073cee7?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fG5hdHVyZSUyMGphcGFufGVufDB8fDB8fHww");

let atr
let flag = false 

header.addEventListener("click", () => {
    if (flag) {
        header.style.color = "#6fff9f";
         atr = image.getAttribute("alt", "A beautiful place");
        image.setAttribute("src", "https://images.unsplash.com/photo-1683702932856-24fa2073cee7?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fG5hdHVyZSUyMGphcGFufGVufDB8fDB8fHww");
        console.log("Header was clicked!");
        console.log(atr)
        flag = false
    }
    else {
        header.style.color = "antiqueWhite";
        console.log("Hy there is a panda");
        console.log(atr)
        image.setAttribute("alt", "A beautiful panda");
        image.setAttribute("src", "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGFuZGF8ZW58MHx8MHx8fDA%3D");
        flag = true
    }
});