"use strict";

(function() {
  const isPhone =
    /Android|iPhone|iPod|Windows Phone/i.test(navigator.userAgent) &&
    window.matchMedia("(max-width: 767px)").matches &&
    navigator.maxTouchPoints > 0;

  if (!isPhone) {
    return;
  }

  const installButton =
    document.getElementById("installAppButton");

  if (!installButton) {
    return;
  }

  const isIOS =
    /iPhone|iPod/i.test(navigator.userAgent) &&
    !window.MSStream;

  let deferredInstallPrompt = null;
  let serviceWorkerRegistration = null;

  function showStatus(message, includeReload) {
    let status = document.getElementById("pwaStatus");

    if (!status) {
      status = document.createElement("div");
      status.id = "pwaStatus";
      status.className = "pwa-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      document.body.appendChild(status);
    }

    status.replaceChildren();

    const text = document.createElement("span");
    text.textContent = message;
    status.appendChild(text);

    if (includeReload) {
      const reloadButton = document.createElement("button");
      reloadButton.type = "button";
      reloadButton.className = "pwa-reload";
      reloadButton.textContent = "Reload";
      reloadButton.addEventListener("click", function() {
        window.location.reload();
      });
      status.appendChild(reloadButton);
    }

    status.hidden = false;
  }

  function hideStatus() {
    const status = document.getElementById("pwaStatus");

    if (status) {
      status.hidden = true;
    }
  }

  function requestCacheRefresh() {
    if (
      serviceWorkerRegistration &&
      serviceWorkerRegistration.active
    ) {
      serviceWorkerRegistration.active.postMessage({
        type: "REFRESH_APP_CACHE"
      });
    }
  }

  function showInstallHelp(title, instructions) {
    let dialog = document.getElementById("phoneInstallHelp");

    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "phoneInstallHelp";
      dialog.className = "pwa-install-dialog";
      dialog.innerHTML =
        '<div class="pwa-install-content">' +
          '<h2></h2>' +
          '<p></p>' +
          '<button class="button" type="button">Got it</button>' +
        '</div>';
      dialog.querySelector("button").addEventListener("click", function() {
        dialog.close();
      });
      document.body.appendChild(dialog);
    }

    dialog.querySelector("h2").textContent = title;
    dialog.querySelector("p").textContent = instructions;
    dialog.showModal();
  }

  installButton.hidden = false;

  if (isIOS) {
    installButton.addEventListener("click", function() {
      showInstallHelp(
        "Install P.O.E",
        "In Safari, tap Share, then choose Add to Home Screen."
      );
    });
  } else {
    window.addEventListener("beforeinstallprompt", function(event) {
      event.preventDefault();
      deferredInstallPrompt = event;
      installButton.hidden = false;
    });

    installButton.addEventListener("click", function() {
      if (!deferredInstallPrompt) {
        showInstallHelp(
          "Add P.O.E to your phone",
          "Open your browser menu and choose Install app or Add to Home Screen."
        );
        return;
      }

      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(function() {
        deferredInstallPrompt = null;
      }).catch(function(error) {
        showStatus(
          "The install prompt could not be opened: " + error.message,
          false
        );
      });
    });
  }

  window.addEventListener("appinstalled", function() {
    deferredInstallPrompt = null;
    installButton.hidden = true;
    showStatus("P.O.E is installed on this phone.", false);
    window.setTimeout(hideStatus, 5000);
  });

  window.addEventListener("offline", function() {
    showStatus("Offline mode: saved portfolio files are available.", false);
  });

  window.addEventListener("online", function() {
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      showStatus("Connection restored. Updating the offline copy…", false);
      requestCacheRefresh();
    } else {
      hideStatus();
    }

    if (serviceWorkerRegistration) {
      serviceWorkerRegistration.update().catch(function(error) {
        showStatus(
          "Could not check for a newer portfolio version: " + error.message,
          false
        );
      });
    }
  });

  if (!navigator.onLine) {
    showStatus("Offline mode: saved portfolio files are available.", false);
  }

  if (
    window.isSecureContext &&
    "serviceWorker" in navigator
  ) {
    navigator.serviceWorker.register("./service-worker.js", {
      scope: "./"
    }).then(function(registration) {
      serviceWorkerRegistration = registration;

      if (navigator.onLine) {
        registration.update().catch(function(error) {
          showStatus(
            "Could not check for a newer portfolio version: " + error.message,
            false
          );
        });
      }

      if (registration.waiting) {
        showStatus("A newer portfolio version is ready.", true);
      }
    }).catch(function(error) {
      showStatus(
        "Offline support could not start: " + error.message,
        false
      );
    });

    navigator.serviceWorker.addEventListener("message", function(event) {
      if (event.data && event.data.type === "APP_CACHE_REFRESHED") {
        showStatus(
          "The latest portfolio is saved for offline use.",
          true
        );
      } else if (
        event.data &&
        event.data.type === "APP_CACHE_REFRESH_FAILED"
      ) {
        showStatus(
          "Offline copy update failed: " + event.data.message,
          false
        );
      }
    });
  } else {
    installButton.hidden = true;
  }
})();
