const imageCard=document.getElementById('imageCard');
const prev=document.getElementById('prev');
const next=document.getElementById('next');
const sliderContainer=document.getElementById('sliderContainer');
let index=0;
let slideInterval;

function updateSlider(){
  if(index<0){ index=5}
  if(index>6){index=0}
  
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

function startAutoSlide(){
  stopAutoSlide();
slideInterval=setInterval(()=>{
index++;
updateSlider();
},5000)
}
function stopAutoSlide(){
  clearInterval(slideInterval);
}
sliderContainer.addEventListener('mouseenter',()=>{
  stopAutoSlide();
})
sliderContainer.addEventListener('mouseleave',()=>{
  startAutoSlide();
})

function sliderButton() {
  prev.addEventListener('click',()=>{
    index--;
    updateSlider();
  })
  next.addEventListener('click',()=>{
    index++;
    updateSlider()
  })
}
sliderButton();