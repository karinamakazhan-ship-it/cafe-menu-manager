import { toast } from "./ui.js";

export function renderContact(app) {
  app.innerHTML = `
    <h2>Contact</h2>

    <form id="contact-form">
      <input type="email" id="email" placeholder="Email" required />
      <br /><br />
      <textarea id="message" placeholder="Message" rows="5" required></textarea>
      <br /><br />
      <button>Send</button>
    </form>

    <p id="contact-result"></p>
  `;

  const form = document.getElementById("contact-form");
  const result = document.getElementById("contact-result");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!email.includes("@") || !email.includes(".")) {
      result.textContent = "Please enter a valid email.";
      result.style.color = "red";
      return;
    }

    if (message.length < 5) {
      result.textContent = "Message is too short.";
      result.style.color = "red";
      return;
    }

    result.textContent = "✅ Sent! (demo, not really sending anywhere)";
    result.style.color = "green";
    form.reset();
    toast("Message sent");
  });
}
