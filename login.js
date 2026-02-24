const API_BASE_URL = 'http://localhost:5000/api';

const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('login-btn');
const messageEl = document.getElementById('login-message');
const registerLink = document.getElementById('register-link');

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
  registerLink.href = `/register?next=${encodeURIComponent(getNextPage())}`;
}

function showStatusFromQuery() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('registered') === '1') {
    setMessage('Account created. Please login.', 'success');
  }
}

function validateInputs(email, password) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  if (!password || password.length < 4) {
    return 'Please enter a valid password';
  }
  return null;
}

async function submitLogin(email, password) {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();
  return { ok: response.ok, data };
}

initializeThemeSync();
configureLinks();
showStatusFromQuery();

const existingUser = localStorage.getItem('tohfahUser');
const existingToken = localStorage.getItem('tohfahSessionToken');
if (existingUser && existingToken) {
  window.location.replace(`/#${getNextPage()}`);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  const validationError = validateInputs(email, password);
  if (validationError) {
    setMessage(validationError, 'error');
    return;
  }

  loginBtn.disabled = true;
  setMessage('Verifying credentials...');

  try {
    const { ok, data } = await submitLogin(email, password);

    if (!ok || !data.success || !data.user || !data.session_token) {
      setMessage(data.message || 'Invalid email or password', 'error');
      loginBtn.disabled = false;
      return;
    }

    localStorage.setItem('tohfahUser', JSON.stringify(data.user));
    localStorage.setItem('tohfahSessionToken', data.session_token);
    setMessage('Login successful. Redirecting...', 'success');

    const nextPage = getNextPage();
    setTimeout(() => {
      window.location.replace(`/#${nextPage}`);
    }, 500);
  } catch (error) {
    setMessage('Unable to login right now. Please try again.', 'error');
    loginBtn.disabled = false;
  }
});
