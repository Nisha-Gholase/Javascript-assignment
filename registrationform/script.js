document.getElementById('registrationForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const errors = [];

  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  // Full Name Validation
  if (fullName === '') {
    errors.push("Full Name is required.");
  }

  // Email Validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    errors.push("Enter a valid email address.");
  }

  // Mobile Number Validation
  const mobilePattern = /^[0-9]{10}$/;
  if (!mobilePattern.test(mobile)) {
    errors.push("Enter a valid 10-digit mobile number.");
  }

  // Gender Validation
  if (!gender) {
    errors.push("Please select a gender.");
  }

  // Password Validation
  const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;
  if (!passwordPattern.test(password)) {
    errors.push("Password must be at least 8 characters, include uppercase, lowercase, number, and special character.");
  }

  // Confirm Password Validation
  if (password !== confirmPassword) {
    errors.push("Passwords do not match.");
  }

  // Display Errors or Submit
  const errorDiv = document.getElementById('errorMessages');
  errorDiv.innerHTML = '';

  if (errors.length > 0) {
    errors.forEach(error => {
      const p = document.createElement('p');
      p.textContent = error;
      errorDiv.appendChild(p);
    });
  } else {
    alert("Form submitted successfully!");
    this.reset();
  }
});
