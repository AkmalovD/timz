// Swiper

const mySlider = new Splide('#mySlider', {
    type: 'loop',
    speed: 1000,
    pagination: false
})

const secondSlider = new Splide('#secondSlider', {
    type: 'loop',
    perPage: 3,
    gap: 70,
    pagination: false,
    arrows: false
})

const thirdSlider = new Splide('#thirdSlider', {
    type: 'loop',
    perPge: 3,
    focus: 'center',
    trimSpace: false,
    gap: 1,
    arrows: false, 
    pagination: false
})

mySlider.mount()
secondSlider.mount()
thirdSlider.mount()

// Accordion-teachers
const teacherItems = document.querySelectorAll('.section-teachers__item');

teacherItems.forEach(item => {
  const btn = item.querySelector('.section-teachers__item-btn');

  btn.addEventListener('click', () => {
    teacherItems.forEach(el => {
      if (el !== item) {
        el.classList.remove('active');
        el.querySelector('.section-teachers__item-btn')?.classList.remove('rotate');
      }
    });
    
    item.classList.toggle('active');
    btn.classList.toggle('rotate');
  });
});

// Contact-form
const closeOpen = document.querySelector('.contacts-item-content-right');
const contactBtn = document.querySelector('.contact-btn')
const info = document.querySelector('.contacts-item-content-left')
let isHidden = false

function hide() {
  info.style.transition = 'oppacity 0.25 ease'
  closeOpen.style.opacity = 0
  info.style.transition = 'transform 0.25s ease'
  info.style.transform = 'translateX(600px)'
}

function unHide() {
  info.style.transform = 'translateX(0px)'

}

function appear() {
  closeOpen.style.opacity = 1
}

contactBtn.addEventListener('click', () => {
    if (isHidden == false) {
      hide()
      isHidden = true
    } else  {
      unHide()
      setTimeout(() => {
        appear()
      }, 250);
      isHidden = false
    }
})





