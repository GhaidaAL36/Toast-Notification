const saveBtn = document.getElementById("save");
const errorBtn = document.getElementById("error");
const invalidBtn = document.getElementById("invalid");
const notifications = document.getElementById("notification");

saveBtn.addEventListener("click", showSaveMsg);
errorBtn.addEventListener("click", showErorMsg);
invalidBtn.addEventListener("click", showInvalidMsg);

function showSaveMsg() {
  const notificationBox = document.createElement("div");
  notificationBox.className = `notification-box progress-success`;

  const icon = document.createElement("i");
  icon.className = `fa-solid fa-bookmark`;
  icon.classList.add("save-style");

  const notificationMsg = document.createElement("p");
  notificationMsg.innerText = "Successfully saved";

  notifications.append(notificationBox);
  notificationBox.appendChild(icon);
  notificationBox.appendChild(notificationMsg);

  setTimeout(() => {
    notificationBox.remove();
  }, 3000);
}

function showErorMsg() {
  const notificationBox = document.createElement("div");
  notificationBox.className = `notification-box progress-error`;

  const icon = document.createElement("i");
  icon.className = `fa-solid fa-xmark`;
  icon.classList.add("error-style");

  const notificationMsg = document.createElement("p");
  notificationMsg.innerText = "Error !";

  notifications.append(notificationBox);
  notificationBox.appendChild(icon);
  notificationBox.appendChild(notificationMsg);

  setTimeout(() => {
    notificationBox.remove();
  }, 3000);
}

function showInvalidMsg() {
  const notificationBox = document.createElement("div");
  notificationBox.className = `notification-box progress-warning`;

  const icon = document.createElement("i");
  icon.className = `fa-solid fa-circle-exclamation`;
  icon.classList.add("invalid-style");

  const notificationMsg = document.createElement("p");
  notificationMsg.innerText = "invalid input";

  notifications.append(notificationBox);
  notificationBox.appendChild(icon);
  notificationBox.appendChild(notificationMsg);

  setTimeout(() => {
    notificationBox.remove();
  }, 3000);
}
