const routes = {
  "/": "<h2>Home</h2><p>Welcome to SPA demo 🚀</p>",
  "/about": "<h2>About</h2><p>This is a simple SPA.</p>",
  "/contact": "<h2>Contact</h2><p>Email: demo@example.com</p>"
};

function navigate(path) {
  window.location.hash = path;
}

function router() {
  const path = window.location.hash.replace("#", "") || "/";
  document.getElementById("app").innerHTML =
    routes[path] || "<h2>404</h2><p>Page not found</p>";
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);
