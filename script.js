// Typing Effect
const typing = document.querySelector(".typing");
const roles = ["IT Student", "Aspiring Software Developer", "Problem Solver", "Tech Enthusiast"];
let i = 0, j = 0, current = "", deleting = false;

function typeEffect() {
  if (i < roles.length) {
    if (!deleting && j <= roles[i].length) {
      current = roles[i].substring(0, j++);
    } else if (deleting && j >= 0) {
      current = roles[i].substring(0, j--);
    }

    typing.textContent = current;

    if (j === roles[i].length) {
      deleting = true;
      setTimeout(typeEffect, 1000);
      return;
    } else if (j < 0) {
      deleting = false;
      i++;
      if (i >= roles.length) i = 0;
    }
    setTimeout(typeEffect, deleting ? 100 : 150);
  }
}
typeEffect();

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let formMessage = document.getElementById("formMessage");

  if(name === "" || email === "" || message === ""){
    formMessage.style.color = "red";
    formMessage.textContent = "⚠ Please fill all fields!";
  } else {
    formMessage.style.color = "green";
    formMessage.textContent = "✅ Message sent successfully!";
    document.getElementById("contactForm").reset();
  }
});
