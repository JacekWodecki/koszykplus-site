'use strict';

const pl = navigator.language.toLowerCase().startsWith('pl');
const copy = document.getElementById('copy');
const instructions = document.getElementById('instructions');
const status = document.getElementById('status');
if (!pl) {
  document.documentElement.lang = 'en';
  document.title = 'Join a list · Basket+';
  document.getElementById('title').textContent = 'Shared list invitation';
  instructions.textContent = 'In a version of Basket+ that supports shared lists, choose the option to join a list and paste the full invitation link.';
  document.getElementById('privacy').textContent = 'Privacy policy';
  copy.textContent = 'Copy invitation';
}

const invitation = /^#v1\.[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}\.[A-Za-z0-9_-]{43}\.[A-Za-z0-9_-]{43}$/;
if (!invitation.test(location.hash)) {
  instructions.textContent = pl ? 'Poproś osobę udostępniającą listę o pełny link z zaproszeniem.' : 'Ask the person sharing the list for the full invitation link.';
} else if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname + location.hash);
      status.textContent = pl ? 'Skopiowano. Wklej link w Basket+.' : 'Copied. Paste the invitation in Basket+.';
    } catch {
      status.textContent = pl ? 'Skopiuj pełny link z otrzymanej wiadomości.' : 'Copy the full invitation from the original message.';
    }
  });
}
