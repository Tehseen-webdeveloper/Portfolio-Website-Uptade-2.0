window.addEventListener('DOMContentLoaded', () => {
  // ====== Skill Bars Animation ======
  const skills = [
    { className: 'html', percent: 98 },
    { className: 'css', percent: 90 },
    { className: 'bootstrap', percent: 80 },
    { className: 'javascript', percent: 70 },
    { className: 'react', percent: 60 },
    { className: 'firebase', percent: 50 },
    { className: 'nodejs', percent: 40 },
    { className: 'express', percent: 35 },
    { className: 'php', percent: 50 },
  ];

  skills.forEach(skill => {
    const element = document.querySelector(`.skill-per.${skill.className}`);
    if (element) {
      const tooltip = element.querySelector('.tooltip');
      element.style.transition = 'width 1.2s ease';
      setTimeout(() => {
        element.style.width = skill.percent + '%';
        if (tooltip) tooltip.textContent = skill.percent + '%';
      }, 100);
    }
  });

  // ====== Back-to-Top Button ======
  const backToTopBtn = document.getElementById("backToTop");

  // Show button after scrolling 200px
  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      backToTopBtn.style.display = "block";
    } else {
      backToTopBtn.style.display = "none";
    }
  });

  // Scroll to top smoothly
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});


document.addEventListener("mousemove", e => {
  const cursor = document.getElementById("cursor");
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});


// Fireflies setup
const firefliesContainer = document.getElementById('fireflies-container');

// Settings
const totalFirefliesHero = 40;  // Hero section dense
const totalFirefliesRest = 20;  // Rest of page subtle

// Function to create fireflies
function createFireflies(total, areaHeight) {
  for(let i = 0; i < total; i++) {
    const firefly = document.createElement('div');
    firefly.className = 'firefly';
    firefly.style.top = Math.random() * areaHeight + 'px';
    firefly.style.left = Math.random() * window.innerWidth + 'px';
    firefly.style.animationDuration = (4 + Math.random() * 4) + 's';
    firefly.style.opacity = 0.3 + Math.random() * 0.7;
    firefliesContainer.appendChild(firefly);
  }
}

// Hero section fireflies
const heroHeight = document.querySelector('.name')?.offsetHeight + 400 || 600;
createFireflies(totalFirefliesHero, heroHeight);

// Rest of the page fireflies
createFireflies(totalFirefliesRest, window.innerHeight);


document.addEventListener("mousemove", e => {
  const cursor = document.getElementById("cursor");
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});
