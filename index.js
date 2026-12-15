const productGrid = document.querySelector(".product-grid");
let selectionStart = null;

productGrid.addEventListener("pointerdown", (event) => {
  const title = event.target.closest(".product-card h2 a span");
  selectionStart = title ? { title, x: event.clientX, y: event.clientY } : null;
});

productGrid.addEventListener("click", (event) => {
  const selection = window.getSelection();
  const link = event.target.closest(".product-card h2 a");

  if (
    event.detail > 0 &&
    selectionStart &&
    link === selectionStart.title.closest("a") &&
    (event.clientX !== selectionStart.x || event.clientY !== selectionStart.y) &&
    selection &&
    !selection.isCollapsed &&
    selection.rangeCount > 0 &&
    selection.getRangeAt(0).intersectsNode(selectionStart.title)
  ) {
    event.preventDefault();
  }

  selectionStart = null;
});
