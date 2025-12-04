/** @format */
document.addEventListener("DOMContentLoaded", function () {
  const submitbtn = document.getElementById("submitbtn");
  const usernameInput = document.getElementById("usernameInput");
  const passwordInput = document.getElementById("passwordInput");
  submitbtn.addEventListener("click", function () {
    const username = usernameInput.value;
    const passwordInput = passwordInput.value;
    console.log(username);
    console.log(passwordInput);
  });
});
