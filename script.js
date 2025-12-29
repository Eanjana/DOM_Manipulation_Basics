//accessing heading h1 using Id selector
let headText = document.getElementById("headText");
headText.style.color = "navy";
headText.style.textAlign = "center";

// attribute manipulation on headText
headText.setAttribute("title", "DOM Manipulation using JS");


// creating boxes using querySelector
let boxes = document.querySelector("div");

function createBox(){
let box3 = document.createElement("div");
box3.innerHTML = "<strong>Box created using Create a Box button</strong>";
box3.style.backgroundColor ="yellow";
box3.style.width = "300px";
box3.style.height = "200px";
box3.style.marginTop = "10px";

boxes.append(box3);
}

//styling button using using TagName Selector

let button = document.getElementsByTagName("button")[0];

//giving attribute title
button.setAttribute("title","click here to create a new box")

function changeStyle(){
button.style.backgroundColor = "Green";
}

//accessing default box using ClassName Selector

let box1 = document.getElementsByClassName("box")[0];

box1.style.backgroundColor = "lightBlue";
box1.style.border = "2px solid green";


let button2 = document.getElementsByTagName("button")[1];
//giving attribute title
button2.setAttribute("title", "click here to remove the box");

//accessing box2 and creating element and adding content
let box2 = document.getElementsByClassName("box2")[0];

let paraText = document.createElement("p");
paraText.textContent = "Box 2";
paraText.style.fontWeight = "bold";

box2.appendChild(paraText);
paraText.after(button2); // to change position


//removing box
function removeBox(){
    box2.remove();
}



