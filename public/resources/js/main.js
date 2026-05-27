// Catture

let mobileIcon= document.querySelector('.mobileIcon');
let mainNavbar = document.querySelector('#mainNavbar')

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
})
