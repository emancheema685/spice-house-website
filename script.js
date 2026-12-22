// DOM manipulation: show / hide extra menu items
const toggleBtn = document.getElementById("toggleBtn");
toggleBtn.addEventListener("click", function () {
  const items = document.querySelectorAll(".extra");
  items.forEach(item => item.classList.toggle("hidden"));
  toggleBtn.textContent = items[0].classList.contains("hidden") ? "Show More" : "Show Less";
});

// Form validation
const form = document.getElementById("contactForm");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const result = document.getElementById("result");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "" || email === "" || message === "") {
    result.textContent = "Please fill all fields.";
    result.style.color = "red";
  } else if (!emailPattern.test(email)) {
    result.textContent = "Please enter a valid email.";
    result.style.color = "red";
  } else {
    result.textContent = "Thank you, " + name + "! Your message is valid (demo only, not sent).";
    result.style.color = "green";
    form.reset();
  }
});
