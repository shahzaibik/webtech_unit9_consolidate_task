//  prevent form from submitting and refreshing the page
document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault(); 

    // get the values from the input fields
    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let terms = document.getElementById("terms").checked;
    let error = document.getElementById("error");

    //patterns for password and e,mail validation
    let passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$!]).{8,}$/; 
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

    // validate for the full name (minimum 3 characters)
    if (fullname.length < 3) {
        error.style.color = "red";
        error.innerText = "Full name must be at least 3 characters.";
        return;
    }

    // validation of email format
    if (!emailPattern.test(email)) {
        error.style.color = "red";
        error.innerText = "Please enter a valid email (must include '@' and domain).";
        return;
    }

    // validation for the  username (minimum 5 characters)
    if (username.length < 5) {
        error.style.color = "red";
        error.innerText = "Username must be at least 5 characters.";
        return;
    }

    // validate password strength
    if (!passwordPattern.test(password)) {
        error.style.color = "red";
        error.innerText = "Password must include uppercase, lowercase, number & special character.";
        return;
    }

    // check is confirm password match
    if (password !== confirmPassword) {
        error.style.color = "red";
        error.innerText = "Passwords do not match.";
        return;
    }

    // to check if terms and conditions are accepted
    if (!terms) {
        error.style.color = "red";
        error.innerText = "You must accept the Terms & Conditions.";
        return;
    }

    // if all the validations pass, show success message
    error.style.color = "green";
    error.innerText = "Registration Successful! Welcome to iGYM 💪";
});