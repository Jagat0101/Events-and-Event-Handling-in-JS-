// let btn = document.querySelector(".btn")
// let fileInput = document.querySelector("#fileInput");

// btn.addEventListener('click', function(){
//     fileInput.click();
// })

// fileInput.addEventListener('change', function(evt){
//     const file = evt.target.files[0];
//     if(file){
//         btn.textContent = file.name;
//     }
// });

let form = document.querySelector("form");
let inputs = document.querySelectorAll("input"); // All the inputs in the page are considerd beacuse of the querySelectorAll method. It will return an array of all the inputs in the page.
let main = document.querySelector(".main");

form.addEventListener('submit', function (evt) {
    evt.preventDefault();

    let card = document.createElement("div");
    card.classList.add("card");

    let profilepic = document.createElement("div");
    profilepic.classList.add("profilepic");

    let img = document.createElement("img");
    // img.setAttribute("src", "https://plus.unsplash.com/premium_photo-1676299910876-747eeb0c11dc?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D");
    img.setAttribute("src", inputs[0].value);

    let h3 = document.createElement("h3");
    // h3.textContent = "Jagat Jeevan Mahapatra";
    h3.textContent = inputs[1].value;

    let h5 = document.createElement("h5");
    // h5.textContent = "Creative Coder";
    h5.textContent = inputs[2].value;

    let p = document.createElement("p");
    // p.textContent = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam voluptatum fugiat, ea modi numquam quam at tempora, cumque blanditiis repudiandae, deserunt quia unde.";
    p.textContent = inputs[3].value;

    profilepic.appendChild(img);
    card.appendChild(profilepic);

    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);

    main.appendChild(card);
})