const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target); 
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));




const navLinks = Array.from(document.querySelectorAll('.side-nav a'));
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function setActive(id) {
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
  });
}

const inBand = new Set();

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      inBand.add(entry.target);
    } else {
      inBand.delete(entry.target);
    }
  });

  if (inBand.size > 0) {
    
    const current = Array.from(inBand).sort(
      (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top
    )[0];
    setActive(current.id);
  }
}, { threshold: 0, rootMargin: '-100px 0px -60% 0px' });

sections.forEach(section => navObserver.observe(section));


window.addEventListener('scroll', () => {
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
  if (atBottom && sections.length) {
    setActive(sections[sections.length - 1].id);
  }
}, { passive: true });