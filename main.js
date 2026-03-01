const helloBtn = document.getElementById("helloBtn");
const themeBtn = document.getElementById("themeBtn");
const message = document.getElementById("message");

helloBtn.addEventListener("click", () => {
  message.textContent = "うんこ。";
});

themeBtn.addEventListener("click", () => {
  const isLight = document.body.getAttribute("data-theme") === "light";
  document.body.setAttribute("data-theme", isLight ? "dark" : "light");
  message.textContent = isLight ? "ダークにした。" : "ライトにした。";
});