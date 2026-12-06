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
   // A previous TranZit-only worker may still be active during the upgrade.
   ready = Boolean(await caches.match("./die-rise-data.js"));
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
