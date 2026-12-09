const form = document.getElementById("requestForm");
const comments = document.getElementById("comments");
const charCount = document.getElementById("charCount");
function setError(id, message) {
  document.getElementById(id + "Error").textContent = message;
  const control = document.getElementById(id);
  if (control) control.classList.toggle("invalid", Boolean(message));
}
function clearErrors() {
  [
    "fullName",
    "email",
    "age",
    "travelDate",
    "destination",
    "travelStyle",
    "interests",
    "comments",
  ].forEach((id) => setError(id, ""));
}
function validateForm() {
  clearErrors();
  let valid = true;
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = Number(document.getElementById("age").value);
  const dateValue = document.getElementById("travelDate").value;
  const destination = document.getElementById("destination").value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name) {
    setError("fullName", "Please enter your name.");
    valid = false;
  }
  if (!emailPattern.test(email)) {
    setError("email", "Enter a valid email address.");
    valid = false;
  }
  if (!Number.isInteger(age) || age < 16 || age > 65) {
    setError("age", "Age must be between 16 and 65.");
    valid = false;
  }
  if (!dateValue) {
    setError("travelDate", "Choose a preferred date.");
    valid = false;
  } else {
    const chosen = new Date(dateValue + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) {
      setError("travelDate", "The date cannot be earlier than today.");
      valid = false;
    }
  }
  if (!destination) {
    setError("destination", "Please choose a destination.");
    valid = false;
  }
  if (!form.querySelector('input[name="travelStyle"]:checked')) {
    setError("travelStyle", "Choose a travel style.");
    valid = false;
  }
  if (!form.querySelector('input[name="interests"]:checked')) {
    setError("interests", "Select at least one service.");
    valid = false;
  }
  if (comments.value.length > 200) {
    setError("comments", "Comments must be 200 characters or fewer.");
    valid = false;
  }
  return valid;
}
comments.addEventListener("input", () => {
  charCount.textContent = `${comments.value.length} / 200`;
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const confirmation = document.getElementById("confirmation");
  confirmation.hidden = true;
  try {
    if (!validateForm()) return;
    const name = document.getElementById("fullName").value.trim();
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("travelDate").value;
    const style = form.querySelector('input[name="travelStyle"]:checked').value;
    const interests = Array.from(
      form.querySelectorAll('input[name="interests"]:checked'),
    )
      .map((x) => x.value)
      .join(", ");
    confirmation.textContent = `Thank you, ${name}. Your ${style.toLowerCase()} enquiry for ${destination} on ${date} has been recorded in this demo. Requested help: ${interests}. OFFGRID would contact you using ${document.getElementById("email").value.trim()}.`;
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (error) {
    confirmation.textContent =
      "We could not process the request. Please review your details and try again.";
    confirmation.hidden = false;
    console.error(error);
  }
});
form.addEventListener("reset", () => {
  setTimeout(() => {
    clearErrors();
    document.getElementById("confirmation").hidden = true;
    document.getElementById("confirmation").textContent = "";
    charCount.textContent = "0 / 200";
    document
      .querySelectorAll(".invalid")
      .forEach((x) => x.classList.remove("invalid"));
  }, 0);
});
