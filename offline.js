(function () {
 "use strict";

 const status = document.querySelector("#networkStatus");
 let ready = false;
 let failed = false;

 function updateStatus() {
  status.textContent = !navigator.onLine ? "OFFLINE MODE"
   : ready ? "OFFLINE READY"
   : failed ? "ONLINE ONLY"
   : location.protocol === "https:" ? "CACHE PENDING" : "HTTPS REQUIRED";
  status.classList.toggle("warn", !navigator.onLine || failed);
 }

 window.addEventListener("online", updateStatus);
 window.addEventListener("offline", updateStatus);
 updateStatus();

 if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("./sw.js")
   .then(() => navigator.serviceWorker.ready)
   .then(() => { ready = true; updateStatus(); })
   .catch(() => { failed = true; updateStatus(); });
 }
})();
