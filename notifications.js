if(Notification.permission !== "granted"){
  Notification.requestPermission();
}

console.log("Notifications ready");