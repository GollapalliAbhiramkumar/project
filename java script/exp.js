window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
});
// Eligibility Form
document.getElementById("eligibilityForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("fullName").value;
  let loanAmount = document.getElementById("loanAmount").value;
  let tenure = document.getElementById("tenure").value;

  if (loanAmount < 50000) {
    alert("Sorry " + name + ", minimum loan amount is ₹50,000");
  } else {
    alert(
      "Congratulations " +
        name +
        "! You are eligible for a loan of ₹" +
        loanAmount +
        " for " +
        tenure
    );
  }

  // Reset form
  this.reset();
});


// Contact Form
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Thank you for contacting APS Bank. Our team will reach you soon!");
  this.reset();
});