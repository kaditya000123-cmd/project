// 1. HTML elements select karna
let searchForm = document.getElementById("searchForm");
let usernameInput = document.getElementById("usernameInput");
let message = document.getElementById("message");
let profile = document.getElementById("profile");

let avatar = document.getElementById("avatar");
let nameDisplay = document.getElementById("name");
let usernameDisplay = document.getElementById("username");
let bioDisplay = document.getElementById("bio");

let reposDisplay = document.getElementById("repos");
let followersDisplay = document.getElementById("followers");
let followingDisplay = document.getElementById("following");
let profileLink = document.getElementById("profileLink");

// 2. Search form submit hone par code chalana
searchForm.addEventListener("submit", async function (event) {
  // Page reload hone se rokna
  event.preventDefault();

  // Input se username lena
  let username = usernameInput.value.trim();

  // Purana result aur message clear karna
  message.innerText = "";
  profile.hidden = true;

  // Username khaali hai toh aage mat badho
  if (username === "") {
    message.innerText = "Please enter a GitHub username.";
    return;
  }

  // Loading message dikhana
  message.innerText = "Loading profile...";

  try {
    // GitHub API se data mangwana
    let response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
    );

    // Username nahi mila toh error dena
    if (!response.ok) {
      throw new Error("User not found or API request failed.");
    }

    // Response ko JavaScript object mein badalna
    let data = await response.json();

    // Profile ki information dikhana
    avatar.src = data.avatar_url;
    avatar.alt = data.login + "'s profile picture";

    nameDisplay.innerText = data.name || data.login;
    usernameDisplay.innerText = "@" + data.login;
    bioDisplay.innerText = data.bio || "No bio available.";

    reposDisplay.innerText = data.public_repos;
    followersDisplay.innerText = data.followers;
    followingDisplay.innerText = data.following;

    profileLink.href = data.html_url;

    // Profile card screen par dikhana
    profile.hidden = false;

    // Loading message hata dena
    message.innerText = "";
  } catch (error) {
    // Error ko user ko dikhana
    message.innerText = error.message;
  }
});
