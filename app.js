//dom
let btn=document.querySelector("button");
console.dir(btn);

//btn.onclick=function(){
//     console.log("button was clicked");
// };

// function sayHello(){
//     alert("Hello!");
// }

// function sayName(){
//     alert("apna clg");
// }

// btn.onclick=sayHello;
// btn.onmouseenter=function(){
//     console.log("you entered in btn range");
// }

//event listener: onclick and other pts can be set value once only 
// btn.onclick=sayHello;
// btn.onclick=function(){
//     alert("you are searching");
// }
//2nd will execute only coz one value can be set only thus needs event listener
//element.addEventListener(event, callback): event is drag, drag keyboard key, and can be set multiple values

// btn.addEventListener("click", sayHello);
// btn.addEventListener("click", sayName);
// btn.addEventListener("dbclick", function(){
//     console.log("u double clicked");
// });

//to change  color of whatever element is clicked
// function changeColor(){
//     console.dir(this.innerText);
//     this.style.backgroundColor="blue";

// }

// let p=document.querySelector("p");
// let h1=document.querySelector("h1");
// let h2=document.querySelector("h2");
// let nav=document.querySelector("nav");

// p.addEventListener("click", changeColor);
// h1.addEventListener("click", changeColor);
// h2.addEventListener("click", changeColor);
// nav.addEventListener("click", changeColor);

//keyboard event listener
btn.addEventListener("click", function(event){
    console.log(event);
    console.log("butn clicked");
});

//form events
let form=document.querySelector("form");

// form.addEventListener("submit", function(event){
//     event.preventDefault();
//     alert("form submitted");
// });

//to remain on same page instead of goin to action url
//use event.preventdefault and inside function we will say event


//how to extract data from form: use addeventlistener
form.addEventListener("submit", function(event){
    event.preventDefault();
    
    let inp=document.querySelector("form input");
    console.dir(inp);
    //console.dir(inp.innerText);//this doesnt work for inout instead value property works
    console.log(inp.value);
});




