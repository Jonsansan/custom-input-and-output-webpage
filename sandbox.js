/** @format */
document.addEventListener("DOMContentLoaded", function () {
  const submit = document.getElementById("submitbtn");
  const usernameInput = document.getElementById("username");

  submit.addEventListener("click", function () {
    const username = usernameInput;
    console.log(username);
  });
});
