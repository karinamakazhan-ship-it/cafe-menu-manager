import { load, save } from "./storage.js";

const STORAGE_KEY = "seasonal_menu";

export function renderSeasonal(app) {
  const items = load(STORAGE_KEY, []);

  app.innerHTML = `
    <h2>Seasonal Menu</h2>

    <form id="seasonal-form">
      <input type="text" id="name" placeholder="Dish name" required />
      <input type="number" id="price" placeholder="Price" required />
      <button>Add dish</button>
    </form>

    <ul id="seasonal-list">
      ${items
        .map(
          (item, index) =>
            `<li>
              ${item.name} — $${item.price}
              <button data-index="${index}">❌</button>
            </li>`
        )
        .join("")}
    </ul>
  `;

  document
    .getElementById("seasonal-form")
    .addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const price = document.getElementById("price").value;

      items.push({ name, price });
      save(STORAGE_KEY, items);

      renderSeasonal(app);
    });

  document.querySelectorAll("#seasonal-list button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      items.splice(index, 1);
      save(STORAGE_KEY, items);
      renderSeasonal(app);
    });
  });
}
