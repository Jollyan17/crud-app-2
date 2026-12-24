// Event listeners and the start of the app. It is loaded last.

refreshButton.addEventListener("click", loadPosts);
form.addEventListener("submit", submitForm);
cancelButton.addEventListener("click", resetForm);
searchInput.addEventListener("input", showPosts);
sortSelect.addEventListener("change", showPosts);
mineInput.addEventListener("change",showPosts);
liveInput.addEventListener("change",toggleLive);
textInput.addEventListener("input", updateTextCount);
resetForm();
loadPosts();




































// ===== dark theme =====
// const darkBtn = document.createElement("button");
// darkBtn.id = "darkBtn";
// darkBtn.type = "button";
// darkBtn.textContent = "🌙";
// document.body.appendChild(darkBtn);

// darkBtn.addEventListener("click", function () {
//   document.documentElement.classList.toggle("dark");
// });

// ===== small message =====
// const toast = document.createElement("div");
// toast.id = "toast";
// document.body.appendChild(toast);

// function showToast(message) {
//   toast.textContent = message;
//   toast.classList.add("show");

//   setTimeout(function () {
//     toast.classList.remove("show");
//   }, 2000);
// }







/////////////////////////////////////////////////////////
// TODO Step 1: on "input" of searchInput, call showPosts
// TODO Step 2: on "change" of sortSelect, call showPosts
// TODO Step 3: on "change" of mineInput, call showPosts
// TODO Step 5: on "change" of liveInput, call toggleLive
// TODO Step 6: on "input" of textInput, call updateTextCount