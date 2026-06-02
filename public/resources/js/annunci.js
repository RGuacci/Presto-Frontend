// Catture

let mobileIcon= document.querySelector('.mobileIcon');
let mainNavbar = document.querySelector('#mainNavbar');
let firstSpan = document.querySelector('#firstSpan');
let secondSpan = document.querySelector('#secondSpan');
let thirdSpan = document.querySelector('#thirdSpan');
let pToIntersect = document.querySelector('#pToIntersect');
let columns = document.querySelectorAll('.colCustom');
let icons = document.querySelectorAll('.iconsCustom');
let buttonMoon = document.querySelector('#buttonMoon');
let iconTheme = buttonMoon.querySelector('i');

//Evento icona navbar
let confirm = false;

mobileIcon.addEventListener('click',()=>{
  
  if(confirm==false){
    
    mobileIcon.style.transform='rotate(360deg)';
    confirm=true;
  }else{
    mobileIcon.style.transform='rotate(-360deg)'
    confirm=false;
  }
});

//Evento scroll della navbar
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      mainNavbar.classList.add("navbarScroll");
    } else {
      mainNavbar.classList.remove("navbarScroll");
    }
});


//Light Mode

if (localStorage.getItem('theme') == 'light') {
    document.body.classList.add('lightMode');

    iconTheme.classList.remove('fa-moon');
    iconTheme.classList.add('fa-sun');
}

buttonMoon.addEventListener('click', () => {
    document.body.classList.toggle('lightMode');

    if (document.body.classList.contains('lightMode')) {
        localStorage.setItem('theme', 'light');

        iconTheme.classList.remove('fa-moon');
        iconTheme.classList.add('fa-sun');
    } else {
        localStorage.setItem('theme', 'dark');

        iconTheme.classList.remove('fa-sun');
        iconTheme.classList.add('fa-moon');
    }
});