import { load, save } from "./storage.js";

const STORAGE_KEY = "shopping_list";

export function renderShopping(app) {
  const items = load(STORAGE_KEY, []);

  app.innerHTML = `
    <h2>Shopping List</h2>

    <form id="shopping-form">
      <input type="text" id="item-name" placeholder="Ingredient (e.g., dill)" required />
      <button>Add</button>
      <button type="button" id="clear-done">Clear bought</button>
    </form>

    <ul id="shopping-list">
      ${items
        .map(
          (item, index) =>
            `<li>
              <label style="display:flex; gap:10px; align-items:center;">
                <input type="checkbox" data-index="${index}" ${item.done ? "checked" : ""} />
                <span ${item.done ? 'style="text-decoration:line-through; opacity:0.6;"' : ""}>
                  ${item.name}
                </span>
              </label>
              <button data-del="${index}">❌</button>
            </li>`
        )
        .join("")}
    </ul>
  `;

  document.getElementById("shopping-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("item-name").value.trim();
    if (!name) return;

    items.push({ name, done: false });
    save(STORAGE_KEY, items);
    renderShopping(app);
  });

  document.querySelectorAll('#shopping-list input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", () => {
      const index = Number(cb.dataset.index);
      items[index].done = cb.checked;
      save(STORAGE_KEY, items);
      renderShopping(app);
    });
  });

  document.querySelectorAll("#shopping-list button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.del);
      items.splice(index, 1);
      save(STORAGE_KEY, items);
      renderShopping(app);
    });
  });

  document.getElementById("clear-done").addEventListener("click", () => {
    const filtered = items.filter((x) => !x.done);
    save(STORAGE_KEY, filtered);
    renderShopping(app);
  });
}
