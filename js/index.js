// Mobile Navigation
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
const hamburger = document.querySelector('.hamburger');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
    hamburger.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && !e.target.closest('.nav-toggle')) {
      navList.classList.remove('active');
      hamburger.classList.remove('active');
      document.body.classList.remove('no-scroll');
    }
  });
  document.querySelector('.nav-toggle').addEventListener('click', function () {
    this.classList.toggle('active');
  });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  if (question) {
    question.addEventListener('click', () => {
      // Close all other items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.querySelector('.faq-answer').classList.remove('open');
        }
      });

      // Toggle current item
      answer.classList.toggle('open');
    });
  }
});

// Testimonial Slider
const testimonialSlider = document.querySelector('.testimonial-slider');
if (testimonialSlider) {
  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelector('.testimonial-dots');
  const prevBtn = document.querySelector('.prev-testimonial');
  const nextBtn = document.querySelector('.next-testimonial');
  let currentIndex = 0;

  // Create dots
  testimonials.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(index));
    dots.appendChild(dot);
  });

  const allDots = document.querySelectorAll('.testimonial-dots .dot');

  function updateTestimonial() {
    testimonials.forEach((testimonial, index) => {
      testimonial.classList.toggle('active', index === currentIndex);
    });

    allDots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }

  function goToTestimonial(index) {
    currentIndex = index;
    updateTestimonial();
  }

  function nextTestimonial() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateTestimonial();
  }

  function prevTestimonial() {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
  }

  prevBtn.addEventListener('click', prevTestimonial);
  nextBtn.addEventListener('click', nextTestimonial);

  // Auto-rotate testimonials
  let testimonialInterval = setInterval(nextTestimonial, 5000);

  // Pause on hover

  testimonialSlider.addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
  });

  testimonialSlider.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(nextTestimonial, 5000);
  });
}

// Service Category Tabs
const categoryBtns = document.querySelectorAll('.category-btn');
const categoryContents = document.querySelectorAll('.category-content');

categoryBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    // Remove active class from all buttons and contents
    categoryBtns.forEach((btn) => btn.classList.remove('active'));
    categoryContents.forEach((content) => content.classList.remove('active'));

    // Add active class to clicked button and corresponding content
    btn.classList.add('active');
    categoryContents[index].classList.add('active');
  });
});

// Material Tabs (Pricing Page)
const materialBtns = document.querySelectorAll('.tab-btn');
const materialContents = document.querySelectorAll('.tab-content');

if (materialBtns.length) {
  materialBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons and contents
      materialBtns.forEach((btn) => btn.classList.remove('active'));
      materialContents.forEach((content) => content.classList.remove('active'));

      // Add active class to clicked button and corresponding content
      btn.classList.add('active');
      materialContents[index].classList.add('active');
    });
  });
}

// Highlight Tabs (Services Page)
const highlightBtns = document.querySelectorAll('.highlight-btn');
const highlightContents = document.querySelectorAll('.highlight-content');

if (highlightBtns.length) {
  highlightBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons and contents
      highlightBtns.forEach((btn) => btn.classList.remove('active'));
      highlightContents.forEach((content) => content.classList.remove('active'));

      // Add active class to clicked button and corresponding content
      btn.classList.add('active');
      highlightContents[index].classList.add('active');
    });
  });
}

// Scroll Animations
const animateOnScroll = () => {
  const elements = document.querySelectorAll('.fade-in-up');

  elements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementPosition < windowHeight - 100) {
      element.classList.add('animate');
    }
  });
};

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
  animateOnScroll();
});
