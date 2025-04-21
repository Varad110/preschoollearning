let utterance = [];
  
let domesticAnimal=[
    "/assets1/sheep.gif",
    "/assets1/hen.gif",
    "/assets1/goat.gif",
    "/assets1/dog.gif",
    "/assets1/donkey.gif",
    "/assets1/cat.gif",
    "/assets1/horse.gif",
    "/assets1/camel.gif",
    "/assets1/pig.gif",
    "/assets1/duck.gif",
    "/assets1/rat.gif",
    "/assets1/ox.gif",
]

let aquaticAnimal = [
     "/assets1/clownfish.gif",
     "/assets1/crab.gif",
     "/assets1/cuttlefish.gif",
     "/assets1/jellyfish.gif",   
     "/assets1/starfish.gif",
     "/assets1/stingray.gif",
     "/assets1/turtle.gif",
     "/assets1/walrus.gif",
     "/assets1/shark.gif",
     "/assets1/whale.gif",
     "/assets1/seahorse.gif",
     "/assets1/penguin.gif",
     "/assets1/octopus.gif",
  ];
  let wildAnimal = [
    "/assets1/leopard.gif",
    "/assets1/zebra.gif",
    "/assets1/kangaroo.gif",
    "/assets1/lion.gif",
    "/assets1/fox.gif",
    "/assets1/elephant.gif",
    "/assets1/rhinoceros.gif",
    "/assets1/tiger.gif",
    "/assets1/wolf.gif",
    "/assets1/bear.gif",
    "/assets1/giraffe.gif",
  ]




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
 function loadImage () {
    if(option===1){
        preloadImages(domesticAnimal);
        utterance = [
            " S, H, DOUBLE, EE, P, SHEEP ",
            " H, E, N, HEN ",
            " G, O, A, T, GOAT",
            " D, O, G, DOG ",
            " D, O, N, K, E, Y, DONKEY ",
            " C, A, T, CAT",
            " H, O, R, S, EE, HORSE ",
            " C, A, M, EE, L, CAMEL ",
            " P, I, G, PIG",
            " D, U, C, K, DUCK",
            " R, A, T, RAT",
            " O, X, OX",
          ];
        
    }
    else if(option===2){
        preloadImages(aquaticAnimal);
        utterance= [
            "C, L, O, W, N, F, I, S, H, CLOWNFISH",
            "C, R, A, B, CRAB",
            "C, U, double, T, L, E, F, I, S, H, CUTTLEFISH",
            "J, E, double, L, Y, F, I, S, H, JELLYFISH,",
            "S, T, A, R, F, I, S, H, STARFISH",
            "S, T, I, N, G, R, A, Y, STINGRAY",
            "T, U, R, T, L, E, TURTLE",
            "W, A, L, R, U, S, WALRUS",
            "S, H, A, R, K, SHARK",
            "W, H, A, L, E, WHALE",
            "S, E, A, H, O, R, S, E, SEAHORSE",
            "P, E, N, G, U, I, N, PENGUIN",
            "O, C, T, O, P, U, S, OCTOPUS",
           
          ];
    }
    else if(option===3){
        preloadImages(wildAnimal);
        utterance=[
            " LEOPARD ",
            " ZEBRA ",
            " KANGAROO ",
            " LION ",
            " FOX ",
            " ELEPHANT",
            " RHINOCEROS ",
            " TIGER ",
            " WOLF",
            " BEAR",
            " GIRAFFE",
        ]
    }
  
};
let counter = 0;
let option =0
let mark=0;
function show(){
    mark=1 ;
   
    document.getElementById("playbtn").style.display="none";
    document.getElementById("slideItem").style.display = "block";
    document.getElementById("prev-btn").style.display = "block";
    document.getElementById("next-btn").style.display = "block";
    document.getElementById("slides").style.opacity = "1";
    playVoice(counter);
    animate();

}
function option1(){
    option=1;
    document.getElementById("playbtn").style.display="block";
   
    document.getElementById("options").style.display="none";
    loadImage();
    
  
}
function option2(){
    option=2;
    document.getElementById("playbtn").style.display="block";
   
    document.getElementById("options").style.display="none";
    loadImage();
    
  
}
function option3(){
    option=3;
    document.getElementById("playbtn").style.display="block";
   
    document.getElementById("options").style.display="none";
    loadImage();
    
  
}

let prev = document.getElementById("prev-btn");
let next = document.getElementById("next-btn");

function stop() {
    synth.cancel();
  }
  let img = document.getElementById("slides");

  function nextImg() {
    synth.cancel();
  
    counter = (counter + 1) % preloadedImages.length; //this will check the array lenth and display the next image in the array if the array reach the end then it'll go to the starting of the array index.
    displayImage(counter);
    playVoice(counter);
    animate();
  }
 
  function prevImg() {
    synth.cancel();
    counter = (counter - 1 + preloadedImages.length) % preloadedImages.length; //this will check the array lenth and display the previous image and if the couter is in negetive it'll go to end of the array and -1 the lenth of the array and display the last/previous image of the current image index
    displayImage(counter);
    playVoice(counter);
    animate();
  }

  function displayImage(index) {
    document.getElementById("slides").src = preloadedImages[index].src;
  }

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
      }};
    });

  let voices = [];
window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
};
let synth = window.speechSynthesis;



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
  
  function animate() {
    let slide = document.getElementById("slides");
    slide.classList.remove("fadein");
    setTimeout(() => {
      slide.src = preloadedImages[counter].src;
      slide.classList.add("fadein");
    }, 0); // Delay for removing and re-adding fade-in class
  }