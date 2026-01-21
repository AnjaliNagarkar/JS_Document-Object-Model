// // let Element = document.querySelector("h2");
// // console.dir(Element.innerText);
// // Element.innerText = Element.innerText + " learning from Apna College";

// let divs = document.querySelectorAll(".box");
// let idx = 1;
// for (div of divs){
//     div.innerText = ("new unique value " + idx);
//     idx++;
// }

// // divs[0].innerText = "new value 1";

// // divs[1].innerText = "new value 2";

// // divs[2].innerText = "new value 3";

// let div = document.querySelector("div");
// console.log(div);

// let val = div.getAttribute("class");
// console.log(val)

// let newdiv = document.querySelector("div");
// console.log(newdiv);

// let val = newdiv.getAttribute("id");
// console.log(val);


let div = document.querySelector("div");
console.log(div);



div.style.fontSize = "30px";
div.style.marginTop="40px";
let h1 = document.querySelector("h1");
console.log(h1);
h1.style.marginTop ="98px"



// let button = document.createElement("button");
// button.innerText = "click me";
// console.log(button);

// div1.append(button);
// div1.style.marginLeft = "120px" ;
// div1.style.backgroundColor = "light purple";

let h2n = document.createElement("h2");
h2n.innerText = ("Hello javaScript");
document.querySelector("body").prepend(h2n);

let H1= document.querySelector("h1");
h1.remove();



let button = document.createElement("button");
button.innerText = ("Click Me !");
console.log(button);

button.style.backgroundColor = "yellow";
button.style.color = "purple"

document.querySelector("body").prepend(button);

let para = document.querySelector(".list");
console.log(para);
para.getAttribute("class");
para.classList.add("newlist");