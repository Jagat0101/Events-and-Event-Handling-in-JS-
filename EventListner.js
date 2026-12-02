// let h1 = document.querySelector("h1");
// h1.addEventListener("click", function() {
//     h1.style.color = "red";
// });


// let inp = document.getElementById("input");
// inp.addEventListener("input", function() {
//     console.log("Typed Something");
// });

// inp.addEventListener("input", function(data) {
    // console.log(data.data);
// });

// let sl = document.querySelector("select");

// sl.addEventListener("change", function() {
//     console.log("Phone Selected" , sl.value);
//     h3.style.color = red;
// });
// sl.addEventListener("change", function(dets) {
    // h3.textContent = "Device Selected";
    
// });

let sl = document.getElementById("mySelect");
let h3 = document.getElementById("device");

sl.addEventListener("change", function(dets) {
    h3.textContent = "Device Selected";
    h3.textContent = `${dets.target.value} is Selected`;

});
