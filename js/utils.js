// Shared DOM and rendering utilities used across the site.

// Short alias for document.getElementById.
const $ = (id) => document.getElementById(id);

// Escape a value so it can be safely interpolated into an HTML string.
const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Render a list of items into a container using a template function that
// returns an HTML string for a single item.
function renderList(container, items, template) {
  if (!container) return;
  container.innerHTML = items.map(template).join("");
}

// Expose helpers on the global scope for the non-module scripts that follow.
window.$ = $;
window.escapeHtml = escapeHtml;
window.renderList = renderList;
