function startCounter(id, start, end, speed) {

  let count = start;

  let interval = setInterval(() => {

    if (count < end) {
      count++;
      document.getElementById(id).innerText = count;
    } else {
      clearInterval(interval);
    }

  }, speed);
}

startCounter("counter1", 120, 134, 60);
startCounter("counter2", 286, 299, 60);
startCounter("counter3", 671, 684, 60);
startCounter("counter4", 929, 941, 60);

// second js

$('.owl-slider-1').owlCarousel({
  loop: true,
  margin: 10,
  autoplay: true,
  autoplayTimeout: 2000,
  smartSpeed: 1000, // smooth slow movement
  autoplayHoverPause: false,

  responsive: {
    0: {
      items: 1.5
    },
    600: {
      items: 3
    },
    1000: {
      items: 4
    }
  }
});
$('.owl-slider-2 ').owlCarousel({
  loop: true,
  margin: 10,
  autoplay: true,
  autoplayTimeout: 3000,
  smartSpeed: 3000, // smooth slow movement
  autoplayHoverPause: false,
  items: 1
});
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
});
AOS.init();