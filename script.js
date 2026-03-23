let openbtn= document.getElementById("menu-open-button");
let closebtn= document.getElementById("menu-close-button");
let menu= document.querySelector(".navbar");

openbtn.addEventListener("click",() => {
    menu.classList.add('active')
});

closebtn.addEventListener("click",() =>{
    menu.classList.remove('active')
});
