// goldloan.js

// Smooth scroll for "Apply Now" button
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Handle form submission
const form = document.querySelector('.apply form');
form.addEventListener('submit', function (e) {
  e.preventDefault(); // prevent page reload

  const name = form.querySelector('input[placeholder="Full Name"]').value;
  const goldWeight = form.querySelector('input[placeholder="Gold Weight (in grams)"]').value;
  const loanAmount = form.querySelector('input[placeholder="Desired Loan Amount (₹)"]').value;
  const mobile = form.querySelector('input[placeholder="Mobile Number"]').value;

  // Simple validation
  if (!name || !goldWeight || !loanAmount || !mobile) {
    alert("Please fill in all fields.");
    return;
  }

  // Show confirmation (you could send data to server here)
  alert(`Thank you ${name}! Your application for ₹${loanAmount} against ${goldWeight}g of gold has been submitted.`);
  
  // Reset form
  form.reset();
});

// Highlight active nav link
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', function () {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});