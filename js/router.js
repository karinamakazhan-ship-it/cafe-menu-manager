export function initRouter(routes, defaultRoute) {
  function render() {
    const hash = window.location.hash || defaultRoute;
    const routeFn = routes[hash];

    if (routeFn) {
      routeFn();
    } else {
      routes[defaultRoute]();
    }
  }

  window.addEventListener("hashchange", render);
  render();
}
