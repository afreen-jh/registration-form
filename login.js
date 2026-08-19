document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const loginPassword = document.getElementById('login-password');
  const toggleLoginPassword = document.getElementById('toggleLoginPassword');

  // 1. Toggle Password Visibility
  toggleLoginPassword.addEventListener('click', () => {
    const isPassword = loginPassword.getAttribute('type') === 'password';
    
    loginPassword.setAttribute('type', isPassword ? 'text' : 'password');
    toggleLoginPassword.classList.toggle('fa-eye');
    toggleLoginPassword.classList.toggle('fa-eye-slash');
  });

  // 2. Login Submit Handler -> Redirects to Dashboard
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('login-email').value;

    alert(`Welcome back!\n\nLogging in as ${email}...`);
    
    // Redirect to Dashboard
    window.location.href = 'dashboard.html';
  });
});