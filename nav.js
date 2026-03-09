// nav.js - simple burger menu and animated navigation
(function(){
  function init(){
    document.querySelectorAll('.burger-toggle').forEach(btn => {
      var targetSelector = btn.getAttribute('data-target');
      var menu = document.querySelector(targetSelector);
      // initialize aria
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function(e){
        if(!menu) return;
        var isOpen = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        // focus first button when opened for keyboard users
        if(isOpen){
          var first = menu.querySelector('button'); if(first) first.focus();
        }
      });
      // close menu when pressing Escape
      document.addEventListener('keydown', function(ev){ if(ev.key === 'Escape' && menu && menu.classList.contains('open')){ menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
      // close when clicking outside
      document.addEventListener('click', function(ev){
        if(!menu) return;
        if(!menu.contains(ev.target) && ev.target !== btn && menu.classList.contains('open')){
          menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // animated navigation: any element with data-nav -> target
    document.addEventListener('click', function(e){
      var el = e.target.closest('[data-nav]');
      if(!el) return;
      e.preventDefault();
      var target = el.getAttribute('data-nav');
      var duration = 360;

      // close any open menu (if source inside a menu)
      var menu = el.closest('.site-nav');
      if(menu){ menu.classList.remove('open'); var toggle = document.querySelector('.burger-toggle[data-target="#' + menu.id + '"]'); if(toggle) toggle.setAttribute('aria-expanded','false'); }

      // add exit animation class to body or main container
      document.documentElement.classList.add('page-exit');
      setTimeout(function(){ window.location.href = target; }, duration);
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
