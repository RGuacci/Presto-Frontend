// Catture

let mobileIcon= document.querySelector('.mobileIcon');
let mainNavbar = document.querySelector('#mainNavbar');
let firstSpan = document.querySelector('#firstSpan');
let secondSpan = document.querySelector('#secondSpan');
let thirdSpan = document.querySelector('#thirdSpan');
let pToIntersect = document.querySelector('#pToIntersect')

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

window.addEventListener(`scroll`,()=>{
    if(window.scrollY>100){
        mainNavbar.classList.remove('navbarCustom');
        mainNavbar.classList.add('navbarScroll');
    }else{
         mainNavbar.classList.add('navbarCustom');
         mainNavbar.classList.remove('navbarScroll');
    }
});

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