const products = new Map([
  ["mohn", { name: "Lieblingstasse Mohn", category: "FÜR DEINE AUSZEIT", description: "Für Kaffee, Tee und kleine Pausen.", price: "24,00 €", image: "sand" }],
  ["oskar", { name: "Pflanzentopf Oskar", category: "FÜR DEIN ZUHAUSE", description: "Ein schönes Zuhause für dein Grün.", price: "32,00 €", image: "sage" }],
  ["abendrot", { name: "Duftkerze Abendrot", category: "FÜR GEMÜTLICHE STUNDEN", description: "Ein Hauch von Zeder und Vanille.", price: "28,00 €", image: "rose" }],
  ["gedankenzeit", { name: "Notizbuch Gedankenzeit", category: "FÜR DEINE IDEEN", description: "Platz für alles, was im Kopf herumfliegt.", price: "19,00 €", image: "lavender" }],
  ["wolke", { name: "Trinkflasche Wolke", category: "FÜR UNTERWEGS", description: "Deine Erfrischung, immer dabei.", price: "36,00 €", image: "blue" }],
  ["sonntag", { name: "Stofftasche Sonntag", category: "FÜR KLEINE AUSFLÜGE", description: "Für alles, was du gerne bei dir hast.", price: "22,00 €", image: "peach" }]
]);

const productId = new URLSearchParams(window.location.search).get("produkt");
const product = products.get(productId);
const error = document.getElementById("product-error");

if (product) {
  const image = document.getElementById("detail-image");
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-category").textContent = product.category;
  document.getElementById("detail-description").textContent = product.description;
  document.getElementById("detail-price").textContent = product.price;
  image.classList.add(`image-${product.image}`);
  image.append(document.getElementById(`image-${productId}`).content.cloneNode(true));
  document.title = `${product.name} – Alltagsschön`;
  error.hidden = true;
  document.getElementById("product-detail").hidden = false;
} else {
  error.textContent = "Dieses Produkt wurde nicht gefunden. Bitte wähle ein Produkt aus der Kollektion.";
}
