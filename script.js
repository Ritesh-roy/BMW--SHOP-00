
//   <script data-cfasync="false" src="/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js"></script><script>
    // Initialize animations on scroll
    function initAnimations() {
      const animatedElements = document.querySelectorAll('.card, .showcase, .model-card, .reason-card');
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      }, { threshold: 0.1 });
      
      animatedElements.forEach(el => observer.observe(el));
    }

    // Initialize carousels
    function initCarousels() {
      // Review carousel
      const reviews = document.querySelectorAll('.review');
      let currentReview = 0;
      
      function showReview(index) {
        reviews.forEach(review => review.classList.remove('active'));
        reviews[index].classList.add('active');
      }
      
      function nextReview() {
        currentReview = (currentReview + 1) % reviews.length;
        showReview(currentReview);
      }
      
      // Auto-advance reviews every 5 seconds
      setInterval(nextReview, 5000);
    }

    // Initialize scroll to top button
    function initScrollToTop() {
      const scrollButton = document.querySelector('.scroll-to-top');
      
      window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
          scrollButton.classList.add('visible');
        } else {
          scrollButton.classList.remove('visible');
        }
      });
      
      scrollButton.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }

    // Initialize mobile menu
    function initMobileMenu() {
      const menuToggle = document.querySelector('.menu-toggle');
      const navLinks = document.querySelector('.nav-links');
      
      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
      });
      
      // Close menu when clicking on a link
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('active');
        });
      });
    }

    // Initialize everything when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
      initAnimations();
      initCarousels();
      initScrollToTop();
      initMobileMenu();
    });