const links = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('.section');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    sections.forEach(s => s.classList.remove('active'));
    target.classList.add('active');
  });
});

document.addEventListener('contextmenu', e => e.preventDefault());

const myEmail = "dandezehr@gmail.com";
const emailLink = document.getElementById('emailLink');
const parts = myEmail.split("@");
const user = parts[0];
const domain = parts[1];
emailLink.innerHTML = `<a href="mailto:${user}@${domain}">${user}@${domain}</a>`;

