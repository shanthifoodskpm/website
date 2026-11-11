// Shanthi Foods website settings
const WHATSAPP_NUMBER = "918220899298";

const products = [
  { name: "Idli Podi", tamil: "இட்லி பொடி", price: 65, image: "idli-podi.jpg", desc: "Perfect with idli, dosa and chapathi." },
  { name: "Paruppu Podi", tamil: "பருப்பு பொடி", price: 65, image: "paruppu-podi.jpg", desc: "A comforting podi for hot rice." },
  { name: "Poondu Podi", tamil: "பூண்டு பொடி", price: 65, image: "poondu-podi.jpg", desc: "Garlic-rich flavour for everyday meals." },
  { name: "Verkadalai Podi", tamil: "வேர்க்கடலை பொடி", price: 65, image: "verkadalai-podi.jpg", desc: "Roasted peanut flavour with a spicy kick." },
  { name: "Karivepila Podi", tamil: "கறிவேப்பிலை பொடி", price: 55, image: "karivepila-podi.jpg", desc: "A fragrant curry-leaf podi for rice and more." },
  { name: "Moringa Podi", tamil: "முருங்கை கீரை பொடி", price: 90, image: "Moringa-podi.jpg", desc: "A wholesome blend of moringa leaves for everyday goodness. 🌿" },

  
];

const productGrid = document.getElementById("productGrid");

function whatsappLink(product = null) {
  const text = product
    ? `Hi Shanthi Foods, I would like to order ${product.name} (${product.tamil}) - 100g.`
    : "Hi Shanthi Foods, I would like to place an order.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function renderProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image"><img src="${product.image}" alt="${product.name}"></div>
      <div class="product-body">
        <h3>${product.name}</h3>
        <p>${product.tamil}<br>${product.desc}</p>
        <div class="product-meta">
          <span class="price">₹${product.price} / 100g</span>
          <a class="small-btn" href="${whatsappLink(product)}" target="_blank" rel="noopener">Order</a>
        </div>
      </div>
    </article>
  `).join("");
}

renderProducts();

document.getElementById("whatsappBtn").href = whatsappLink();
document.getElementById("heroWhatsApp").href = whatsappLink();
document.getElementById("year").textContent = new Date().getFullYear();

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => navMenu.classList.toggle("open"));

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});
