$(document).ready(function() {




    $(window).scroll(function() {
        if ($(".header-wrapper").offset().top > 160) {
            $(".header-wrapper").addClass("fixed-header");
        } else {
            $(".header-wrapper").removeClass("fixed-header");
        }
    });




    $('.owl-carousel').owlCarousel({
        loop: true,
        margin: 0,
		animateOut: 'fadeOut',
        autoplay: true,
        autoplayTimeout: 3000,
        nav: true,
        navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 1
            },
            1000: {
                items: 1
            }
        }
    });
	
	
});


$(document).ready(function () {
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) {
      $('#back-top').fadeIn();
    } else {
      $('#back-top').fadeOut();
    }
  });

  $('#back-top').click(function () {
    $("html, body").animate({
      scrollTop: 0
    }, 1000);
      return false;
  });

	
	    $("#back-top > a").on('click', function(event) {
      if (this.hash !== "") {
        event.preventDefault();
    var hash = this.hash;
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){
        window.location.hash = hash;
      });
    }
  });
	
	
	
});