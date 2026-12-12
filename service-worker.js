"use strict";

const CACHE_NAME = "teaching-portfolio-v6";
const CORE_ASSETS = [
  "./PORTFOLIO.HTML",
  "./manifest.webmanifest",
  "./goshen logo.png",
  "./icons/goshen-192.png",
  "./icons/goshen-512.png",
  "./js/teacher-profile.js",
  "./js/portfolio-data.js",
  "./js/portfolio.js",
  "./js/ui.js",
  "./js/pwa.js"
];

self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        const freshAssetRequests = CORE_ASSETS.map(function(assetPath) {
          return new Request(assetPath, {
            cache: "reload"
          });
        });

        return cache.addAll(freshAssetRequests);
      })
      .then(function() {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys()
      .then(function(cacheNames) {
        return Promise.all(
          cacheNames
            .filter(function(cacheName) {
              return cacheName.startsWith("teaching-portfolio-") &&
                cacheName !== CACHE_NAME;
            })
            .map(function(cacheName) {
              return caches.delete(cacheName);
            })
        );
      })
      .then(function() {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function(event) {
  const request = event.request;
  const requestUrl = new URL(request.url);

  if (
    request.method !== "GET" ||
    requestUrl.origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then(function(response) {
        if (!response.ok || response.type !== "basic") {
          return response;
        }

        const responseCopy = response.clone();

        return caches.open(CACHE_NAME)
              .then(function(cache) {
                return cache.put(request, responseCopy);
              })
              .then(function() {
                return response;
              }, function() {
                return response;
              });
      }, function() {
        return caches.match(request)
          .then(function(cachedResponse) {
            if (cachedResponse) {
              return cachedResponse;
            }

            if (request.mode === "navigate") {
              return caches.match("./PORTFOLIO.HTML");
            }

            return Response.error();
          });
      })
  );
});

self.addEventListener("message", function(event) {
  if (!event.data || event.data.type !== "REFRESH_APP_CACHE") {
    return;
  }

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        return Promise.all(
          CORE_ASSETS.map(function(assetPath) {
            const assetUrl = new URL(assetPath, self.registration.scope);
            const request = new Request(assetUrl.href, {
              cache: "reload"
            });

            return fetch(request)
              .then(function(response) {
                if (!response.ok || response.type !== "basic") {
                  throw new Error("Unable to refresh " + assetPath);
                }

                return cache.put(request, response);
              });
          })
        );
      })
      .then(function() {
        return self.clients.matchAll({
          type: "window",
          includeUncontrolled: true
        });
      })
      .then(function(clientList) {
        clientList.forEach(function(client) {
          client.postMessage({
            type: "APP_CACHE_REFRESHED"
          });
        });
      })
      .catch(function(error) {
        return self.clients.matchAll({
          type: "window",
          includeUncontrolled: true
        }).then(function(clientList) {
          clientList.forEach(function(client) {
            client.postMessage({
              type: "APP_CACHE_REFRESH_FAILED",
              message: error.message
            });
          });
        });
      })
  );
});
