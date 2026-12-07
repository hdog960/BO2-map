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
  const worker = navigator.serviceWorker;
  async function checkCache() {
   // The prior worker may still control the page while the new cache fills.
   ready = Boolean(await caches.match("./app.js?v=18"));
   updateStatus();
  }
  function showFailure() {
   failed = true;
   updateStatus();
  }
  worker.addEventListener("controllerchange", () => checkCache().catch(showFailure));
  worker.register("./sw.js").then(() => worker.ready).then(checkCache).catch(showFailure);
 }
})();
