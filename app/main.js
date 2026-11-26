// DataNusa — router hash dan bootstrap.
// Rute: #/ (beranda), #/penduduk, #/ekonomi, #/provinsi, #/sumber.
// Setiap pergantian hash merender ulang halaman dan mengikat kontrolnya.

import { VIEWS, bind } from "./views.js";

const app = document.getElementById("app");

function route() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1) || "/";
  const view = VIEWS[path] || VIEWS["/"];
  app.innerHTML = view.render();
  document.querySelectorAll(".nav-link").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${path}`);
  });
  document.title = `DataNusa — ${view.title} · Statistik Indonesia`;
  bind(path);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
