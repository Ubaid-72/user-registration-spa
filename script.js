// Developed by Ubaidulla
// Cognifyz Internship – Task 4

const form = document.getElementById("registerForm");
const passwordInput = document.getElementById("password");
const passwordMsg = document.getElementById("passwordMsg");

let user = {};

// Client-side routing
function navigate(page) {
  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });
  document.getElementById(page).classList.add("active");
}

// Password validation logic
passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;

  if (value.length < 6) {
    passwordMsg.textContent = "Password must be at least 6 characters";
    passwordMsg.style.color = "red";
  } else if (!/[A-Z]/.test(value)) {
    passwordMsg.textContent = "Include at least one uppercase letter";
    passwordMsg.style.color = "orange";
  } else if (!/[0-9]/.test(value)) {
    passwordMsg.textContent = "Include at least one number";
    passwordMsg.style.color = "orange";
  } else {
    passwordMsg.textContent = "Strong password";
    passwordMsg.style.color = "green";
  }
});

// Form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = document.getElementById("age").value;
  const skill = document.getElementById("skill").value;
  const password = passwordInput.value;

  if (!name || !email || !age || !skill || password.length < 6) {
    alert("Please fill all fields correctly");
    return;
  }

  // Store data temporarily
  user = { name, email, age, skill };

  // Update profile dynamically
  document.getElementById("pName").textContent = user.name;
  document.getElementById("pEmail").textContent = user.email;
  document.getElementById("pAge").textContent = user.age;
  document.getElementById("pSkill").textContent = user.skill;

  navigate("profile");
});
