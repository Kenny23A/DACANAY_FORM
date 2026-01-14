const form = document.getElementById("signupForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  valid &= validateName("firstName");
  valid &= validateName("lastName");
  valid &= validateEmail();
  valid &= validatePasswords();
  valid &= validateSelect("gender");
  valid &= validateSelect("country");

  if (valid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});

/* Validation functions */

function validateName(id) {
  const input = document.getElementById(id);
  const error = input.nextElementSibling;
  const regex = /^[A-Za-z\s]+$/;

  if (!input.value.trim()) {
    error.textContent = "This field is required";
    return false;
  }

  if (!regex.test(input.value)) {
    error.textContent = "Only letters are allowed";
    return false;
  }

  error.textContent = "";
  return true;
}

function validateEmail() {
  const input = document.getElementById("email");
  const error = input.nextElementSibling;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(input.value)) {
    error.textContent = "Enter a valid email address";
    return false;
  }

  error.textContent = "";
  return true;
}

function validatePasswords() {
  const pass = document.getElementById("password");
  const confirm = document.getElementById("confirmPassword");
  const error = confirm.nextElementSibling;

  if (pass.value.length < 6) {
    error.textContent = "Password must be at least 6 characters";
    return false;
  }

  if (pass.value !== confirm.value) {
    error.textContent = "Passwords do not match";
    return false;
  }

  error.textContent = "";
  return true;
}

function validateSelect(id) {
  const input = document.getElementById(id);
  const error = input.nextElementSibling;

  if (!input.value) {
    error.textContent = "Please select an option";
    return false;
  }

  error.textContent = "";
  return true;
}
