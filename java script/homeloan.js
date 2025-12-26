// Select the form
const emiForm = document.querySelector(".emi-box");
const result = document.getElementById("result");

emiForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const pan = emiForm.querySelector('input[name="pan"]').value;
  const aadhaar = emiForm.querySelector('input[name="aadhaar"]').value;

  // Simple validation
  if (pan.length !== 10) {
    result.style.color = "red";
    result.textContent = "Invalid PAN number. PAN must be 10 characters.";
    return;
  }

  if (aadhaar.length !== 12) {
    result.style.color = "red";
    result.textContent = "Invalid Aadhaar number. Aadhaar must be 12 digits.";
    return;
  }

  // Success message
  result.style.color = "green";
  result.textContent =
    "Details submitted successfully! Our team will contact you soon.";

  // Reset form
  emiForm.reset();
});