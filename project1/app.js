console.log("Welcome to Spotify");

// ==============================
// Variables
// ==============================

let songIndex = 0;

// Audio file
let audioElement = new Audio("Download/1.mp3");

// Main play button
let masterPlay = document.getElementById("masterplay");

// Progress bar
let myProgressBar = document.getElementById("myProgressBar");

// Next button
let next = document.getElementById("next");

// Previous button
let previous = document.getElementById("previous");

// Song list buttons
let songItemPlays = document.getElementsByClassName("songItemPlay");

// ==============================
// Songs
// ==============================

let songs = [
  {
    songName: "Salam-e-Ishq",
    filePath: "song/1.mp3",
    coverPath: "song.jpg",
  },

  {
    songName: "Let Me Love You",
    filePath: "song/1.mp3",
    coverPath: "song.jpg",
  },

  {
    songName: "Shape of You",
    filePath: "song/1.mp3",
    coverPath: "song.jpg",
  },

  {
    songName: "Faded",
    filePath: "song/1.mp3",
    coverPath: "song.jpg",
  },

  {
    songName: "Despacito",
    filePath: "song/1.mp3",
    coverPath: "song.jpg",
  },

  {
    songName: "Believer",
    filePath: "song/1.mp3",
    coverPath: "song.jpg",
  },

  {
    songName: "On My Way",
    filePath: "song/1.mp3",
    coverPath: "song.jpg",
  },
];

// ==============================
// Master Play Button
// ==============================

masterPlay.addEventListener("click", function () {
  if (audioElement.paused) {
    audioElement.play();

    masterPlay.classList.remove("fa-circle-play");

    masterPlay.classList.add("fa-circle-pause");

    console.log("Music is playing");
  } else {
    audioElement.pause();

    masterPlay.classList.remove("fa-circle-pause");

    masterPlay.classList.add("fa-circle-play");

    console.log("Music is paused");
  }
});

// ==============================
// Progress Bar
// ==============================

audioElement.addEventListener("timeupdate", function () {
  if (!isNaN(audioElement.duration)) {
    let progress = (audioElement.currentTime / audioElement.duration) * 100;

    myProgressBar.value = progress;
  }
});

// ==============================
// Change Progress
// ==============================

myProgressBar.addEventListener("input", function () {
  if (!isNaN(audioElement.duration)) {
    audioElement.currentTime =
      (myProgressBar.value * audioElement.duration) / 100;
  }
});

// ==============================
// Song List Play Buttons
// ==============================

for (let i = 0; i < songItemPlays.length; i++) {
  songItemPlays[i].addEventListener("click", function () {
    songIndex = i;

    audioElement.src = songs[songIndex].filePath;

    audioElement.currentTime = 0;

    audioElement.play();

    masterPlay.classList.remove("fa-circle-play");

    masterPlay.classList.add("fa-circle-pause");

    console.log("Playing:", songs[songIndex].songName);
  });
}

// ==============================
// Next Button
// ==============================

next.addEventListener("click", function () {
  songIndex++;

  if (songIndex >= songs.length) {
    songIndex = 0;
  }

  audioElement.src = songs[songIndex].filePath;

  audioElement.currentTime = 0;

  audioElement.play();

  masterPlay.classList.remove("fa-circle-play");

  masterPlay.classList.add("fa-circle-pause");
});

// ==============================
// Previous Button
// ==============================

previous.addEventListener("click", function () {
  songIndex--;

  if (songIndex < 0) {
    songIndex = songs.length - 1;
  }

  audioElement.src = songs[songIndex].filePath;

  audioElement.currentTime = 0;

  audioElement.play();

  masterPlay.classList.remove("fa-circle-play");

  masterPlay.classList.add("fa-circle-pause");
});

// ==============================
// When Song Ends
// ==============================

audioElement.addEventListener("ended", function () {
  songIndex++;

  if (songIndex >= songs.length) {
    songIndex = 0;
  }

  audioElement.src = songs[songIndex].filePath;

  audioElement.currentTime = 0;

  audioElement.play();
});
