// HERO SLIDES
let slides = document.querySelectorAll(".slide");
let current = 0;
setInterval(() => {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}, 5000);
/* HERO PHOTO SLIDESHOW */
const slides = document.querySelectorAll(".hero .slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentSlide = 0;

function showSlide(index) {
  slides.forEach(s => s.classList.remove("active"));
  slides[index].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

/* Auto slide */
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

// COUNTERS (trigger on scroll)
const counters = document.querySelectorAll(".counter");
const statsSection = document.querySelector(".stats");
let started = false;

window.addEventListener("scroll", () => {
  if(window.scrollY >= statsSection.offsetTop - window.innerHeight/2 && !started){
    counters.forEach(counter => {
      const update = () => {
        const target = +counter.getAttribute("data-target");
        const c = +counter.innerText;
        const inc = target / 100;
        if(c < target){ counter.innerText = Math.ceil(c + inc); setTimeout(update, 20); }
        else counter.innerText = target;
      }
      update();
    });
    started = true;
  }
});

// TESTIMONIAL ROTATION
const testimonials = [
  "The school has transformed my child's confidence and academic performance.",
  "Excellent teachers and modern learning environment.",
  "The parent portal keeps us connected and informed."
];
let t = 0;
setInterval(() => {
  t = (t + 1) % testimonials.length;
  document.getElementById("testimonialBox").textContent = testimonials[t];
}, 6000);

// ANNOUNCEMENTS SCROLL
const track = document.getElementById("announceTrack");
setInterval(() => {
  track.scrollBy({left: 300, behavior:'smooth'});
  if(track.scrollLeft + track.clientWidth >= track.scrollWidth) track.scrollLeft = 0;
}, 4000);
// admissions.html
document.getElementById('school').value = localStorage.getItem('selectedSchool') || '';
// in schools.html
const schoolCards = document.querySelectorAll('.school-card');
schoolCards.forEach(card => {
  card.addEventListener('click', (e) => {
    localStorage.setItem('selectedSchool', card.textContent);
  });
});

