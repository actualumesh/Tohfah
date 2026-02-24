const API_BASE_URL = 'http://localhost:5000/api';

const form = document.getElementById('register-form');
const registerBtn = document.getElementById('register-btn');
const messageEl = document.getElementById('register-message');
const loginLink = document.getElementById('login-link');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');

function getPreferredTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyThemeFromPreference() {
  document.documentElement.classList.toggle('dark', getPreferredTheme() === 'dark');
}

function initializeThemeSync() {
  applyThemeFromPreference();

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handleSystemThemeChange = () => {
    if (!localStorage.getItem('theme')) {
      applyThemeFromPreference();
    }
  };

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', handleSystemThemeChange);
  } else if (typeof mediaQuery.addListener === 'function') {
    mediaQuery.addListener(handleSystemThemeChange);
  }

  window.addEventListener('storage', (event) => {
    if (event.key === 'theme') {
      applyThemeFromPreference();
    }
  });
}

function setMessage(message, type = 'info') {
  messageEl.textContent = message;
  if (type === 'error') {
    messageEl.style.color = '#dc2626';
    return;
  }
  if (type === 'success') {
    messageEl.style.color = '#16a34a';
    return;
  }
  messageEl.style.color = 'var(--text-secondary)';
}

function getNextPage() {
  const next = new URLSearchParams(window.location.search).get('next');
  const valid = new Set(['home', 'gifts', 'occasions', 'orders']);
  return valid.has(next) ? next : 'home';
}

function configureLinks() {
  loginLink.href = `/login?next=${encodeURIComponent(getNextPage())}`;
}

function validateRegisterInput({ name, email, phone, password, confirmPassword }) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || name.trim().length < 2) {
    return 'Please enter your name';
  }
  if (!email || !emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  if (!/^\d{10}$/.test(phone)) {
    return 'Please enter a valid 10-digit phone number';
  }
  if (!password || password.length < 4) {
    return 'Password must be at least 4 characters';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return null;
}

async function submitRegister(payload) {
  const response = await fetch(`${API_BASE_URL}/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  return { ok: response.ok, data };
}

initializeThemeSync();
configureLinks();

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim().toLowerCase(),
    phone: phoneInput.value.trim(),
    password: passwordInput.value
  };

  const validationError = validateRegisterInput({
    ...payload,
    confirmPassword: confirmPasswordInput.value
  });

  if (validationError) {
    setMessage(validationError, 'error');
    return;
  }

  registerBtn.disabled = true;
  setMessage('Creating account...');

  try {
    const { ok, data } = await submitRegister(payload);
    if (!ok || !data.success) {
      setMessage(data.message || 'Failed to create account', 'error');
      registerBtn.disabled = false;
      return;
    }

    setMessage('Account created. Redirecting to login...', 'success');
    const next = encodeURIComponent(getNextPage());
    setTimeout(() => {
      window.location.replace(`/login?registered=1&next=${next}`);
    }, 700);
  } catch (error) {
    setMessage('Unable to register right now. Please try again.', 'error');
    registerBtn.disabled = false;
  }
});
