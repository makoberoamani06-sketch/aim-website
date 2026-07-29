const form = document.getElementById('registrationForm');
const message = document.getElementById('message' );

if (form && message) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!name || !email || !password) {
      message.textContent = 'Please fill in all fields.';
      message.style.color = 'red';
      return;
    }

    if (!email.includes('@')) {
      message.textContent = 'Please enter a valid email address.';
      message.style.color = 'red'; 
      return;    
    }

    message.textContent = 'Registration successful!';
    message.style.color = 'green';
    form.reset();
  });
}
 