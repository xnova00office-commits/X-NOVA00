(() => {
  const URL = "https://script.google.com/macros/s/AKfycbyoE5v6DrVURrnVvIR_jX-LaOd9E3VuVQ5y8Klrin-CPibhOmgLXbjxkppoJyii2VuxeQ/exec";

  function record(page) {
    fetch(URL, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams({ page: page }),
      keepalive: true
    }).catch(() => {});
  }

  window.xnovaCount = record;
})();
