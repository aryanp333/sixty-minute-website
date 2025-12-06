// Handle simple form submission (front-end only)

const form = document.getElementById("contactForm");

const statusText = document.querySelector(".form-status");



if (form) {

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    statusText.textContent = "Message sent! We'll get back to you soon.";

  });

}
