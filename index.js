const imageCard=document.getElementById('imageCard');
let index=0;
function slideCard(){
  index++;
  imageCard.style.transition='transform 0.5s ease-in-out'
  imageCard.style.transform=`translateX(-${index*16.66}%)`;
  if (index===6){
    setTimeout(()=>{
      imageCard.style.transition='none';
      index=0;
      imageCard.style.transform='translateX(0%)';
    },500)
    
  }
  
}

setInterval(slideCard,5000);