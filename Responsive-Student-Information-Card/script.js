const button = document.getElementById("toggle");
const university = document.getElementById("university");

button.addEventListener("click", function () {
  university.hidden = !university.hidden;
  button.textContent = university.hidden ? "Show University" : "Hide University";
  button.setAttribute("aria-expanded", String(!university.hidden));
});
