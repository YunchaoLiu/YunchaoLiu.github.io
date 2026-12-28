;(function () {

	'use strict';



	var isMobile = {
		Android: function() {
			return navigator.userAgent.match(/Android/i);
		},
			BlackBerry: function() {
			return navigator.userAgent.match(/BlackBerry/i);
		},
			iOS: function() {
			return navigator.userAgent.match(/iPhone|iPad|iPod/i);
		},
			Opera: function() {
			return navigator.userAgent.match(/Opera Mini/i);
		},
			Windows: function() {
			return navigator.userAgent.match(/IEMobile/i);
		},
			any: function() {
			return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
		}
	};

	var fullHeight = function() {

		if ( !isMobile.any() ) {
			$('.js-fullheight').css('height', $(window).height());
			$(window).resize(function(){
				$('.js-fullheight').css('height', $(window).height());
			});
		}

	};


	var counter = function() {
		$('.js-counter').countTo({
			 formatter: function (value, options) {
	      return value.toFixed(options.decimals);
	    },
		});
	};


	var counterWayPoint = function() {
		if ($('#colorlib-counter').length > 0 ) {
			$('#colorlib-counter').waypoint( function( direction ) {

				if( direction === 'down' && !$(this.element).hasClass('animated') ) {
					setTimeout( counter , 400);
					$(this.element).addClass('animated');
				}
			} , { offset: '90%' } );
		}
	};

	// Animations
	var contentWayPoint = function() {
		var i = 0;
		$('.animate-box').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('animated') ) {

				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .animate-box.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight animated');
							} else {
								el.addClass('fadeInUp animated');
							}

							el.removeClass('item-animate');
						},  k * 200, 'easeInOutExpo' );
					});

				}, 100);

			}

		} , { offset: '85%' } );
	};


	// One state owns the mobile drawer; Bootstrap collapse must not toggle its height.
	var setDrawer = function(open) {
		var mobile = window.matchMedia('(max-width: 991px)').matches;
		open = mobile && open;
		$('body').toggleClass('offcanvas', open);
		$('.js-colorlib-nav-toggle').toggleClass('active', open)
			.attr('aria-expanded', String(open))
			.attr('aria-label', open ? 'Close navigation' : 'Open navigation');
	};

	var burgerMenu = function() {
		$('.js-colorlib-nav-toggle').on('click', function(event) {
			event.preventDefault();
			setDrawer(!$('body').hasClass('offcanvas'));
		}).on('keydown', function(event) {
			if (event.key === ' ') { event.preventDefault(); $(this).trigger('click'); }
		});
		$(document).on('keydown', function(event) {
			if (event.key === 'Escape' && $('body').hasClass('offcanvas')) {
				setDrawer(false); $('.js-colorlib-nav-toggle').focus();
			}
		});
		$(window).on('resize', function() {
			if (!window.matchMedia('(max-width: 991px)').matches) { setDrawer(false); }
		});
	};

	var mobileMenuOutsideClick = function() {
		$(document).click(function(e) {
			var container = $('#colorlib-aside, .js-colorlib-nav-toggle');
			if (!container.is(e.target) && container.has(e.target).length === 0 && $('body').hasClass('offcanvas')) {
				setDrawer(false);
			}
		});
		$(window).scroll(function() {
			if ($('body').hasClass('offcanvas')) { setDrawer(false); }
		});
	};

	var clickMenu = function() {
		$('#navbar a[data-nav-section]').click(function(event) {
			var section = $(this).data('nav-section');
			var target = $('[data-section="' + section + '"]');
			if (target.length) {
				setDrawer(false);
				$('html, body').animate({ scrollTop: target.offset().top - 55 }, 500);
			}
			event.preventDefault();
			return false;
		});
	};

	// Reflect scrolling in navigation
	var navActive = function(section) {

		var $el = $('#navbar > ul');
		$el.find('li').removeClass('active');
		$el.each(function(){
			$(this).find('a[data-nav-section="'+section+'"]').closest('li').addClass('active');
		});

	};

	var navigationSection = function() {

		var $section = $('section[data-section]');

		$section.waypoint(function(direction) {

		  	if (direction === 'down') {
		    	navActive($(this.element).data('section'));
		  	}
		}, {
	  		offset: '150px'
		});

		$section.waypoint(function(direction) {
		  	if (direction === 'up') {
		    	navActive($(this.element).data('section'));
		  	}
		}, {
		  	offset: function() { return -$(this.element).height() + 155; }
		});

	};






	var sliderMain = function() {

	  	$('#colorlib-hero .flexslider').flexslider({
			animation: "fade",
			slideshowSpeed: 5000,
			directionNav: true,
			start: function(){
				setTimeout(function(){
					$('.slider-text').removeClass('animated fadeInUp');
					$('.flex-active-slide').find('.slider-text').addClass('animated fadeInUp');
				}, 500);
			},
			before: function(){
				setTimeout(function(){
					$('.slider-text').removeClass('animated fadeInUp');
					$('.flex-active-slide').find('.slider-text').addClass('animated fadeInUp');
				}, 500);
			}

	  	});

	};

	var stickyFunction = function() {
		if (!$("#sticky_item").length || typeof $.fn.stick_in_parent !== 'function') return;

		var h = $('.image-content').outerHeight();

		if ($(window).width() <= 992 ) {
			$("#sticky_item").trigger("sticky_kit:detach");
		} else {
			$('.sticky-parent').removeClass('stick-detach');
			$("#sticky_item").trigger("sticky_kit:detach");
			$("#sticky_item").trigger("sticky_kit:unstick");
		}

		$(window).resize(function(){
			var h = $('.image-content').outerHeight();
			$('.sticky-parent').css('height', h);


			if ($(window).width() <= 992 ) {
				$("#sticky_item").trigger("sticky_kit:detach");
			} else {
				$('.sticky-parent').removeClass('stick-detach');
				$("#sticky_item").trigger("sticky_kit:detach");
				$("#sticky_item").trigger("sticky_kit:unstick");

				$("#sticky_item").stick_in_parent();
			}




		});

		$('.sticky-parent').css('height', h);

		$("#sticky_item").stick_in_parent();

	};

	var owlCrouselFeatureSlide = function() {
		$('.owl-carousel').owlCarousel({
			animateOut: 'fadeOut',
		   animateIn: 'fadeIn',
		   autoplay: true,
		   loop:true,
		   margin:0,
		   nav:true,
		   dots: false,
		   autoHeight: true,
		   items: 1,
		   navText: [
		      "<i class='icon-arrow-left3 owl-direction'></i>",
		      "<i class='icon-arrow-right3 owl-direction'></i>"
	     	]
		})
	};

	// Document on load.
	$(function(){
		fullHeight();
		counter();
		counterWayPoint();
		contentWayPoint();
		burgerMenu();

		clickMenu();
		// navActive();
		navigationSection();
		// windowScroll();


		mobileMenuOutsideClick();
		sliderMain();
		stickyFunction();
		owlCrouselFeatureSlide();
	});


}());


