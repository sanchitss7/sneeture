(function ($) {

    "use strict";

    //===== Prealoder

    $(window).on('load', function (event) {
        $('.preloader').delay(500).fadeOut(500);
    });


    //===== Mobile Menu 

    $(".navbar-toggler").on('click', function () {
        $(this).toggleClass('active');
    });

    $(".navbar-nav a").on('click', function () {
        $(".navbar-toggler").removeClass('active');
    });


    //===== close navbar-collapse when a  clicked

    $(".navbar-nav a").on('click', function () {
        $(".navbar-collapse").removeClass("show");
    });


    //===== Sticky

    $(window).on('scroll', function (event) {
        var scroll = $(window).scrollTop();
        if (scroll < 10) {
            $(".navigation").removeClass("sticky");
        } else {
            $(".navigation").addClass("sticky");
        }
    });


    //===== Section Menu Active

    var scrollLink = $('.page-scroll');
    // Active link switching
    $(window).scroll(function () {
        var scrollbarLocation = $(this).scrollTop();

        scrollLink.each(function () {

            var sectionOffset = $(this.hash).offset().top - 73;

            if (sectionOffset <= scrollbarLocation) {
                $(this).parent().addClass('active');
                $(this).parent().siblings().removeClass('active');
            }
        });
    });



    // Parallaxmouse js

    function parallaxMouse() {
        if ($('#parallax').length) {
            var scene = document.getElementById('parallax');
            var parallax = new Parallax(scene);
        };
    };
    parallaxMouse();


    //===== Progress Bar

    if ($('.progress-line').length) {
        $('.progress-line').appear(function () {
            var el = $(this);
            var percent = el.data('width');
            $(el).css('width', percent + '%');
        }, { accY: 0 });
    }


    //===== Counter Up

    $('.counter').counterUp({
        delay: 10,
        time: 1600,
    });


    //===== Magnific Popup

    $('.image-popup').magnificPopup({
        type: 'image',
        gallery: {
            enabled: true
        }
    });


    //===== Back to top

    // Show or hide the sticky footer button
    $(window).on('scroll', function (event) {
        if ($(this).scrollTop() > 600) {
            $('.back-to-top').fadeIn(200)
        } else {
            $('.back-to-top').fadeOut(200)
        }
    });


    //Animate the scroll to yop
    $('.back-to-top').on('click', function (event) {
        event.preventDefault();

        $('html, body').animate({
            scrollTop: 0,
        }, 1500);
    });



    $(document).ready(function () {
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

        const priceMap = {
          // INDIA
            "Asia/Kolkata": {
                basic: "₹20,000 - ₹45,000",
                normal: "₹50,000 - ₹90,000",
                standard: "₹1,00,000 - ₹2,00,000",
                silver: "₹1,50,000 - ₹3,50,000",
                gold: "₹3,00,000 - ₹7,00,000",
                platinum: "₹5,00,000 - ₹15,00,000<sup>+</sup>"
            },
            
          // INDIA
            "Asia/Calcutta": {
                basic: "₹20,000 - ₹45,000",
                normal: "₹50,000 - ₹90,000",
                standard: "₹1,00,000 - ₹2,00,000",
                silver: "₹1,50,000 - ₹3,50,000",
                gold: "₹3,00,000 - ₹7,00,000",
                platinum: "₹5,00,000 - ₹15,00,000<sup>+</sup>"
            },

            // UNITED KINGDOM
            "Europe/London": {
                basic: "£700 - £1,200",
                normal: "£1,500 - £2,500",
                standard: "£3,000 - £5,500",
                silver: "£5,000 - £10,000",
                gold: "£8,000 - £18,000",
                platinum: "£18,000 - £50,000<sup>+</sup>"
            },

            // EUROPE
            "Europe/Paris": {
                basic: "€800 - €1,400",
                normal: "€1,800 - €3,000",
                standard: "€3,500 - €6,000",
                silver: "€6,000 - €12,000",
                gold: "€10,000 - €22,000",
                platinum: "€20,000 - €55,000<sup>+</sup>"
            },

            // UNITED STATES
            "America/New_York": {
                basic: "$900 - $1,500",
                normal: "$2,000 - $4,000",
                standard: "$4,000 - $8,000",
                silver: "$7,000 - $15,000",
                gold: "$12,000 - $30,000",
                platinum: "$25,000 - $80,000<sup>+</sup>"
            },

            // CANADA
            "America/Toronto": {
                basic: "C$1,000 - C$1,800",
                normal: "C$2,500 - C$4,500",
                standard: "C$5,000 - C$8,000",
                silver: "C$8,000 - C$15,000",
                gold: "C$15,000 - C$30,000",
                platinum: "C$30,000 - C$85,000<sup>+</sup>"
            },

            // AUSTRALIA
            "Australia/Sydney": {
                basic: "A$1,000 - A$1,800",
                normal: "A$2,500 - A$4,500",
                standard: "A$5,000 - A$9,000",
                silver: "A$8,000 - A$16,000",
                gold: "A$15,000 - A$35,000",
                platinum: "A$30,000 - A$90,000<sup>+</sup>"
            },
        };


        // GLOBAL DEFAULT PRICING
        const defaultPrices = {
            basic: "$900 - $1,500",
            normal: "$2,000 - $4,000",
            standard: "$4,000 - $8,000",
            silver: "$7,000 - $15,000",
            gold: "$12,000 - $30,000",
            platinum: "$25,000 - $80,000<sup>+</sup>"
        };
        // 3. Select the correct prices array
        const localizedPrices = priceMap[timezone] || defaultPrices;

        // 4. Update the DOM using Class Selectors (.) instead of IDs
        // Note: We use .html() instead of .text() so the <sup>+</sup> renders beautifully!
        $(".basic-price").html(localizedPrices.basic);
        $(".normal-price").html(localizedPrices.normal);
        $(".standard-price").html(localizedPrices.standard);
        $(".silver-price").html(localizedPrices.silver);
        $(".gold-price").html(localizedPrices.gold);
        $(".platinum-price").html(localizedPrices.platinum);
    });

    // AUTO DETECT USER COUNTRY USING TIMEZONE

        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

        if (timezone === "Asia/Kolkata" || timezone === "Asia/Calcutta")  {
            // INDIA
            document.body.classList.add("domestic");
        } else {
            // NON INDIA
            document.body.classList.add("international");
        }

    console.log(Intl.DateTimeFormat().resolvedOptions().timeZone);

     $('.faq-question').click(function(){

        const parent = $(this).parent();

        // Close Other Accordions
        $('.faq-item').not(parent).removeClass('active');
        $('.faq-item').not(parent).find('.faq-answer').slideUp();

        // Toggle Current Accordion
        parent.toggleClass('active');
        parent.find('.faq-answer').slideToggle();

    });

 // FLIP CARD
$('.flip-btn').click(function () {

    const $card = $(this).closest('.service-flip-card');

    // Open flip card
    $card.addClass('active');

    // Auto close after 15 seconds
    setTimeout(function () {
        $card.removeClass('active');
    }, 15000);

});


// MANUAL CLOSE
$('.close-flip').click(function () {

    $(this)
        .closest('.service-flip-card')
        .removeClass('active');

});


}(jQuery));