import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';

const firebaseConfig = {
  apiKey: 'AIzaSyB_2n8HoOBJHliJ9Q4LvY1jl78F72mWb3M',
  authDomain: 'final-exam-noel-chan.firebaseapp.com',
  projectId: 'final-exam-noel-chan',
  storageBucket: 'final-exam-noel-chan.firebasestorage.app',
  messagingSenderId: '11518694577',
  appId: '1:11518694577:web:a05de3dd0845cda052be90',
  measurementId: 'G-WMHBNM598J',
};

const overlay = document.querySelector('.auth-overlay');
const form = document.querySelector('#auth-form');
const tabs = [...document.querySelectorAll('.auth-tab')];
const title = document.querySelector('#auth-title');
const submit = document.querySelector('.submit-auth');
const nameField = document.querySelector('.name-field');
const password = document.querySelector('input[name="password"]');
const message = document.querySelector('.form-message');
const googleButton = document.querySelector('.social-button');
let mode = 'login';
let auth = null;

const hasFirebaseConfig = ['apiKey', 'authDomain', 'projectId', 'appId']
  .every(key => typeof firebaseConfig[key] === 'string' && firebaseConfig[key].trim());

function setMode(nextMode) {
  mode = nextMode;
  const signup = mode === 'signup';
  tabs.forEach(tab => tab.classList.toggle('active', tab.dataset.mode === mode));
  title.innerHTML = signup ? 'Join the <span>expedition.</span>' : 'Welcome <span>aboard.</span>';
  document.querySelector('.auth-intro').textContent = signup
    ? 'Create your account and find your place among the stars.'
    : 'Your universe is waiting. Sign in to continue your journey.';
  nameField.classList.toggle('hidden', !signup);
  nameField.querySelector('input').required = signup;
  password.autocomplete = signup ? 'new-password' : 'current-password';
  document.querySelector('.forgot').hidden = signup;
  submit.innerHTML = signup ? 'Create account <span>→</span>' : 'Log in <span>→</span>';
  message.textContent = '';
}

function openAuth(nextMode = 'login') {
  setMode(nextMode);
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setTimeout(() => (nextMode === 'signup' ? nameField.querySelector('input') : document.querySelector('input[name="email"]')).focus(), 60);
}

function closeAuth() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function firebaseError(error) {
  const messages = {
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/user-disabled': 'This account has been disabled. Contact support for help.',
    'auth/user-not-found': 'No account was found for that email.',
    'auth/wrong-password': 'That password does not match this account.',
    'auth/invalid-credential': 'The email or password is incorrect.',
    'auth/email-already-in-use': 'An account already exists for that email. Try logging in.',
    'auth/weak-password': 'Choose a stronger password with at least 8 characters.',
    'auth/popup-closed-by-user': 'The Google sign-in window was closed before finishing.',
    'auth/popup-blocked': 'Your browser blocked the sign-in window. Allow popups and try again.',
    'auth/unauthorized-domain': 'This site’s domain is not allowed in Firebase Authentication settings.',
    'auth/network-request-failed': 'Could not reach Firebase. Check your connection and try again.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled for the Firebase project yet.',
  };
  return messages[error.code] || 'Firebase could not complete that request. Please try again.';
}

function requireFirebase() {
  if (auth) return true;
  if (!hasFirebaseConfig) {
    message.textContent = 'Add this project’s Firebase Web app config to main.js to enable sign in.';
    return false;
  }
  try {
    auth = getAuth(initializeApp(firebaseConfig));
    return true;
  } catch (error) {
    message.textContent = 'Firebase setup could not be loaded. Check the config in main.js.';
    return false;
  }
}

function showSuccess(text) {
  message.textContent = text;
  setTimeout(closeAuth, 1100);
}

