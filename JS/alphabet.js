//this utterance array is used to store the word which we want to be spoken when a speficie images shows.//

let utterance = [
  " A for APPLE ",
  " B for BAll ",
  " C for CAT ",
  " D for DOG ",
  " E for ELEPHANT ",
  " F for FISH ",
  " G for GRAPES ",
  " H for HEN ",
  " I for ICE-CREAM",
  " J for JOKER",
  " K for KITE",
  " L for LION",
  " M for MONKEY",
  " N for NEST",
  " O for ORANGE",
  " P for PARROT",
  " Q for QUEEN",
  " R for ROSE",
  " S for SUN",
  " T for TELEPHONE",
  " U for UMBRELLA",
  " V for VAN",
  " W for WATCH",
  " X for X MASS TREE",
  " Y for YAK",
  " Z for ZEBRA",
];
// this images array is used to store the images
let images = [
  "/assets1/apple.png",
  "/assets1/ball.png",
  "/assets1/cat.png",
  "/assets1/dog.png",
  "/assets1/elephant.png",
  "/assets1/fish.png",
  "/assets1/grapes.png",
  "/assets1/hen.png",
  "/assets1/ice-cream.png",
  "/assets1/joker.png",
  "/assets1/kite.png",
  "/assets1/lion.png",
  "/assets1/monkey.png",
  "/assets1/nest.png",
  "/assets1/orange.png",
  "/assets1/parrot.png",
  "/assets1/queen.png",
  "/assets1/rose.png",
  "/assets1/sun.png",
  "/assets1/telephone.png",
  "/assets1/umbrella.png",
  "/assets1/van.png",
  "/assets1/watch.png",
  "/assets1/xmass-tree.png",
  "/assets1/yak.png",
  "/assets1/zebra.png",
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
    slide.src = preloadedImages[counter].src;
    slide.classList.add("fadein");
  }, 0); // Delay for removing and re-adding fade-in class
}

// get the element id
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
}
//this is used to store the value of html image element by its id
let img = document.getElementById("slides");

//this funtion is used to display next image when the next button is clicked.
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
//this function is used to display the images stored is preLoadedImages array by its index.
function displayImage(index) {
  document.getElementById("slides").src = preloadedImages[index].src;
}
//this voices variable is used to get the list of voices from the API/speechSynthesis.//
let voices = [];
window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
};
let synth = window.speechSynthesis;

// this event listner is used to show the slide related to the alphabet which is clicked on the keyboard//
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
    } else if (e.key == "a" || e.key == "A") {
      displayImage((counter = 0));
      playVoice(counter);
      animate();
    } else if (e.key == "b" || e.key == "B") {
      displayImage((counter = 1));
      playVoice(counter);
      animate();
    } else if (e.key == "c" || e.key == "C") {
      displayImage((counter = 2));
      playVoice(counter);
      animate();
    } else if (e.key == "d" || e.key == "D") {
      displayImage((counter = 3));
      playVoice(counter);
      animate();
    } else if (e.key == "e" || e.key == "E") {
      displayImage((counter = 4));
      playVoice(counter);
      animate();
    } else if (e.key == "f" || e.key == "F") {
      displayImage((counter = 5));
      playVoice(counter);
      animate();
    } else if (e.key == "g" || e.key == "G") {
      displayImage((counter = 6));
      playVoice(counter);
      animate();
    } else if (e.key == "h" || e.key == "H") {
      displayImage((counter = 7));
      playVoice(counter);
      animate();
    } else if (e.key == "i" || e.key == "I") {
      displayImage((counter = 8));
      playVoice(counter);
      animate();
    } else if (e.key == "j" || e.key == "J") {
      displayImage((counter = 9));
      playVoice(counter);
      animate();
    } else if (e.key == "k" || e.key == "K") {
      displayImage((counter = 10));
      playVoice(counter);
      animate();
    } else if (e.key == "l" || e.key == "L") {
      displayImage((counter = 11));
      playVoice(counter);
      animate();
    } else if (e.key == "m" || e.key == "M") {
      displayImage((counter = 12));
      playVoice(counter);
      animate();
    } else if (e.key == "n" || e.key == "N") {
      displayImage((counter = 13));
      playVoice(counter);
      animate();
    } else if (e.key == "o" || e.key == "O") {
      displayImage((counter = 14));
      playVoice(counter);
      animate();
    } else if (e.key == "p" || e.key == "P") {
      displayImage((counter = 15));
      playVoice(counter);
      animate();
    } else if (e.key == "q" || e.key == "Q") {
      displayImage((counter = 16));
      playVoice(counter);
      animate();
    } else if (e.key == "r" || e.key == "R") {
      displayImage((counter = 17));
      playVoice(counter);
      animate();
    } else if (e.key == "s" || e.key == "S") {
      displayImage((counter = 18));
      playVoice(counter);
      animate();
    } else if (e.key == "t" || e.key == "T") {
      displayImage((counter = 19));
      playVoice(counter);
      animate();
    } else if (e.key == "u" || e.key == "U") {
      displayImage((counter = 20));
      playVoice(counter);
      animate();
    } else if (e.key == "v" || e.key == "V") {
      displayImage((counter = 21));
      playVoice(counter);
      animate();
    } else if (e.key == "w" || e.key == "W") {
      displayImage((counter = 22));
      playVoice(counter);
      animate();
    } else if (e.key == "x" || e.key == "X") {
      displayImage((counter = 23));
      playVoice(counter);
      animate();
    } else if (e.key == "y" || e.key == "Y") {
      displayImage((counter = 24));
      playVoice(counter);
      animate();
    } else if (e.key == "z" || e.key == "Z") {
      displayImage((counter = 25));
      playVoice(counter);
      animate();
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
