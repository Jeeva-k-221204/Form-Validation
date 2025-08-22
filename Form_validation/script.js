function validateForm() {
    let valid = true;
  
    // clear error messages
    document.querySelectorAll(".error").forEach(el => el.innerText = "");
    document.getElementById("success").innerText = "";
  
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
  
    // Name validation
    if (name === "") {
      document.getElementById("error-name").innerText = "Name is required";
      valid = false;
    }
  
    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email === "") {
      document.getElementById("error-email").innerText = "Email is required";
      valid = false;
    } else if (!email.match(emailPattern)) {
      document.getElementById("error-email").innerText = "Enter a valid email";
      valid = false;
    }
  
    // Password validation
    if (password === "") {
      document.getElementById("error-password").innerText = "Password is required";
      valid = false;
    } else if (password.length < 6) {
      document.getElementById("error-password").innerText = "Password must be at least 6 characters";
      valid = false;
    }
  
    // Confirm password validation
    if (confirmPassword === "") {
      document.getElementById("error-confirm").innerText = "Confirm your password";
      valid = false;
    } else if (confirmPassword !== password) {
      document.getElementById("error-confirm").innerText = "Passwords do not match";
      valid = false;
    }
  
    if (valid) {
      document.getElementById("success").innerText = "✅ Form submitted successfully!";
    }
  
    return valid;
  }
  