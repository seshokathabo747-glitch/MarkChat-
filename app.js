import { db, ref, push, onValue } from './firebase.js';

window.currentRoom = "general";

let username = localStorage.getItem("username") || "Guest";

document.getElementById("usernameText").innerText = username;

window.sendMessage = function () {

  let input = document.getElementById("messageInput");

  if(input.value.trim() === "") return;

  push(ref(db, 'rooms/' + currentRoom), {
    username: username,
    text: input.value,
    time: new Date().toLocaleTimeString()
  });

  input.value = "";
}

window.showRoom = function(room){

  currentRoom = room;

  document.getElementById("roomTitle").innerText = "# " + room;

  loadMessages();
}

function loadMessages(){

  const messagesDiv = document.getElementById("messages");

  onValue(ref(db, 'rooms/' + currentRoom), (snapshot)=>{

    messagesDiv.innerHTML = "";

    snapshot.forEach((child)=>{

      const data = child.val();

      messagesDiv.innerHTML += `
      <div class="message">
        <h4>${data.username}</h4>
        <p>${data.text}</p>
        <small>${data.time}</small>
      </div>
      `;
    });

    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  });
}

loadMessages();