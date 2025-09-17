const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });



  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });





  document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".valor");
    let activated = false;

    function animateCounters() {
      if (activated) return;

      const section = document.getElementById("estadisticas");
      const sectionTop = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (sectionTop < windowHeight - 100) {
        counters.forEach(counter => {
          const target = +counter.getAttribute("data-target");
          let count = 0;
          const increment = target / 60;

          const updateCount = () => {
            count += increment;
            if (count < target) {
              counter.textContent = Math.floor(count) + (target === 100 ? "%" : "+");
              requestAnimationFrame(updateCount);
            } else {
              counter.textContent = target + (target === 100 ? "%" : "+");
            }
          };

          updateCount();
        });

        activated = true;
      }
    }

    window.addEventListener("scroll", animateCounters);
  });