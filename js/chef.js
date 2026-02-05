import { load, save } from "./storage.js";

const STORAGE_KEY = "chef_specials";

export function renderChef(app) {
  const items = load(STORAGE_KEY, []);

  app.innerHTML = `
    <h2>Chef Specials</h2>

    <form id="chef-form">
      <input type="text" id="chef-name" placeholder="Dish name" required />
      <input type="number" id="chef-price" placeholder="Price" required />
      <button>Add dish</button>
    </form>

    <ul id="chef-list">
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

  document.getElementById("chef-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("chef-name").value;
    const price = document.getElementById("chef-price").value;

    items.push({ name, price });
    save(STORAGE_KEY, items);

    renderChef(app);
  });

  document.querySelectorAll("#chef-list button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      items.splice(index, 1);
      save(STORAGE_KEY, items);
      renderChef(app);
    });
  });
}
