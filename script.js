document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. Mobile navbar toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

//   shop page
  var filterButtons = document.querySelectorAll('.filter-btn');
  var productCards = document.querySelectorAll('.product-card');
  var emptyState = document.getElementById('emptyState');

  if (filterButtons.length && productCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var category = btn.getAttribute('data-filter');
        var visibleCount = 0;

        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        productCards.forEach(function (card) {
          var matches = category === 'all' || card.getAttribute('data-category') === category;
          card.classList.toggle('is-hidden', !matches);
          if (matches) visibleCount++;
        });

        if (emptyState) {
          emptyState.classList.toggle('show', visibleCount === 0);
        }
      });
    });
  }

//   Shop page
  var cartButtons = document.querySelectorAll('.add-cart');
  var toast = document.getElementById('cartToast');
  var toastTimer = null;

  if (cartButtons.length && toast) {
    cartButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var productName = btn.closest('.product-card').querySelector('h3').textContent;
        toast.textContent = productName + ' added to cart';
        toast.classList.add('show');

        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
          toast.classList.remove('show');
        }, 2200);
      });
    });
  }

  

});