document.querySelectorAll('[data-auth]').forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  openAuth(button.dataset.auth);
}));
tabs.forEach(tab => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
document.querySelector('.close-auth').addEventListener('click', closeAuth);
overlay.addEventListener('click', event => { if (event.target === overlay) closeAuth(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && overlay.classList.contains('open')) closeAuth(); });

document.querySelector('.show-password').addEventListener('click', event => {
  const button = event.currentTarget;
  const revealing = password.type === 'password';
  password.type = revealing ? 'text' : 'password';
  button.textContent = revealing ? 'Hide' : 'Show';
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity() || !requireFirebase()) return;
  submit.disabled = true;
  message.textContent = 'Connecting to Firebase…';
  const data = new FormData(form);
  const email = String(data.get('email')).trim();
  const pass = String(data.get('password'));
  try {
    if (mode === 'signup') {
      const credential = await createUserWithEmailAndPassword(auth, email, pass);
      const displayName = String(data.get('name')).trim();
      if (displayName) await updateProfile(credential.user, { displayName });
      showSuccess('Account created. Welcome to Noel!');
    } else {
      await signInWithEmailAndPassword(auth, email, pass);
      showSuccess('You’re signed in. Welcome back to Noel!');
    }
    form.reset();
  } catch (error) {
    message.textContent = firebaseError(error);
  } finally {
    submit.disabled = false;
  }
});

document.querySelector('.forgot').addEventListener('click', async event => {
  event.preventDefault();
  const email = String(new FormData(form).get('email') || '').trim();
  if (!email) {
    message.textContent = 'Enter your email address first, then choose Forgot password.';
    document.querySelector('input[name="email"]').focus();
    return;
  }
  if (!requireFirebase()) return;
  try {
    await sendPasswordResetEmail(auth, email);
    message.textContent = 'Password reset instructions are on their way.';
  } catch (error) {
    message.textContent = firebaseError(error);
  }
});

googleButton.addEventListener('click', async () => {
  if (!requireFirebase()) return;
  googleButton.disabled = true;
  message.textContent = 'Opening Google sign in…';
  try {
    await signInWithPopup(auth, new GoogleAuthProvider());
    showSuccess('You’re signed in with Google. Welcome to Noel!');
  } catch (error) {
    message.textContent = firebaseError(error);
  } finally {
    googleButton.disabled = false;
  }
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !expanded);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !nav.classList.contains('open')) return;
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
});

const projectDialog = document.querySelector('.project-dialog');
const projectTitle = document.querySelector('#project-dialog-title');
const projectMeta = document.querySelector('.project-dialog-meta');
const projectDescription = document.querySelector('#project-dialog-description');

function openProjectDialog(card) {
  projectTitle.textContent = card.querySelector('h3').textContent;
  projectMeta.textContent = `${card.querySelector('.project-info p').textContent} · ${card.querySelector('.project-tag').textContent.trim()}`;
  projectDescription.textContent = card.dataset.description;
  projectDialog.showModal();
}

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', event => {
    if (!event.target.closest('a, button')) openProjectDialog(card);
  });
  card.addEventListener('keydown', event => {
    if (event.target !== card || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    openProjectDialog(card);
  });
});

document.querySelectorAll('[data-project-details]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  openProjectDialog(link.closest('.project-card'));
}));

document.querySelector('.project-dialog-close').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', event => {
  if (event.target === projectDialog) projectDialog.close();
});

const canShowCursorTrail = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastSparkleTime = 0;

if (canShowCursorTrail) {
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;

    const now = performance.now();
    if (now - lastSparkleTime < 26) return;
    lastSparkleTime = now;

    const sparkle = document.createElement('span');
    sparkle.className = 'cursor-sparkle';
    sparkle.setAttribute('aria-hidden', 'true');
    sparkle.style.left = `${event.clientX + (Math.random() - 0.5) * 8}px`;
    sparkle.style.top = `${event.clientY + (Math.random() - 0.5) * 8}px`;
    sparkle.style.setProperty('--sparkle-size', `${3 + Math.random() * 4}px`);
    sparkle.style.setProperty('--sparkle-duration', `${480 + Math.random() * 360}ms`);
    sparkle.style.setProperty('--sparkle-color', Math.random() > 0.55 ? '#F0EFE8' : '#D1EF8B');
    document.body.append(sparkle);
    sparkle.addEventListener('animationend', () => sparkle.remove(), { once: true });
  }, { passive: true });
}
