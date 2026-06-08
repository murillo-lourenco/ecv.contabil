$(document).ready(function() {
    $('#mobile_btn').on('click', function() {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    })
    
    const section = $('section');
    const navItems = $ ('.nav-item');

    $(window).on('scroll', function () {
      const header = $('header');
      const scrollPosition = $(window).scrollTop() - header.outerHeight();

      let activeSectionIndex = 0;

      if (scrollPosition <= 0) {
        header.css('box-shadow', 'none');
      } else {
        header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1');
      }

      section.each(function(i) {
        const section = $(this);
        const sectionTop = section.offset().top - 96;
        const sectionBottom = sectionTop + section.outerHeight();

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          activeSectionIndex = i;
          return false;
        }
      })

      navItems.removeClass('active')
      $(navItems[activeSectionIndex]).addClass('');
    });
      });

const accordion = document.querySelectorAll('.accordion');

accordion.forEach(accordion => {
  accordion.addEventListener('click', () => {
    const body = accordion.querySelector('.accordion-body');
    body.classList.toggle('active');
  });
});

$ (window).on('scroll', function (){
});

ScrollReveal().reveal('#cta', {
  origin: 'left',
  duration: 2000,
  distance:'20%'
});

ScrollReveal().reveal('#banner', {
  origin: 'bottom',
  duration: 2000,
  distance:'20%'
});

ScrollReveal().reveal('#sobre', {
  origin: 'bottom',
  duration: 2000,
  distance:'20%'
});

ScrollReveal().reveal('.diferenciais', {
  origin: 'bottom',
  duration: 2000,
  distance:'20%'
});

ScrollReveal().reveal('#trabalhos', {
  origin: 'bottom',
  duration: 1000,
  distance:'20%'
});

ScrollReveal().reveal('#contato', {
  origin: 'bottom',
  duration: 2000,
  distance:'20%'
});
 
