const form = document.getElementById('signupForm');
const errorMessage = document.getElementById('error');
const successMessage = document.getElementById('success');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const submitButton = document.getElementById('submit');


form.addEventListener('submit', function(e){
    e.preventDefault();

    const username = username.value.trim();
    const email = email.value.trim();
    const password = password.value.trim();

    errorMessage.textContent = '';
    successMessage.textContent = '';

    if(username === '' || email === '' || password === ''){
        errorMessage.textContent = 'All fields are required.';
        return;
    }

    if(!email.includes('@') || !email.includes('.')){
        errorMessage.textContent = 'Please enter a valid email address.';
        return;
    }

    if(password.length < 6){
        errorMessage.textContent = 'Password must be at least 6 characters long.';
        return;
    }

    successMessage.textContent = 'Form submitted successfully!';
    successMessage.style.color = 'green';
});

password.addEventListener('input', function(){
    if(password.value.length < 6){
        errorMessage.textContent = 'Password must be at least 6 characters long.';
    } else {
        errorMessage.textContent = '';
    }
});

submitButton.addEventListener('click', function(){
    if(username.value.trim() === '' || email.value.trim() === '' || password.value.trim() === ''){
        errorMessage.textContent = 'All fields are required.';
    } else {
        successMessage.textContent = 'Form submitted successfully!';
        successMessage.style.color = 'green';
        username.value = '';
        email.value = '';
        password.value = '';
    }
});