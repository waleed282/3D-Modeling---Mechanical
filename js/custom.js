// Mobile Navigation Drawer Toggle
document.addEventListener('DOMContentLoaded', () => {
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const openDrawer = () => {
    if (mobileNavDrawer && mobileNavToggle) {
      mobileNavDrawer.classList.add('active');
      mobileNavToggle.setAttribute('aria-expanded', 'true');
      mobileNavDrawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('mobile-nav-open');
    }
  };

  const closeDrawer = () => {
    if (mobileNavDrawer && mobileNavToggle) {
      mobileNavDrawer.classList.remove('active');
      mobileNavToggle.setAttribute('aria-expanded', 'false');
      mobileNavDrawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('mobile-nav-open');
    }
  };

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', () => {
      const isOpen = mobileNavDrawer && mobileNavDrawer.classList.contains('active');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeDrawer);
  }

  if (mobileNavOverlay) {
    mobileNavOverlay.addEventListener('click', closeDrawer);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavDrawer && mobileNavDrawer.classList.contains('active')) {
      closeDrawer();
    }
  });

  // Handle window resize from mobile to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 992 && mobileNavDrawer && mobileNavDrawer.classList.contains('active')) {
      closeDrawer();
    }
  });
});

// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 300; // lower = faster

const animateCounters = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.innerText.replace(/[0-9.,]/g, '').trim(); // get any text (TH, +, etc.)
    
    let count = 0;
    const inc = target / speed;

    const updateCount = () => {
      if (count < target) {
        count += inc;
        counter.innerText = Math.ceil(count).toLocaleString() + (suffix ? ' ' + suffix : '');
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target.toLocaleString() + (suffix ? ' ' + suffix : '');
      }
    };

    updateCount();
  });
};

// Counter trigger when visible
const counterSection = document.querySelector('.counter-section');
if (counterSection && counters.length > 0) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  }, { threshold: 0.2 });

  observer.observe(counterSection);
}

// Swiper Testimonials Slider
if (document.querySelector('.mySwiper')) {
  var swiper = new Swiper('.mySwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    grabCursor: true,
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },
    breakpoints: {
      576: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
      1200: {
        slidesPerView: 4,
        spaceBetween: 30,
      },
    },
  });
}
