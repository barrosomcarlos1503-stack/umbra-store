// UMBRA STORE — precios de referencia consultados en el catálogo Bolivia.
// Conversión solicitada: Bs 13 por USD 1. Margen orientativo: 35%.
// PayPal estimado para simulación: 5,4% + USD 0,30 por operación.
// No hay precio mínimo artificial. Confirmar costes y tarifa real antes de vender.
const FX_BOB_PER_USD = 13;
const PAYPAL_RATE = 0.054;
const PAYPAL_FIXED_USD = 0.30;
const RETAIL_MARGIN = 0.35;

const catalog = [
  {name:"Roblox",category:"ROBUX",desc:"Recargas de Robux disponibles en BONOXS Bolivia.",icon:"◈",art:"roblox",tag:"BO · ROBLOX",packs:[["10 Robux",2.19],["20 Robux",4.22],["30 Robux",6.18],["40 Robux",8.11],["50 Robux",8.59],["100 Robux",15.58],["150 Robux",23.28],["200 Robux",30.63],["300 Robux",42.10],["400 Robux",55.31],["500 Robux",65.38],["600 Robux",78.35],["800 Robux",103.88],["1.000 Robux",125.74],["1.200 Robux",159.75],["1.300 Robux",164.71],["1.500 Robux",188.60],["1.700 Robux",215.01],["2.000 Robux",251.47],["2.500 Robux",314.34],["2.800 Robux",353.32],["3.000 Robux",377.21],["3.500 Robux",440.08],["4.000 Robux",502.94],["4.500 Robux",565.81],["5.000 Robux",628.68],["7.500 Robux",943.02]]},
  {name:"EA Sports FC Mobile",category:"FC POINTS, SILVER Y PASES",desc:"Contenido de FC Mobile disponible en Bolivia.",icon:"⚽",art:"ml",tag:"BO · DEPORTES",packs:[["Booster Diario A (99 Silver)",6.99],["Booster Diario D (499 Silver)",34.49],["Oferta Mini FP (100 FC Points)",6.99],["Oferta FP (500 FC Points)",34.49],["Oferta Pro FP (1.000 FC Points)",68.99],["Ultra FP (2.000 FC Points)",137.49],["Ticket Pase Estelar Premium",68.99],["Paquete Pase Estelar Premium",137.49],["39 Silver",2.99],["99 Silver",6.99],["499 Silver",34.49],["999 Silver",68.99],["1.999 Silver",137.49],["4.999 Silver",344.99],["9.999 Silver",688.99],["48 FC Points",2.99],["120 FC Points",6.99],["624 FC Points",34.49],["1.284 FC Points",68.99],["2.640 FC Points",137.49],["6.900 FC Points",344.99],["14.400 FC Points",688.99]]},
  {name:"Minecraft",category:"MINECOINS",desc:"Minecoins disponibles en BONOXS Bolivia.",icon:"▦",art:"ml",tag:"BO · MINECRAFT",packs:[["1.720 Minecoins",116.87],["3.500 Minecoins",247.22]]},
  {name:"SteamWorld Build",category:"JUEGO DIGITAL",desc:"Juego digital disponible en BONOXS Bolivia.",icon:"⚙",art:"valorant",tag:"BO · PC",packs:[["Juego completo",163.55]]},
  {name:"Pikmin 4",category:"JUEGO DIGITAL",desc:"Juego digital disponible en BONOXS Bolivia.",icon:"✿",art:"ml",tag:"BO · NINTENDO",packs:[["Juego completo",729.22]]},
  {name:"Togges",category:"JUEGO DIGITAL",desc:"Aventura de plataformas disponible en BONOXS Bolivia.",icon:"✧",art:"ml",tag:"BO · INDIE",packs:[["Juego completo",93.04]]},
  {name:"Thunderful Bundle",category:"BUNDLE DIGITAL",desc:"Bundle digital disponible en BONOXS Bolivia.",icon:"✦",art:"valorant",tag:"BO · INDIE",packs:[["Bundle completo",190.54]]}
];

function usd(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}
function priceFor(bob) {
  const costUSD = bob / FX_BOB_PER_USD;
  const withMargin = costUSD * (1 + RETAIL_MARGIN);
  const withEstimatedPayPal = (withMargin + PAYPAL_FIXED_USD) / (1 - PAYPAL_RATE);
  return Math.round(withEstimatedPayPal * 100) / 100;
}

