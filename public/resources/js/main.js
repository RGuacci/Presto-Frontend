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
//Evento counter della sezione numeri
function createInterval(finalNumber,paragraph) {
  
  let counter = 0;
  
  let interval = setInterval(()=>{
    if(counter < finalNumber){
      counter++;
      paragraph.innerHTML = counter;
    }else{
      clearInterval(interval);
    }
  },5);
}

//Observer del counter con riferimento il primo p della sezione
let check = true;
let observer = new IntersectionObserver(
  
  (entries)=>{
    entries.forEach((entry)=>{
      
      if(entry.isIntersecting && check==true){
        
        createInterval(800,firstSpan);
        createInterval(1000,secondSpan);
        createInterval(600,thirdSpan);
        check=false;
        
      }
      
    }
  )}
)

observer.observe(pToIntersect);

//Evento minicards

columns.forEach((colonna, i) => {
  let checkColumns = true;

  colonna.addEventListener('mouseenter', () => {
    if (checkColumns == true) {
      icons[i].classList.remove('iconsCustom');
      icons[i].classList.add('iconsWhite');
    } else {
      icons[i].classList.remove('iconsWhiteEffect');
      icons[i].classList.add('iconsWhite');
    }
  });

  colonna.addEventListener('mouseleave', () => {
    if (checkColumns == true) {
      icons[i].classList.remove('iconsWhite');
      icons[i].classList.add('iconsWhiteEffect');
      checkColumns = false;
    } else {
      icons[i].classList.remove('iconsWhite');
      icons[i].classList.add('iconsCustom');
      checkColumns = true;
    }
  });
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