//this utterance array is used to store the word which we want to be spoken when a speficie images shows.//
let utterance = [
  "R, O, S, E, ROSE",
  "L, O, T, U, S, LOTUS",
  "S, U, N, F, L, O, W, E, R, SUNFLOWER",
   "T, U, L, I, P, TULIP",
   "P, A, N, S, Y, PANSY",
   "L, I, L, Y, LILY",
   "G, E, R, B, E, R, A, GERBERA",
   "D, A, H, L, I, A, DAHLIA",
   "P, E, R, I, W, I, N, K, L, E, PERIWINKLE",
   "C, A, L, E, N, D, U, L, A, CALENDULA",
   "Z, I, double, N, A, ZINNIA",
   "H, I, B, I, S, C, U, S, HIBISCUS",
   "A, S, T, E, R, ASTER",
   "M, A, R, I, G, O, L, D, MARIGOLD"
     ];
     let images = [
    "/assets1/roseflower.gif",
    "/assets1/lotusflower.gif",
    "/assets1/sunflower.gif",
    "/assets1/tulip.gif",
    "/assets1/pansy.gif",
    "/assets1/lily.gif",
    "/assets1/gerberaflower.gif",
    "/assets1/dahilaflower.gif",
    "/assets1/periwinkle.gif",
    "/assets1/calendulaflower.gif",
    "/assets1/zinnia.gif",
    "/assets1/hibiscusflower.gif",
    "/assets1/asterflower.gif",
    "/assets1/marigold.gif"
    ];
      // Array to store preloaded image objects
  const preloadedImages = [];
  // Function to preload images
 function preloadImages(urls) {
   urls.forEach(url => {
       const img = new Image();
       img.src = url;
       preloadedImages.push(img);
   });
 }
 // Preload images when the window loads
 window.onload = function() {
 preloadImages(images);
 };
 
 let counter =0;
 
 function animate(){
   let slide = document.getElementById("imgSlide");
   slide.classList.remove("fadein");
   
   setTimeout(() => {
       slide.src = images[counter];
       slide.classList.add("fadein");
   }, 1);  // Delay for removing and re-adding fade-in class
 }
 
 //this voices variable is used to get the list of voices from the API/speechSynthesis.//
 let voices = [];
window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
};
 let synth = window.speechSynthesis;
 
 // let slides = document.getElementsByClassName("slideItem");//
 let prev=document.getElementById("prev-btn");
 let next=document.getElementById("next-btn");
 let mark=0;
 
 
 function stop(){
   synth.cancel();
   
 }
 function show(){
   mark=1;
   document.getElementById("imgSlide").style.opacity="1";
     document.getElementById("slideItem").style.display="block";
     document.getElementById("prev-btn").style.display="block";
     document.getElementById("next-btn").style.display="block";
     document.getElementById("playbtn").style.display="none"
     playVoice(counter);
     animate();
     
     
 }
 let img = document.getElementById("imgSlide");
 
 function nextImg(){
   synth.cancel();
   
   counter = (counter + 1) % preloadedImages.length;
   displayImage(counter);
   playVoice(counter)
   animate()
 }
 
 
 function prevImg(){
   synth.cancel();
   counter = (counter - 1 + preloadedImages.length) % preloadedImages.length;
           displayImage(counter);
           playVoice(counter)
           animate()
 
 }
 function slideDisplay(i){
   document.getElementById("imgSlide").style.display="block";
   document.getElementById("imgSlide").src=preloadedImages[i];
 
 }
 function displayImage(index) {
   document.getElementById('imgSlide').src = preloadedImages[index].src;
 }  
 
 // this event listner is used to show the slide related to the alphabet which is clicked on the keyboard//
 // window.onload=stop();
 window.addEventListener("keyup",(e)=>{
   if (e.key == "ArrowLeft"){
     prev.classList.remove("scale");
   }
   else if (e.key =="ArrowRight"){
     next.classList.remove("scale");
   }
 })
 
 window.addEventListener("keydown", (e) => {
   if(mark==1){
   if (e.key == "ArrowRight") {
     nextImg();
     next.classList.add("scale");
   }
   else if (e.key == "ArrowLeft") {
     prevImg();
       prev.classList.add("scale");
     }
   }
 });
 
 
 
 let map = []; // You could also use an array
 onkeydown = onkeyup = function(event){
     event = event || event; // to deal with IE
     map[event.keyCode] = event.type == 'keydown';
     /* insert conditional here */
     if(map[18]&&map[37]){
       sliderControl(1);
       synth.cancel();
     }
 }
 //this function is used to play the sound for the slides which are used by next/prev button.//
 function playVoice(index) {
   synth.cancel();
   let say = new SpeechSynthesisUtterance(utterance[index]);
   say.rate = 0.75;
   say.lang = "hi-IN";
   say.voice = voices[2];
   speechSynthesis.speak(say);
 }
 //this function is used to play the sound for the slides when user click on them.//
 function playVoice1(index) {
   synth.cancel();
   let say = new SpeechSynthesisUtterance(utterance[index]);
   //say.rate is used to ddefine the speed of the voice is speaking at
   say.rate = 0.75;
   say.lang = "hi-IN";
   say.voice = voices[2];
   speechSynthesis.speak(say);
 }
 
 //this eventlistner is used to cancel the speech synthesis when we reload the page.
 window.addEventListener("beforeunload", (e) => {
  stop();
});