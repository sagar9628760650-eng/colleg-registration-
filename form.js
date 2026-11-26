// Form validation helper for GIBTM Portal forms

function validateRegistration(event) {
    const form = event.target;
    const name = form.querySelector('#name') || form.querySelector('input[name="name"]');
    const email = form.querySelector('#email') || form.querySelector('input[name="email"]');
    const password = form.querySelector('#password') || form.querySelector('input[name="password"]');
    const phone = form.querySelector('#phone') || form.querySelector('input[name="phone"]');

    if (name && name.value.trim().length < 2) {
        alert("Please enter your full name.");
        name.focus();
        event.preventDefault();
        return false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        alert("Please enter a valid email address.");
        email.focus();
        event.preventDefault();
        return false;
    }

    if (password && password.value.length < 6) {
        alert("Password must be at least 6 characters long.");
        password.focus();
        event.preventDefault();
        return false;
    }

    if (phone && phone.value.trim() && !/^\d{10}$/.test(phone.value.replace(/[\s-]/g, ''))) {
        alert("Please enter a valid 10-digit phone number.");
        phone.focus();
        event.preventDefault();
        return false;
    }

    return true;
}

function validateLogin(event) {
    const form = event.target;
    const email = form.querySelector('input[type="email"]');
    const password = form.querySelector('input[type="password"]');

    if (email && !email.value.trim()) {
        alert("Please enter your email.");
        email.focus();
        event.preventDefault();
        return false;
    }

    if (password && !password.value) {
        alert("Please enter your password.");
        password.focus();
        event.preventDefault();
        return false;
    }

    return true;
}

document.addEventListener("DOMContentLoaded", () => {
    // Attach to registration forms
    const regForm = document.querySelector('form[action*="registration"], .container form');
    if (regForm && document.title.toLowerCase().includes('registration')) {
        regForm.addEventListener('submit', validateRegistration);
    }

    // Attach to login form
    const loginForm = document.querySelector('.container form');
    if (loginForm && document.title.toLowerCase().includes('login')) {
        loginForm.addEventListener('submit', validateLogin);
    }
});
