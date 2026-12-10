// UMBRA STORE — catálogo con precios de referencia BONOXS Bolivia.
// Actualizado el 09-12-2026. Tipo de cambio BCB: Bs 12,08 por USD.
// Comisión PayPal estimada para simulación: 5,4% + USD 0,30.
// Estrategia comercial estilo tienda gamer de EE. UU.: margen orientativo
// del 35%, precios terminados en .99 y mínimo de venta de USD 1,99.
// Simulación únicamente: confirmar costes reales y tarifa PayPal antes de vender.
const FX_BOB_PER_USD = 12.08;
const PAYPAL_RATE = 0.054;
const PAYPAL_FIXED_USD = 0.30;
const MIN_BASE_USD = 1.00;
const RETAIL_MARGIN = 0.35;
const MIN_RETAIL_USD = 1.99;

const catalog = [
  {
    name: "Roblox", category: "ROBux", desc: "Códigos oficiales de Robux.",
    icon: "◈", art: "roblox", tag: "POPULAR", source: "https://bonoxs.com/bo/roblox-la",
    packs: [
      ["10 Robux",2.20],["20 Robux",4.24],["30 Robux",6.21],["40 Robux",8.15],["50 Robux",8.63],
      ["100 Robux",15.66],["150 Robux",23.40],["200 Robux",30.78],["300 Robux",42.31],["400 Robux",55.59],
      ["500 Robux",65.71],["600 Robux",78.74],["800 Robux",104.40],["1.000 Robux",126.36],
      ["1.200 Robux",160.54],["1.300 Robux",165.53],["1.500 Robux",189.54],["1.700 Robux",216.08],
      ["2.000 Robux",252.72],["2.500 Robux",315.90],["2.800 Robux",355.07],["3.000 Robux",379.08],
      ["3.500 Robux",442.26],["4.000 Robux",505.44],["4.500 Robux",568.62],["5.000 Robux",631.80],["7.500 Robux",947.70]
    ]
  },
  {
    name: "Free Fire", category: "DIAMANTES Y PASES", desc: "Diamantes, pase y tarjetas.",
    icon: "🔥", art: "freefire", tag: "GAMER PICK", source: "https://bonoxs.com/bo/free-fire-cl",
    packs: [
      ["110 diamantes",13.37],["220 diamantes",26.74],["341 diamantes",36.35],["451 diamantes",49.72],
      ["572 diamantes",62.47],["682 diamantes",75.84],["1.166 diamantes",114.16],["1.738 diamantes",176.63],
      ["2.398 diamantes",230.63],["3.080 diamantes",306.47],["6.160 diamantes",568.97],["7.667 diamantes",719.48],
      ["Pase Booyah temporada",59.71],["Tarjeta mensual",185.75]
    ]
  },
  {
    name: "Mobile Legends", category: "DIAMANTES, PASES Y COMBOS", desc: "Diamantes, pases y combos.",
    icon: "⚔️", art: "ml", tag: "MOBA", source: "https://bonoxs.com/bo/mobile-legends-br",
    packs: [
      ["23 diamantes",5.43],["47 diamantes",10.87],["86 diamantes",17.42],["172 diamantes",34.81],
      ["257 diamantes",51.98],["343 diamantes",69.40],["706 diamantes",139.24],["1.498 diamantes",295.90],
      ["2.195 diamantes",417.73],["3.688 diamantes",696.22],["5.532 diamantes",1044.32],["9.288 diamantes",1740.54],
      ["Paquete semanal élite",10.52],["Pase semanal 7 días",22.28],["Paquete mensual épico",51.96],
      ["Pase crepuscular",114.89],["172 diamantes + pase semanal",57.09],["257 diamantes + pase semanal",74.26],
      ["50 + 50 diamantes",11.01],["150 + 150 diamantes",32.98],["250 + 250 diamantes",54.86],["500 + 500 diamantes",111.37]
    ]
  },
  {
    name: "EA Sports FC Mobile", category: "FC POINTS Y SILVER", desc: "FC Points, Silver, boosters y pases.",
    icon: "⚽", art: "ml", tag: "SPORTS", source: "https://bonoxs.com/bo/ea-sports-fc-mobile-bo",
    packs: [
      ["Booster Diario A (99 Silver)",6.99],["Booster Diario D (499 Silver)",34.49],
      ["Oferta Mini FP (100 FC Points)",6.99],["Oferta FP (500 FC Points)",34.49],
      ["Oferta Pro FP (1.000 FC Points)",68.99],["Ultra FP (2.000 FC Points)",137.49],
      ["Ticket Pase Estelar Premium",68.99],["Paquete Pase Estelar Premium",137.49],
      ["39 Silver",2.99],["99 Silver",6.99],["499 Silver",34.49],["999 Silver",68.99],
      ["1.999 Silver",137.49],["4.999 Silver",344.99],["9.999 Silver",688.99],
      ["48 FC Points",2.99],["120 FC Points",6.99],["624 FC Points",34.49],
      ["1.284 FC Points",68.99],["2.640 FC Points",137.49],["6.900 FC Points",344.99],["14.400 FC Points",688.99]
    ]
  },
  {
    name: "League of Legends", category: "RIOT POINTS", desc: "Códigos de RP y giros de gacha.",
    icon: "✦", art: "valorant", tag: "RIOT", source: "https://bonoxs.com/bo/league-of-legends-lan",
    packs: [
      ["685 RP",63.18],["1.495 RP",126.36],["2.260 RP",189.54],["2.990 RP",252.72],
      ["3.800 RP",315.90],["4.485 RP",379.08],["5.295 RP",442.26],["7.780 RP",631.80],
      ["12.670 RP",1010.88],["14.930 RP",1200.42],
      ["1 tirada Gacha",63.18],["5 tiradas Gacha",189.54],["10 tiradas Gacha",379.08],
      ["20 tiradas Gacha",694.98],["40 tiradas Gacha",1326.78],["50 tiradas Gacha",1642.68]
    ]
  }
];

