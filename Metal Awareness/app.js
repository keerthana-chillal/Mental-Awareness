// Variables & Operators
let moodScore = 0;
let total = 0;

// Arrays & Objects
let affirmations = [
  "You are doing your best 🌸",
  "Take a deep breath 🌿",
  "Your feelings are valid 💜",
  "Small steps matter 🚶‍♀️"
];
let user = { name: "", lastMood: null };

// Date Object
document.addEventListener("DOMContentLoaded", () => {
  let dateEl = document.getElementById("date");
  if (dateEl) {
    dateEl.textContent = "Check-in Date: " + new Date().toDateString();
  }

  // Greeting with Cookies
  let savedName = getCookie("username");
  if (savedName && document.getElementById("greeting")) {
    document.getElementById("greeting").textContent =
      "Welcome back, " + savedName + " 🌱";
  } else if (document.getElementById("greeting")) {
    let name = prompt("Hi! What’s your name?");
    if (name) {
      setCookie("username", name, 1);
      document.getElementById("greeting").textContent =
        "Hello, " + name + " 🌱";
    }
  }
});

// Functions + Event Handling
function logMood() {
  let mood = prompt("Rate your mood today (1–5):");
  mood = parseInt(mood);
  if (!isNaN(mood) && mood >= 1 && mood <= 5) {
    moodScore += mood;
    total++;
    user.lastMood = mood;
    alert("Mood saved: " + mood + "/5");
    document.getElementById("output").textContent =
      "Average mood: " + (moodScore / total).toFixed(2);
  } else {
    alert("Please enter a number between 1 and 5.");
  }
}

function showAffirmation() {
  let rand = Math.floor(Math.random() * affirmations.length);
  document.getElementById("output").textContent = affirmations[rand];
}

// Cookies Handling
function setCookie(cname, cvalue, exdays) {
  let d = new Date();
  d.setTime(d.getTime() + (exdays*24*60*60*1000));
  let expires = "expires=" + d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
  let name = cname + "=";
  let ca = document.cookie.split(';');
  for (let c of ca) {
    c = c.trim();
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}
