import { initRouter } from "./router.js";
import { renderSeasonal } from "./seasonal.js";
import { renderChef } from "./chef.js";
import { renderShopping } from "./shopping.js";
import { renderContact } from "./contact.js";
import { initTheme, toggleTheme } from "./ui.js";



const app = document.getElementById("app");
initTheme();

document.getElementById("theme-btn").addEventListener("click", () => {
  toggleTheme();
});


function renderHome() {
  app.innerHTML = `
    <h2>Welcome ☕</h2>
    <p>This is your Cafe Menu Manager.</p>
    <p>Use the menu to navigate.</p>
  `;
}

function renderSeasonalPage() {
  renderSeasonal(app);
}


function renderChefPage() {
  renderChef(app);
}


function renderShoppingPage() {
  renderShopping(app);
}


function renderContactPage() {
  renderContact(app);
}


initRouter(
  {
    "#home": renderHome,
    "#seasonal": renderSeasonalPage,
    "#chef": renderChefPage,
    "#shopping": renderShoppingPage,
    "#contact": renderContactPage,
  },
  "#home"
);