function usd(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}
function priceFor(bob) {
  const converted = bob / FX_BOB_PER_USD;
  const costFloor = Math.max(MIN_BASE_USD, converted);
  const withMargin = costFloor * (1 + RETAIL_MARGIN);
  const paypalCovered = (withMargin + PAYPAL_FIXED_USD) / (1 - PAYPAL_RATE);
  // Redondea hacia arriba al siguiente precio comercial terminado en .99.
  const retail = Math.max(MIN_RETAIL_USD, Math.ceil(paypalCovered - 0.99) + 0.99);
  return Math.round(retail * 100) / 100;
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
          <a class="add-btn" href="${game.source}" target="_blank" rel="noopener">Ver en BONOXS ↗</a>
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

const priceNotice = document.querySelector("#pricingNotice");
if (priceNotice) {
  priceNotice.textContent = "Precios comerciales en USD con presentación estilo tienda gamer de EE. UU.: margen orientativo del 35%, terminación .99 y mínimo de venta de USD 1.99. Se calcula usando costes de referencia convertidos a USD y una comisión PayPal estimada de 5,4% + USD 0,30. La tarifa y el coste real pueden variar; confirmar ambos antes de habilitar compras. Precios y disponibilidad sujetos a cambios.";
}

let authMode = "login";
document.querySelectorAll("[data-auth]").forEach(button => button.addEventListener("click", () => {
  authMode = button.dataset.auth;
  document.querySelectorAll("[data-auth]").forEach(b => b.classList.toggle("active", b === button));
  const submit = document.querySelector("#authSubmit");
  if (submit) submit.textContent = authMode === "login" ? "Iniciar sesión" : "Crear cuenta";
}));
const form = document.querySelector("#authForm");
if (form) form.addEventListener("submit", event => {
  event.preventDefault();
  const notice = document.querySelector("#authNotice");
  if (notice) notice.textContent = "El servicio de cuentas todavía no está conectado. No ingreses contraseñas reales: este formulario no guarda ni envía tus datos.";
});
const toggle = document.querySelector("#menuToggle");
if (toggle) toggle.addEventListener("click", () => document.querySelector(".desktop-nav")?.classList.toggle("menu-open"));
