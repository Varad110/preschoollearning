//this utterance array is used to store the word which we want to be spoken when a speficie images shows.//
let utterance = [
  " O,N,EE, ONE ",
  " T,W,O, TWO ",
  " T,H,R,double, EE, THREE ",
  " F,O,U,R, FOUR ",
  " F,I,V,EE FIVE ",
  " S,I,X, SIX ",
  " S,EE,V,EE,N, SEVEN ",
  " EE,I,G,H,T, EIGHT ",
  " N,I,N,EE, NINE",
  " T,EE,N, TEN",
];
// this images array is used to store the images
let images = [
  "/assets/one.png",
  "/assets/two.png",
  "/assets/three.png",
  "/assets/four.png",
  "/assets/five.png",
  "/assets/six.png",
  "/assets/seven.png",
  "/assets/eight.png",
  "/assets/nine.png",
  "/assets/ten.png",
];

// Array to store preloaded image objects
const preloadedImages = [];
// Function to preload images
function preloadImages(urls) {
  urls.forEach((url) => {
    const img = new Image();
    img.src = url;
    preloadedImages.push(img);
  });
}
// Preload images when the window loads
window.onload = function () {
  preloadImages(images);
};

let counter = 0;

// this function is used to animate the slides when click next and previous
function animate() {
  let slide = document.getElementById("slides");
  slide.classList.remove("fadein");
  setTimeout(() => {
    slide.src = images[counter];
    slide.classList.add("fadein");
  }, 1); // Delay for removing and re-adding fade-in class
}

//this voices variable is used to get the list of voices from the API/speechSynthesis.//
let voices = [];
window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
};
let synth = window.speechSynthesis;

// let slides = document.getElementsByClassName("slideItem");//
let prev = document.getElementById("prev-btn");
let next = document.getElementById("next-btn");
let mark = 0;

//this stop function is used to stop the synthesis speak
function stop() {
  synth.cancel();
}

//this function is used to display the main content of the page after the play button is clicked.
function show() {
  mark = 1;
  document.getElementById("slides").style.opacity = "1";
  document.getElementById("slideItem").style.display = "block";
  document.getElementById("prev-btn").style.display = "block";
  document.getElementById("next-btn").style.display = "block";
  document.getElementById("playbtn").style.display = "none";
  playVoice(counter);
  animate();
  addBallon()
}

let img = document.getElementById("slides");


let ballon=document.getElementById("ballon");





//this funtion is used to display next image when the next button is clicked.
function nextImg() {
  synth.cancel();
  counter = (counter + 1) % preloadedImages.length; //this will check the array lenth and display the next image in the array if the array reach the end then it'll go to the starting of the array index.
  displayImage(counter);
  playVoice(counter);
  addBallon(counter);
  animate();
  
  
}

function prevImg() {
  synth.cancel();
  counter = (counter - 1 + preloadedImages.length) % preloadedImages.length; //this will check the array lenth and display the previous image and if the couter is in negetive it'll go to end of the array and -1 the lenth of the array and display the last/previous image of the current image index
  displayImage(counter);
  playVoice(counter);
  addBallon(counter)
  animate();
  
  
}

//this function is used to display the images stored is preLoadedImages array by its index.->
function displayImage(index) {
  document.getElementById("slides").src = preloadedImages[index].src;
}

// this function is used to add the ballon in the html doc when we click next and previous button is add and remove the ballons->
function addBallon(){
  let ballonImg=document.createElement("img");
  ballonImg.setAttribute("src","/assets1/ice-creameBallon.png");
  ballonImg.setAttribute("class","ballonImg d-flex");
  ballonImg.setAttribute("width","60px")
  // when the counter reach 0 index of the array it'll remove all the other icecram ballon images and show 1 image only
  if(ballon.hasChildNodes()&& counter==0){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    ballon.appendChild(ballonImg)
  }
 
  else if (counter==1){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=1;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else if (counter==2){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=2;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else if (counter==3){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=3;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else if (counter==4){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=4;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else if (counter==5){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=5;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else if (counter==6){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=6;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else if (counter==7){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=7;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else if (counter==8){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=8;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else if (counter==9){
    while (ballon.hasChildNodes()) {
      ballon.removeChild(ballon.firstChild);
    }
    for(let i=0;i<=9;i++){
      ballon.appendChild(ballonImg.cloneNode())
    }
  }
  else{
  
  ballon.appendChild(ballonImg);
  }
  
  
}

// this event listner is used to show the slide related to the alphabet which is clicked on the keyboard//
// window.onload=stop();
window.addEventListener("keyup", (e) => {
  if (e.key == "ArrowLeft") {
    prev.classList.remove("scale");
  } else if (e.key == "ArrowRight") {
    next.classList.remove("scale");
  }
});

window.addEventListener("keydown", (e) => {
  if (mark == 1) {
    if (e.key == "ArrowRight") {
      nextImg();
      next.classList.add("scale");
    } else if (e.key == "ArrowLeft") {
      prevImg();
      prev.classList.add("scale");
    } else if (e.key == "1") {
      displayImage((counter = 0));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "2") {
      displayImage((counter = 1));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "3") {
      displayImage((counter = 2));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "4") {
      displayImage((counter = 3));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "5") {
      displayImage((counter = 4));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "6") {
      displayImage((counter = 5));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "7") {
      displayImage((counter = 6));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "8") {
      displayImage((counter = 7));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "9") {
      displayImage((counter = 8));
      playVoice(counter);
      animate();
      addBallon(counter)
    } else if (e.key == "0") {
      displayImage((counter = 9));
      playVoice(counter);
      animate();
      addBallon(counter)
    }
  }
});

let map = []; // You could also use an array
onkeydown = onkeyup = function (event) {
  event = event || event; // to deal with IE
  map[event.keyCode] = event.type == "keydown";
  /* insert conditional here */
  if (map[18] && map[37]) {
    synth.cancel();
  }
};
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




