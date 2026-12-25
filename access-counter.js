(() => {
  const URL = "https://script.google.com/macros/s/AKfycbyoE5v6DrVURrnVvIR_jX-LaOd9E3VuVQ5y8Klrin-CPibhOmgLXbjxkppoJyii2VuxeQ/exec";

  window.xnovaCount = function(page) {
    const body = new URLSearchParams({
      page: String(page)
    });

    fetch(URL, {
      method: "POST",
      mode: "no-cors",
      credentials: "omit",
      body,
      keepalive: true
    }).catch(error => console.warn("Access counter:", error));
  };
})();
