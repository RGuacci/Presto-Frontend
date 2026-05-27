// Catture

let mobileIcon= document.querySelector('.mobileIcon');

let confirm = false;

mobileIcon.addEventListener('click',()=>{
     
      if(confirm==false){
    
        mobileIcon.style.transform='rotate(360deg)';
        confirm=true;
      }else{
        mobileIcon.style.transform='rotate(-360deg)'
        confirm=false;
      }
})
