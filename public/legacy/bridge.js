/* Connects the prototype script to Next.js: downloads and database persistence. */
(function () {
  var API = "/api/snapshot";

  // The prototype calls claude.use('downloads'); provide a browser implementation.
  window.claude = {
    use: async function (name) {
      if (name !== "downloads") return null;
      return {
        save: async function (o) {
          var blob = new Blob([o.data], { type: "text/csv;charset=utf-8" });
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = o.filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
        },
      };
    },
  };

  var loaded = false, timer = null, last = "";
  function snapshot() {
    return JSON.stringify({ docs: S.docs, users: S.users, off: OFF, divs: DIVS, seq: S.seq });
  }
  function save() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var body = snapshot();
      if (body === last) return;
      last = body;
      fetch(API, { method: "PUT", headers: { "Content-Type": "application/json" }, body: body }).catch(function () { last = ""; });
    }, 800);
  }

  var baseRender = window.render;
  window.render = function () {
    var r = baseRender.apply(this, arguments);
    if (loaded) save();
    return r;
  };

  fetch(API)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (s) {
      if (s && s.docs && s.users) {
        S.docs = s.docs;
        S.users = s.users;
        S.seq = s.seq;
        OFF.splice(0, OFF.length);
        s.off.forEach(function (o) { OFF.push(o); });
        Object.keys(DIVS).forEach(function (k) { delete DIVS[k]; });
        Object.assign(DIVS, s.divs);
        last = snapshot();
      }
      loaded = true;
      render();
      if (!s || !s.docs) save(); // first run: store the sample data
    })
    .catch(function () { loaded = true; });
})();
