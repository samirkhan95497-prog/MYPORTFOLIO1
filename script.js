// ===== Burger Menu Toggle =====
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('nav ul');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// ===== Smooth Scroll =====
const links = document.querySelectorAll('nav ul li a');

for (const link of links) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });

    // Close mobile menu after click
    if(navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
    }
  });
}
// ===== Vertical Navbar Burger Toggle =====
const verticalNav = document.querySelector('.vertical-nav');
const burger = document.querySelector('.vertical-nav .burger');

burger.addEventListener('click', () => {
  verticalNav.classList.toggle('active');
});
