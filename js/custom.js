const counters = document.querySelectorAll('.counter');
const speed = 300; // lower = faster

const animateCounters = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.innerText.replace(/[0-9.,]/g, ''); // get any text (TH, +, etc.)
    
    let count = 0; // start from 0
    const inc = target / speed;

    const updateCount = () => {
      if (count < target) {
        count += inc;
        counter.innerText = Math.ceil(count).toLocaleString() + suffix;
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target.toLocaleString() + suffix;
      }
    };

    updateCount();
  });
};

// trigger when visible
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  });
});

observer.observe(document.querySelector('.counter-section'));


 var swiper = new Swiper(".mySwiper", {
        slidesPerView: 4,
        spaceBetween: 30,
        grabCursor: true,
        loop: true,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        breakpoints: {
          1200: { slidesPerView: 4 },
          992: { slidesPerView: 3 },
          768: { slidesPerView: 2 },
          576: { slidesPerView: 1 },
        },
      });


