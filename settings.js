window.openSettings = function(){
  document.getElementById("settingsModal").classList.remove("hidden");
}

window.closeSettings = function(){
  document.getElementById("settingsModal").classList.add("hidden");
}

window.saveUsername = function(){

  let username = document.getElementById("usernameInput").value;

  if(username.trim() === "") return;

  localStorage.setItem("username", username);

  document.getElementById("usernameText").innerText = username;

  closeSettings();
}

window.toggleTheme = function(){
  document.body.classList.toggle("light-theme");
}