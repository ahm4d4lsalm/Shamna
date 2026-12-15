
const pastries = [
  {name:"شيش",price:70,image:"shish.jpg"},
  {name:"محمرة",price:25,image:"muhammara.jpg"},
  {name:"جبنة سنفورة",price:50,image:"cheese-sanfoura.jpg"},
  {name:"سجق",price:50,image:"sausage.jpg"},
  {name:"بيتزا صغيرة",price:50,image:"mini-pizza.jpg"},
  {name:"محمرة بالقشقوان",price:50,image:"muhammara-kashkawan.jpg"},
  {name:"زعتر",price:25,image:"zaatar.jpg"},
  {name:"جبنة شامية",price:25,image:"shami-cheese.jpg"},
  {name:"زيتون",price:20,image:"olive.jpg"},
  {name:"جبنة برك",price:20,image:"cheese-borek.jpg"},
  {name:"قشقوان",price:50,image:"kashkawan.jpg"},
  {name:"شوكولا",price:30,image:"chocolate.jpg"},
  {name:"لحم بعجين",price:30,image:"lahm-bil-ajin.jpg"},
  {name:"جبنة كيري",price:30,image:"kiri-cheese.jpg"},
  {name:"سناسل",price:200,image:"sanasel.jpg"},
  {name:"شرحات عالعجين",price:null,image:"sherehat-ala-ajeen.jpg"},
  {name:"مرتديلا",price:50,image:"mortadella.jpg"}
];

const pizzas = [
  {name:"بيتزا عائلي فصول",price:850,image:"pizza-family-seasons.jpg"},
  {name:"بيتزا متر فصول",price:1450,image:"pizza-meter-seasons.jpg"},
  {name:"بيتزا متر خضار",price:1200,image:"pizza-meter-vegetables.jpg"},
  {name:"بيتزا عائلي خضار",price:600,image:"pizza-family-vegetables.jpg"},
  {name:"بيتزا وسط خضار",price:250,image:"pizza-medium-vegetables.jpg"}
];

const list = document.getElementById("product-list");
const title = document.getElementById("menu-title");
const count = document.getElementById("menu-count");
const pizzaSoon = document.getElementById("pizza-soon");

let cart = [];
let currentProducts = pastries;

function askPrice(item) {
  const message = `مرحبا شامنا، بدي اسأل عن سعر ${item.name}`;
  window.open(
    "https://wa.me/963959508729?text=" + encodeURIComponent(message),
    "_blank"
  );
}

function renderProducts() {
  list.innerHTML = currentProducts.map((p, i) => `
    <article class="product-card">
      <div class="product-photo">
        <img src="${p.image}" alt="${p.name}" loading="lazy"
             onerror="this.style.display='none'">
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="product-bottom">
          ${
            p.price === null
              ? '<span class="price">السعر عبر واتساب</span>'
              : `<span class="price">${p.price} <small>ل.س</small></span>`
          }
          ${
            p.price === null
              ? `<button class="add-btn ask-price" data-index="${i}">اسأل عن السعر</button>`
              : `<button class="add-btn" data-index="${i}">أضف للطلب +</button>`
          }
        </div>
      </div>
    </article>
  `).join("");

  list.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = currentProducts[Number(btn.dataset.index)];
      if (!item) return;

      if (item.price === null) {
        askPrice(item);
      } else {
        addToCart(Number(btn.dataset.index));
      }
    });
  });
}

function selectCategory(category) {
  document.querySelectorAll(".category-card").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });

  if (category === "pastries") {
    currentProducts = pastries;
    title.textContent = "قسم المعجنات";
    count.textContent = "17 صنف";
  } else {
    currentProducts = pizzas;
    title.textContent = "قسم البيتزا";
    count.textContent = "5 أصناف";
  }

  list.hidden = false;
  if (pizzaSoon) pizzaSoon.hidden = true;

  renderProducts();
  document.getElementById("menu").scrollIntoView({behavior:"smooth"});
}

document.querySelectorAll(".category-card").forEach(btn => {
  btn.addEventListener("click", () => {
    selectCategory(btn.dataset.category);
  });
});

function addToCart(index) {
  const item = currentProducts[index];
  if (!item || item.price === null) return;

  const found = cart.find(x => x.name === item.name);

  if (found) {
    found.qty++;
  } else {
    cart.push({...item, qty:1});
  }

  updateCart();
}

function updateCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartCount = document.getElementById("cart-count");
  const cartFloat = document.getElementById("cart-float");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (cartCount) cartCount.textContent = totalQty;
  if (cartFloat) cartFloat.hidden = totalQty === 0;

  if (cartItems) {
    cartItems.innerHTML = cart.length
      ? cart.map((item, i) => `
        <div class="cart-line">
          <span>${item.name} × ${item.qty}<br>
          <b>${item.price * item.qty} ل.س</b></span>
          <button data-remove="${i}">×</button>
        </div>
      `).join("")
      : '<p class="empty-cart">لسه ما أضفت أصناف.</p>';

    cartItems.querySelectorAll("[data-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        cart.splice(Number(btn.dataset.remove), 1);
        updateCart();
      });
    });
  }

  if (cartTotal) {
    cartTotal.textContent =
      cart.reduce((sum, item) => sum + item.price * item.qty, 0) + " ل.س";
  }
}

const panel = document.getElementById("cart-panel");
const backdrop = document.getElementById("cart-backdrop");

function openCart() {
  if (panel) panel.classList.add("open");
  if (backdrop) backdrop.hidden = false;
}

function closeCart() {
  if (panel) panel.classList.remove("open");
  if (backdrop) backdrop.hidden = true;
}

const openButton = document.getElementById("open-cart");
const closeButton = document.getElementById("close-cart");

if (openButton) openButton.addEventListener("click", openCart);
if (closeButton) closeButton.addEventListener("click", closeCart);
if (backdrop) backdrop.addEventListener("click", closeCart);

const checkout = document.getElementById("checkout");

if (checkout) {
  checkout.addEventListener("click", () => {
    if (!cart.length) {
      alert("أضف صنفاً إلى الطلب أولاً.");
      return;
    }

    const lines = cart.map(item =>
      `• ${item.name} × ${item.qty} = ${item.price * item.qty} ل.س`
    ).join("\n");

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.qty, 0
    );

    const message = `مرحبا شامنا، بدي اطلب:\n${lines}\nالمجموع: ${total} ل.س`;

    window.open(
      "https://wa.me/963959508729?text=" + encodeURIComponent(message),
      "_blank"
    );
  });
}

renderProducts();
