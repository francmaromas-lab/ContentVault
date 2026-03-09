const CACHE_NAME = "contentvault-v1";
const urlsToCache = [
  "MainPage.html",
  "Product.html",
  "About.html",
  "Contact.html",
  "Intro.html",
  "Index.html",
  "Login.html",
  "Signup.html",
  "style.css",
  "script.js",
  "data.json",
  "IntroLogo.jpg",
  "MainPageBackground.jpg",
  "CodingWeak.html"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});

self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
