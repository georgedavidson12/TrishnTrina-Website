// Information page: the password form that hides the downloads.
//
// This only hides the list of files on the page. It is not real security:
// anyone who has the direct link to a file can still download it.

// The password is not written here, only its SHA-256 "hash" (a scrambled version).
// To change the password, search for "SHA-256 generator", enter the new password
// in small letters, and paste the result here.
const PASSWORD_HASH = '1865e4f9be9639fc76d7d4da8ee25eaa7421f6837accb67516937e69469ea7e4';

const form = document.getElementById('password-form');
const input = document.getElementById('password-input');
const errorMessage = document.getElementById('password-error');
const downloadsList = document.getElementById('downloads-list');

// Ignore capital letters, spaces at either end and invisible characters,
// because phone keyboards often add them
function tidyPassword(text) {
  return text
    .normalize('NFKC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .toLowerCase();
}

form.addEventListener('submit', event => {
  event.preventDefault(); // stop the page reloading

  // sha256 comes from js/sha256.js
  const isCorrect = sha256(tidyPassword(input.value)) === PASSWORD_HASH;

  input.classList.toggle('has-error', !isCorrect);
  errorMessage.hidden = isCorrect;
  form.hidden = isCorrect;
  downloadsList.hidden = !isCorrect;
});