const grid = document.querySelector("#gamesGrid");
if (grid) {
  catalog.forEach((game, index) => {
    const card = document.createElement("article");
    card.className = "product-card";
    const options = game.packs.map(([label, bob], i) =>
      `<option value="${i}">${label} — ${usd(priceFor(bob))}</option>`
    ).join("");
    const firstPrice = priceFor(game.packs[0][1]);
    card.innerHTML = `
      <div class="product-art art-${game.art}">
        <span class="product-tag">${game.tag}</span><span>${game.icon}</span>
      </div>
      <div class="product-info">
        <small>${game.category}</small><h3>${game.name}</h3><p>${game.desc}</p>
        <label class="pack-label" for="pack-${index}">Elegí tu paquete</label>
        <select class="pack-select" id="pack-${index}">${options}</select>
        <div class="product-bottom price-line">
          <strong id="price-${index}">${usd(firstPrice)}</strong>
          <button class="add-btn" type="button" data-add="${index}">Agregar a la bolsa +</button>
        </div>
      </div>`;
    grid.appendChild(card);
    const select = card.querySelector("select");
    select.addEventListener("change", () => {
      const pack = game.packs[Number(select.value)];
      document.querySelector(`#price-${index}`).textContent = usd(priceFor(pack[1]));
    });
  });
}

function readCart() {
  try { return JSON.parse(localStorage.getItem("umbra_cart") || "[]"); }
  catch { return []; }
}
function saveCart(cart) { localStorage.setItem("umbra_cart", JSON.stringify(cart)); }
function addSelectedProduct(index) {
  const game = catalog[index];
  const select = document.querySelector("#pack-" + index);
  if (!game || !select) return;
  const pack = game.packs[Number(select.value)];
  const cart = readCart();
  const existing = cart.find(item => item.game === game.name && item.pack === pack[0]);
  if (existing) existing.quantity += 1;
  else cart.push({ game: game.name, pack: pack[0], costBOB: pack[1], priceUSD: priceFor(pack[1]), quantity: 1 });
  saveCart(cart);
  closeConfirm();
  const button = document.querySelector('[data-add="' + index + '"]');
  if (button) { button.textContent = "Agregado ✓"; setTimeout(() => button.textContent = "Agregar a la bolsa +", 1300); }
}
function closeConfirm() {
  document.querySelector("#addConfirmModal")?.remove();
}
function showConfirm(index) {
  const game = catalog[index];
  const select = document.querySelector("#pack-" + index);
  const pack = game.packs[Number(select.value)];
  closeConfirm();
  const modal = document.createElement("div");
  modal.id = "addConfirmModal";
  modal.className = "confirm-backdrop";
  modal.innerHTML = '<section class="confirm-card" role="dialog" aria-modal="true" aria-labelledby="confirmTitle"><button class="confirm-close" type="button" aria-label="Cerrar">×</button><span class="eyebrow">UMBRA STORE · CONFIRMACIÓN</span><div class="confirm-icon">♡</div><h2 id="confirmTitle">¿Agregar este producto?</h2><p class="confirm-product"><b>' + game.name + '</b><br>' + pack[0] + '</p><strong class="confirm-price">' + usd(priceFor(pack[1])) + '</strong><div class="confirm-actions"><button class="secondary-btn" type="button" data-cancel>Cancelar</button><button class="primary-btn" type="button" data-confirm>Agregar a mi bolsa</button></div></section>';
  document.body.appendChild(modal);
  modal.querySelector(".confirm-close").addEventListener("click", closeConfirm);
  modal.querySelector("[data-cancel]").addEventListener("click", closeConfirm);
  modal.addEventListener("click", event => { if (event.target === modal) closeConfirm(); });
  modal.querySelector("[data-confirm]").addEventListener("click", () => addSelectedProduct(index));
}
document.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => showConfirm(Number(button.dataset.add))));

const bag = document.querySelector("#bagItems");
if (bag) {
  function renderBag() {
    const cart = readCart();
    if (!cart.length) {
      bag.innerHTML = '<div class="bag-empty"><div class="bag-empty-icon">♡</div><h2>Tu bolsa está vacía</h2><p>Cuando agregues un producto, aparecerá aquí.</p><a class="primary-btn" href="juegos.html">Explorar videojuegos ↗</a></div>';
      return;
    }
    const total = cart.reduce((sum,item) => sum + Number(item.priceUSD) * Number(item.quantity), 0);
    bag.innerHTML = '<div class="bag-list">' + cart.map((item,i) => '<article class="bag-row"><div class="bag-product"><b>' + item.game + '</b><small>' + item.pack + ' · Cantidad: ' + item.quantity + '</small></div><strong>' + usd(item.priceUSD*item.quantity) + '</strong><button type="button" class="remove-item" data-remove="' + i + '">Quitar</button></article>').join("") + '</div><div class="bag-total"><span>Total estimado</span><strong>' + usd(total) + '</strong></div><section class="checkout-panel"><span class="eyebrow">ÚLTIMO PASO</span><h2>Confirmar pedido</h2><p>Revisá tu selección antes de solicitar las instrucciones de pago. El pago no se procesa dentro de esta página.</p><label class="checkout-check"><input type="checkbox" id="orderConsent"> Confirmo que los productos y cantidades son correctos.</label><button type="button" class="primary-btn checkout-btn" id="requestPayment">Continuar para coordinar el pago ↗</button><small class="checkout-note">El pago y la entrega deben ser coordinados por el adulto responsable de la tienda. No compartas contraseñas ni códigos de verificación.</small></section>';
    bag.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => {
      const next = readCart(); next.splice(Number(button.dataset.remove),1); saveCart(next); renderBag();
    }));
    bag.querySelector("#requestPayment").addEventListener("click", () => {
      if (!bag.querySelector("#orderConsent").checked) { alert("Marcá la confirmación para continuar."); return; }
      const lines = readCart().map(item => '- ' + item.game + ' / ' + item.pack + ' x' + item.quantity + ' — ' + usd(item.priceUSD*item.quantity)).join("%0A");
      const amount = usd(total);
      const message = "Hola, quiero solicitar instrucciones para este pedido de UMBRA STORE:%0A" + lines + "%0ATotal estimado: " + amount + "%0AEntiendo que el pago se coordina con el adulto responsable de la tienda.";
      window.open("https://wa.me/5493764672185?text=" + encodeURIComponent(decodeURIComponent(message)), "_blank", "noopener");
    });
  }
  renderBag();
}

