window.addEventListener("load", () => {
      const loader = document.getElementById("loader");
      setTimeout(() => loader.classList.add("hidden"), 500);
    });

    // Add click event to all nav links for splash delay
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault(); // Stop instant navigation
        const href = e.target.getAttribute("href");
        const loader = document.getElementById("loader");
        loader.classList.remove("hidden"); // show logo
        setTimeout(() => {
          window.location.href = href; // redirect after 2s
        }, 2000);
      });
    });
// This is for the home page about to slide in   
    document.addEventListener("scroll", function () {
    const aboutText = document.querySelector(".about-text");
    const rect = aboutText.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Trigger when the element is 3/4 into the viewport
    if (rect.top < windowHeight * 0.75) {
      aboutText.classList.add("visible");
    }
  });

  function handleScrollAnimation() {
    const elements = document.querySelectorAll('.extra-text');

    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // when element enters the viewport
      if (rect.top < windowHeight * 0.8) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', handleScrollAnimation);
  window.addEventListener('load', handleScrollAnimation);

  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => loader.classList.add("hidden"), 500);
  });

  document.addEventListener("DOMContentLoaded", function () {
  
  const elements = document.querySelectorAll(".scroll-animate");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));

});

document.addEventListener("DOMContentLoaded", function () {
  
  const elements = document.querySelectorAll(".scroll-up");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));

});

 /* This code for table Zoom */
window.addEventListener("scroll", function () {
    const table = document.querySelector(".step");
    const pos = table.getBoundingClientRect().top;
    const screen = window.innerHeight;

    if (pos < screen - 100) {
      table.classList.add("show");
    }
  });

// this will zoom the image when i scroll 
  const zoomImg = document.querySelector('.zoo');

  function checkZoom() {
    const rect = zoomImg.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;

    if (inView) {
      zoomImg.style.transform = "scale(1.2)";  // zoom in
    } else {
      zoomImg.style.transform = "scale(1)";    // normal size
    }
  }

  window.addEventListener('scroll', checkZoom);

     // Basic client-side submit handling (prevent default and show a simple confirmation)
    document.getElementById('applicationForm').addEventListener('submit', function(e){
      e.preventDefault();
      // In a real app, you'd collect the form data and send to server via fetch/XHR here.
      alert('Thank you — your application has been submitted (demo).');
      this.reset();
    });