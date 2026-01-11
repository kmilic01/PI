document.addEventListener('DOMContentLoaded', function() {
  var navbar = document.querySelector('nav');
  var menuButton = document.createElement("div");
  menuButton.id = "menu-button";
  menuButton.innerHTML = "Menu";
  document.body.insertBefore(menuButton, navbar);

  function isMobile() {
      return window.innerWidth <= 600;
  }

  var stickyOffset = 250;
  function checkSticky() {
      if (!isMobile()) {
          window.addEventListener('scroll', function() {
              if (window.pageYOffset >= stickyOffset) {
                  navbar.classList.add('sticky');
                  setTimeout(() => navbar.classList.add('show'), 10);
              } else {
                  navbar.classList.remove('sticky', 'show');
              }
          });
      }
  }

  window.addEventListener('scroll', function() {
      if (!isMobile() && !navbar.classList.contains('show')) {
          if (window.pageYOffset > stickyOffset) {
              navbar.classList.add('sticky');
              setTimeout(() => navbar.classList.add('show'), 10);
          } else {
              navbar.classList.remove('sticky', 'show');
          }
      }
  });

  function hideNavbar() {
      if (isMobile()) {
          navbar.classList.remove("show");
          document.body.style.overflow = '';
      } else {
          navbar.classList.add("hide");
          setTimeout(() => navbar.classList.remove('hide'), 500);
      }
  }

  menuButton.addEventListener('click', function(event) {
      event.stopPropagation();
      if (isMobile()) {
          navbar.classList.toggle("show");
          if (navbar.classList.contains("show")) {
              document.body.style.overflow = 'hidden';
          } else {
              document.body.style.overflow = '';
          }
      }
  });

  document.addEventListener('click', function(event) {
      if (!navbar.contains(event.target)) {
          hideNavbar();
      }
  });

  navbar.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function(event) {
          hideNavbar();
      });
  });

  checkSticky();
});