const giftCardCatalog = [
  {name:"Steam Gift Card",icon:"S",art:"roblox",packs:[["US$5",5],["US$10",10],["US$20",20],["US$25",25],["US$50",50],["US$100",100]]},
  {name:"PlayStation Store",icon:"P",art:"ml",packs:[["US$10",10],["US$20",20],["US$25",25],["US$50",50],["US$75",75],["US$100",100]]},
  {name:"Xbox Gift Card",icon:"X",art:"freefire",packs:[["US$5",5],["US$10",10],["US$15",15],["US$25",25],["US$50",50],["US$100",100]]},
  {name:"Nintendo eShop",icon:"N",art:"valorant",packs:[["US$10",10],["US$20",20],["US$35",35],["US$50",50],["US$100",100]]}
];
const giftGrid = document.querySelector("#giftCardsGrid");
if (giftGrid) {
  giftCardCatalog.forEach((card,index) => {
    const el=document.createElement("article");
    el.className="product-card";
    el.innerHTML='<div class="product-art art-'+card.art+'"><span class="product-tag">GIFT CARD</span><span>'+card.icon+'</span></div><div class="product-info"><small>CRÉDITO DIGITAL · USD</small><h3>'+card.name+'</h3><p>Elegí el valor nominal de tu tarjeta.</p><label class="pack-label" for="gift-pack-'+index+'">Valor de la tarjeta</label><select class="pack-select" id="gift-pack-'+index+'">'+card.packs.map((p,i)=>'<option value="'+i+'">'+p[0]+'</option>').join("")+'</select><div class="product-bottom price-line"><strong id="gift-price-'+index+'">'+usd(card.packs[0][1])+'</strong><button class="add-btn" type="button" data-gift-add="'+index+'">Agregar a la bolsa +</button></div></div>';
    giftGrid.appendChild(el);
    const select=el.querySelector("select");
    select.addEventListener("change",()=>{el.querySelector("#gift-price-"+index).textContent=usd(card.packs[Number(select.value)][1]);});
  });
  giftGrid.querySelectorAll("[data-gift-add]").forEach(button=>button.addEventListener("click",()=>{
    const index=Number(button.dataset.giftAdd);
    const card=giftCardCatalog[index];
    const select=document.querySelector("#gift-pack-"+index);
    const pack=card.packs[Number(select.value)];
    const modal=document.createElement("div");
    modal.className="confirm-backdrop";modal.id="giftConfirmModal";
    modal.innerHTML='<section class="confirm-card" role="dialog" aria-modal="true"><button class="confirm-close" type="button">×</button><span class="eyebrow">UMBRA STORE · CONFIRMACIÓN</span><div class="confirm-icon">♡</div><h2>¿Agregar esta gift card?</h2><p class="confirm-product"><b>'+card.name+'</b><br>'+pack[0]+'</p><strong class="confirm-price">'+usd(pack[1])+'</strong><div class="confirm-actions"><button class="secondary-btn" type="button" data-cancel>Cancelar</button><button class="primary-btn" type="button" data-confirm>Agregar a mi bolsa</button></div><small class="checkout-note">Valor nominal en USD. Confirmaremos región y disponibilidad antes del pago.</small></section>';
    document.body.appendChild(modal);
    const close=()=>modal.remove();
    modal.querySelector(".confirm-close").addEventListener("click",close);
    modal.querySelector("[data-cancel]").addEventListener("click",close);
    modal.addEventListener("click",e=>{if(e.target===modal)close();});
    modal.querySelector("[data-confirm]").addEventListener("click",()=>{
      const cart=readCart();
      const itemName=card.name+" — "+pack[0];
      const old=cart.find(item=>item.game===card.name&&item.pack===pack[0]);
      if(old)old.quantity+=1;
      else cart.push({game:card.name,pack:pack[0],costBOB:0,priceUSD:pack[1],quantity:1,kind:"giftcard"});
      saveCart(cart);close();button.textContent="Agregado ✓";
    });
  }));
}

const toggle = document.querySelector("#menuToggle");
if (toggle) toggle.addEventListener("click", () => { const nav = document.querySelector(".desktop-nav"); if (nav) nav.classList.toggle("menu-open"); });
