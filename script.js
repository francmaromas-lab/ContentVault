// Safe webnative initialization: detect library and initialize if available.
// This adds `window.wn` (webnative API) when possible and returns a promise that resolves when ready.
function initWebnative() {
  // If already available globally, just resolve
  if (window.wn) return Promise.resolve(window.wn);

  // Try dynamic import (bundlers or modern runtimes). Use try/catch because some parsers
  // may not support dynamic import() at parse time in older environments.
  try {
    return import('webnative').then(mod => {
      window.wn = mod.default || mod;
      // optionally call init flow if provided
      if (typeof window.wn.initialize === 'function') {
        return window.wn.initialize().then(()=>window.wn).catch(()=>window.wn);
      }
      return window.wn;
    }).catch(()=> Promise.resolve(null));
  } catch(e) {
    // dynamic import isn't available in this environment
  }

  // Fallback: try to find a global `webnative` object (for CDN script)
  if (window.webnative) {
    window.wn = window.webnative;
    return Promise.resolve(window.wn);
  }

  return Promise.resolve(null);
}

document.addEventListener("DOMContentLoaded", () => {
  initWebnative().then(wn => {
    if (wn) {
      console.log('webnative initialized', wn);
      // small convenience: expose a namespaced helper
      window.webnativeReady = true;
    } else {
      console.log('webnative not detected');
    }

    // existing app startup: load products (works offline too)
    fetch("data.json")
      .then(res => res.json())
      .then(data => {
        localStorage.setItem('products', JSON.stringify(data));
        const productContainer = document.getElementById("productContainer");
        const recentProducts = document.getElementById("recentProducts");
        if (productContainer) {
          productContainer.innerHTML = data.map(makeCard).join("");
        }
        if (recentProducts) {
          recentProducts.innerHTML = data.slice(-3).map(makeCard).join("");
        }
      })
      .catch(() => {
        console.log("Offline mode active: using cached data");
        const cached = localStorage.getItem('products');
        if (cached) {
          const data = JSON.parse(cached);
          const productContainer = document.getElementById("productContainer");
          const recentProducts = document.getElementById("recentProducts");
          if (productContainer) {
            productContainer.innerHTML = data.map(makeCard).join("");
          }
          if (recentProducts) {
            recentProducts.innerHTML = data.slice(-3).map(makeCard).join("");
          }
        }
      });
  });
});

// Try to register service worker (optional). This will be ignored in browsers that don't support it.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => console.log('ServiceWorker registered', reg.scope))
      .catch(err => console.log('ServiceWorker register failed:', err));
  });
}

function makeCard(p) {
  return `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      ${p.link ? `<a href="${p.link}" target="_blank">View</a>` : ""}
    </div>
  `;
}
