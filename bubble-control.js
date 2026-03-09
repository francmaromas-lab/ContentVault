// bubble-control.js
// Adds a small toggle to disable/enable bubbles and persists choice in localStorage
(function(){
  function applyState(state){
    var nodes = document.querySelectorAll('.global-bubbles');
    if(!nodes || !nodes.length) return;
    nodes.forEach(function(bubbles){
      if(state === 'off') bubbles.style.display = 'none'; else bubbles.style.display = '';
    });
    var btn = document.querySelector('.bubble-toggle');
    if(btn) btn.setAttribute('data-state', state);
  }

  function init(){
    var stored = localStorage.getItem('bubbles') || 'on';
    applyState(stored);

    // avoid creating duplicate toggle if present
    if(document.querySelector('.bubble-toggle')) return;

    var btn = document.createElement('button');
    btn.className = 'bubble-toggle';
    btn.textContent = 'Bubbles';
    btn.setAttribute('aria-pressed', stored === 'off' ? 'true' : 'false');
    btn.setAttribute('data-state', stored);
    btn.addEventListener('click', function(){
      var cur = localStorage.getItem('bubbles') || 'on';
      var next = cur === 'on' ? 'off' : 'on';
      localStorage.setItem('bubbles', next);
      btn.setAttribute('aria-pressed', next === 'off' ? 'true' : 'false');
      applyState(next);
    });
    // append after DOM ready
    document.body.appendChild(btn);
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
