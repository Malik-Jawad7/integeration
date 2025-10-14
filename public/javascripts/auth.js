// Simple fade-in animation on page load
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".auth-box");
  form.style.opacity = 0;
  setTimeout(() => {
    form.style.transition = "opacity 1s ease";
    form.style.opacity = 1;
  }, 200);
});

// Input focus glow effect
document.querySelectorAll(".input-group input").forEach(input => {
  input.addEventListener("focus", () => {
    input.parentNode.classList.add("focused");
  });
  input.addEventListener("blur", () => {
    if (!input.value) input.parentNode.classList.remove("focused");
  });
});