/* Full photo viewer, home gallery only; no new network dependencies. */
(function () {
  'use strict';
  function initHomePhotos() {
    var photos = document.querySelectorAll('#colorlib-main section[data-section="gallery"] .photo-grid img.gallery-image');
    if (!photos.length || document.getElementById('home-photo-viewer')) return;
    var viewer = document.createElement('dialog');
    if (typeof viewer.showModal !== 'function') return;
    viewer.id = 'home-photo-viewer';
    viewer.setAttribute('aria-label', 'Enlarged photo');
    var large = document.createElement('img');
    large.className = 'home-photo-large';
    large.alt = '';
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'home-photo-close';
    close.setAttribute('aria-label', 'Close enlarged photo');
    close.textContent = '\u00d7';
    viewer.appendChild(large);
    viewer.appendChild(close);
    document.body.appendChild(viewer);
    var activeTrigger = null;
    function dismiss() {
      if (viewer.open) viewer.close();
    }
    viewer.addEventListener('click', dismiss);
    viewer.addEventListener('cancel', function (event) {
      event.preventDefault();
      dismiss();
    });
    viewer.addEventListener('close', function () {
      document.documentElement.classList.remove('home-photo-viewing');
      large.removeAttribute('src');
      if (activeTrigger) activeTrigger.focus({preventScroll:true});
      activeTrigger = null;
    });
    Array.prototype.forEach.call(photos, function (photo) {
      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'home-photo-trigger';
      trigger.setAttribute('aria-label', 'Enlarge photo: ' + photo.alt);
      photo.parentNode.insertBefore(trigger, photo);
      trigger.appendChild(photo);
      trigger.addEventListener('click', function () {
        activeTrigger = trigger;
        large.alt = photo.alt;
        large.src = photo.currentSrc || photo.src;
        document.documentElement.classList.add('home-photo-viewing');
        viewer.showModal();
        close.focus({preventScroll:true});
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomePhotos, {once:true});
  } else {
    initHomePhotos();
  }
})();

