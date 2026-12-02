//let abcd = document.getElementById("abcd");
//console.log(abcd);

//let efjk = document.getElementsByClassName("efjk");
//console.log(efjk);

//let h1 = document.querySelector("h1");
//console.dir(h1);
//h1.textContent = " Hello Harsh Kaise ho";
//h1.innerHTML = " Hello Harsh badhiya hai";
//h1.innerHTML = "<i>Hello Jagat How are you</i>";
//console.dir(h1);
 // Consider the first h1 tag in the document


 // Attribute Manipulation
//let a = document.querySelector("a");
//console.dir(a);
//a.href = "https://www.google.com";
//a.getAttribute("href" , "https://www.google.com");
//a.setAttribute("href" , "https://www.google.com");

//Dynamic DOM Manipulation
// Create Element
//let h1 = document.createElement("h1");
//h1.textContent = "Hello";
//document.body.append(h1);
//document.body.prepend(h1);

// Append child and prepend child
//let h1 = document.createElement("h1");
//h1.textContent = "Hello I am from outside";
//document.querySelector("div").append(h1);
//document.querySelector("div").prepend(h1);

// Style Updates using JS
let h1 = document.querySelector("h1");
console.dir(h1);
//h1.style.color = "red";
//h1.style.fontFamily = "Gilroy";
h1.classList.add(hulu)