const signupForm = document.querySelector("#signup-form");

if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(signupForm);
    const error = signupForm.querySelector(".form-error");

    if (!signupForm.checkValidity()) {
      error.textContent = "Please complete all fields correctly.";
      return;
    }

    if (formData.get("password") !== formData.get("confirmPassword")) {
      error.textContent = "Passwords do not match.";
      return;
    }

    error.textContent = "";
    alert("Account created successfully!");
  });
}

const signinForm = document.querySelector("#signin-form");

if (signinForm) {
  signinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = signinForm.querySelector(".form-error");

    if (!signinForm.checkValidity()) {
      error.textContent = "Please enter your email and password.";
      return;
    }

    error.textContent = "";
    alert("Sign in successful!");
  });
}

document.querySelectorAll(".quantity button").forEach((button) => {
  button.addEventListener("click", () => {
    const quantity = document.querySelector("#quantity");
    let value = Number(quantity.textContent);
    value += button.dataset.action === "plus" ? 1 : -1;
    quantity.textContent = Math.max(1, value);
  });
});

document.querySelectorAll(".catalog-search").forEach((searchLabel) => {
  const input = searchLabel.querySelector("input");
  input.addEventListener("input", () => {
    const query = input.value.toLowerCase();
    document.querySelectorAll(".product-card").forEach((card) => {
      card.hidden = !card.textContent.toLowerCase().includes(query);
    });
  });
});
