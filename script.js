const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Résumé request button: builds the mailto from data attributes so the address isn't plain text in the HTML.
const ask = document.getElementById('resume-request');
if (ask) {
  const { user, domain, subject } = ask.dataset;
  ask.href = 'mailto:' + user + '@' + domain + '?subject=' + encodeURIComponent(subject);
}
