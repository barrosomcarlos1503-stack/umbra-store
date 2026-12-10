// UMBRA STORE — precios de referencia consultados en el catálogo Bolivia.
// Conversión solicitada: Bs 13 por USD 1. Margen orientativo: 35%.
// PayPal estimado para simulación: 5,4% + USD 0,30 por operación.
// No hay precio mínimo artificial. Confirmar costes y tarifa real antes de vender.
const FX_BOB_PER_USD = 13;
const PAYPAL_RATE = 0.054;
const PAYPAL_FIXED_USD = 0.30;
const RETAIL_MARGIN = 0.35;

const catalog = [
  {
    name: "Roblox", category: "ROBux", desc: "Códigos oficiales de Robux.",
    icon: "◈", art: "roblox", tag: "POPULAR", source: "",
    packs: [["10 Robux",2.19],["20 Robux",4.22],["30 Robux",6.18],["40 Robux",8.11],["50 Robux",8.59],["100 Robux",15.58],["150 Robux",23.28],["200 Robux",30.63],["300 Robux",42.10],["400 Robux",55.31],["500 Robux",65.38],["600 Robux",78.35],["800 Robux",103.88],["1.000 Robux",125.74],["1.200 Robux",159.75],["1.300 Robux",164.71],["1.500 Robux",188.60],["1.700 Robux",215.01],["2.000 Robux",251.47],["2.500 Robux",314.34],["2.800 Robux",353.32],["3.000 Robux",377.21],["3.500 Robux",440.08],["4.000 Robux",502.94],["4.500 Robux",565.81],["5.000 Robux",628.68],["7.500 Robux",943.02]]
  },
  {
    name: "Free Fire", category: "DIAMANTES Y PASES", desc: "Diamantes, pase y tarjetas.",
    icon: "🔥", art: "freefire", tag: "GAMER PICK", source: "",
    packs: [["110 diamantes",13.30],["220 diamantes",26.61],["341 diamantes",36.17],["451 diamantes",49.48],["572 diamantes",62.16],["682 diamantes",75.47],["1.166 diamantes",113.59],["1.738 diamantes",175.75],["2.398 diamantes",229.49],["3.080 diamantes",304.96],["6.160 diamantes",566.16],["7.667 diamantes",715.93],["Pase Booyah temporada",59.41],["Tarjeta mensual 30 días",184.83]]
  },
  {
    name: "Mobile Legends", category: "DIAMANTES, PASES Y COMBOS", desc: "Diamantes, pases y combos.",
    icon: "⚔️", art: "ml", tag: "MOBA", source: "",
    packs: [["23 diamantes",5.41],["47 diamantes",10.81],["86 diamantes",17.41],["172 diamantes",34.80],["257 diamantes",51.96],["343 diamantes",69.37],["706 diamantes",139.19],["1.498 diamantes",295.78],["2.195 diamantes",417.56],["3.688 diamantes",695.93],["5.532 diamantes",1043.90],["9.288 diamantes",1739.83],["Paquete semanal élite",10.52],["Pase semanal 7 días",22.27],["Paquete mensual épico",51.94],["Pase crepuscular",114.84],["172 diamantes + pase semanal",57.07],["257 diamantes + pase semanal",74.23],["50 + 50 diamantes",11.00],["150 + 150 diamantes",32.96],["250 + 250 diamantes",54.83],["500 + 500 diamantes",111.33]]
  },
  {
    name: "EA Sports FC Mobile", category: "FC POINTS Y SILVER", desc: "FC Points, Silver, boosters y pases.",
    icon: "⚽", art: "ml", tag: "SPORTS", source: "",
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
    name: "League of Legends", category: "RIOT POINTS", desc: "Códigos de RP oficiales.", icon: "✦", art: "valorant", tag: "RIOT",
    packs: [["685 RP",62.87],["1.495 RP",125.74],["2.260 RP",188.60],["2.990 RP",251.47],["3.800 RP",314.34],["4.485 RP",377.21],["5.295 RP",440.08],["7.780 RP",628.68],["12.670 RP",1005.89],["14.930 RP",1194.49]]
  },
  { name:"Valorant",category:"VALORANT POINTS",desc:"Tarjetas oficiales de VP.",icon:"V",art:"valorant",tag:"RIOT",packs:[["565 VP",62.87],["1.185 VP",125.74],["1.800 VP",188.60],["2.370 VP",251.47],["3.050 VP",314.34],["3.615 VP",377.21],["4.235 VP",440.08],["4.850 VP",502.94],["5.420 VP",565.81],["6.325 VP",628.68],["6.890 VP",691.55],["7.510 VP",754.42],["8.125 VP",817.28],["9.375 VP",943.02],["10.320 VP",1005.89],["10.885 VP",1068.76]]},
  { name:"Arena Breakout",category:"BONDS",desc:"Bonds y paquetes para tu cuenta.",icon:"◈",art:"freefire",tag:"ACTION",packs:[["66 Bonds",12.45],["335 Bonds",62.74],["675 Bonds",125.61],["1.690 Bonds",314.21],["3.400 Bonds",628.55],["6.820 Bonds",1257.23]]},
  { name:"Blood Strike",category:"ORO Y PASES",desc:"Oro, cofres y pases.",icon:"✧",art:"freefire",tag:"FPS",packs:[["56 Oro",6.41],["105 Oro",10.69],["116 Oro",11.82],["320 Oro",32.69],["352 Oro",35.96],["540 Oro",54.07],["594 Oro",59.47],["645 Oro",64.75],["1.100 Oro",108.13],["1.205 Oro",118.82],["1.210 Oro",118.95],["2.260 Oro",216.27],["2.486 Oro",237.89],["2.580 Oro",248.96],["3.120 Oro",303.02],["5.060 Oro",486.60],["5.800 Oro",540.66],["6.380 Oro",594.73],["10.320 Oro",973.20],["11.600 Oro",1081.33]]},
  { name:"PUBG Mobile",category:"UC Y PASES",desc:"UC y pases para PUBG Mobile.",icon:"▣",art:"ml",tag:"BATTLE ROYALE",packs:[["60 UC",12.45],["300 UC",62.24],["325 UC",62.74],["385 UC",75.19],["660 UC",125.61],["1.800 UC",314.21],["3.850 UC",628.55],["8.100 UC",1257.23],["Elite Pass Lv.1–50",74.69],["Elite Pass Lv.1–100",138.06],["Elite Pass Plus",339.11]]},
  { name:"Minecraft",category:"MINECOINS",desc:"Minecoins para Minecraft.",icon:"▦",art:"ml",tag:"SANDBOX",packs:[["1.720 Minecoins",116.87],["3.500 Minecoins",247.22]]},
  { name:"Magic Chess Go Go",category:"DIAMANTES Y PASES",desc:"Diamantes y paquetes de temporada.",icon:"♟",art:"ml",tag:"MOBA",packs:[["56 Diamantes",11.27],["Lukas Battle Bounty",11.57],["Battle for Discounts",11.57],["50 + 50 bonus",11.85],["112 Diamantes",22.40],["Pase semanal",22.83],["150 + 150 bonus",34.97],["223 Diamantes",44.95],["250 + 250 bonus",58.10],["333 Diamantes",67.35],["570 Diamantes",112.29],["500 + 500 bonus",117.79],["1.163 Diamantes",224.59],["2.398 Diamantes",449.33],["6.042 Diamantes",1123.24]]},
  { name:"Standoff 2",category:"GOLD",desc:"Gold para tu cuenta.",icon:"✦",art:"valorant",tag:"FPS",packs:[["100 Gold",18.23],["300 Gold",54.70],["500 Gold",77.70],["800 Gold",132.40],["1.000 Gold",137.18],["1.500 Gold",214.88],["2.000 Gold",274.36],["3.000 Gold",297.11],["5.000 Gold",571.47],["6.000 Gold",594.23],["9.000 Gold",891.34],["10.000 Gold",1028.52]]},
  { name:"Delta Force",category:"DELTA COINS",desc:"Delta Coins y bonos.",icon:"⬡",art:"freefire",tag:"NEW",packs:[["18 + 1 Delta Coins",3.81],["30 + 2 Delta Coins",6.36],["60 + 3 Delta Coins",12.08],["300 + 36 Delta Coins",60.38],["420 + 62 Delta Coins",81.99],["680 + 105 Delta Coins",120.13],["1.280 + 264 Delta Coins",234.53],["1.680 + 385 Delta Coins",291.74],["3.280 + 834 Delta Coins",584.11],["6.480 + 1.944 Delta Coins",1162.50],["12.960 + 3.888 Delta Coins",2325.64],["19.440 + 5.832 Delta Coins",3482.42]]},
  { name:"Farlight 84",category:"DIAMANTES",desc:"Diamantes para Farlight 84.",icon:"✧",art:"ml",tag:"ACTION",packs:[["20 Diamantes",2.21],["30 Diamantes",3.32],["40 Diamantes",4.42],["50 Diamantes",5.53],["60 Diamantes",6.63],["80 Diamantes",8.84],["100 Diamantes",10.83],["165 Diamantes",17.46],["220 Diamantes",24.09],["330 Diamantes",32.94],["880 Diamantes",85.99],["2.240 Diamantes",220.82],["4.700 Diamantes",441.87]]},
  { name:"Lords Mobile",category:"DIAMANTES",desc:"Diamantes para tu reino.",icon:"♜",art:"valorant",tag:"STRATEGY",packs:[["99 Diamantes",12.45],["999 Diamantes",125.61],["1.999 Diamantes",251.35],["4.999 Diamantes",628.55],["9.999 Diamantes",1257.23]]},
  { name:"Wild Rift",category:"WILD CORES",desc:"Códigos de Wild Cores.",icon:"✦",art:"valorant",tag:"RIOT",packs:[["425 + 75 Cores",62.87],["900 + 180 Cores",125.74],["1.375 + 255 Cores",188.60],["1.800 + 360 Cores",251.47],["2.320 + 405 Cores",314.34],["2.745 + 480 Cores",377.21],["3.695 + 660 Cores",502.94],["4.800 + 890 Cores",628.68],["5.225 + 965 Cores",691.55],["7.120 + 1.295 Cores",943.02],["7.875 + 1.495 Cores",1005.89],["10.195 + 1.900 Cores",1320.23],["12.675 + 2.385 Cores",1634.57],["17.125 + 3.245 Cores",2200.38]]},
  { name:"Teamfight Tactics",category:"RP / TFT",desc:"Crédito Riot para TFT.",icon:"♟",art:"valorant",tag:"RIOT",packs:[["685 RP/TFT",62.87],["1.495 RP/TFT",125.74],["1.915 RP/TFT",188.60],["2.990 RP/TFT",251.47],["3.800 RP/TFT",314.34],["4.485 RP/TFT",377.21],["7.780 RP/TFT",628.68],["9.275 RP/TFT",754.42],["12.670 RP/TFT",1005.89]]},
  { name:"Marvel Rivals",category:"LATTICES",desc:"Lattices y pases.",icon:"✧",art:"ml",tag:"HEROES",packs:[["105 Lattices",12.45],["525 Lattices",62.74],["1.050 Lattices",125.61],["1.680 Lattices",200.80],["1.995 Lattices",238.14],["2.289 Lattices",251.35],["2.394 Lattices",263.79],["2.604 Lattices",288.69],["3.024 Lattices",338.98],["3.339 Lattices",376.96],["5.964 Lattices",628.55],["12.264 Lattices",1257.23],["Pase de Lujo",125.61],["Pase de Lujo + bono",251.35]]},
  { name:"Whiteout Survival",category:"FROST STARS",desc:"Frost Stars para tu cuenta.",icon:"❄",art:"ml",tag:"STRATEGY",packs:[["99 Frost Stars",14.21],["299 Frost Stars",43.00],["499 Frost Stars",72.05],["999 Frost Stars",144.34],["1.999 Frost Stars",288.69],["4.999 Frost Stars",721.72],["7.499 Frost Stars",1082.46],["9.999 Frost Stars",1443.70],["18.495 Frost Stars",2670.51]]},
  { name:"Honor of Kings",category:"FICHAS Y TOKENS",desc:"Fichas y tokens para Honor of Kings.",icon:"♛",art:"ml",tag:"MOBA",packs:[["80 Fichas",12.45],["240 Tokens",37.60],["400 Tokens",62.74],["560 Tokens",87.89],["830 Tokens",125.61],["1.245 Tokens",188.48],["2.508 Tokens",377.08],["4.180 Tokens",628.55],["8.360 Tokens",1257.23]]},
  { name:"Viking Rise",category:"CRISTALES",desc:"Cristales para tu cuenta IGG.",icon:"⚒",art:"valorant",tag:"STRATEGY",packs:[["99 Cristales",12.45],["499 Cristales",62.74],["999 Cristales",125.61],["1.999 Cristales",251.35],["4.999 Cristales",628.55],["9.999 Cristales",1257.23]]}
,
  { name:"Super Smash Bros. Ultimate",category:"JUEGO DIGITAL",desc:"Juego digital para Nintendo Switch.",icon:"S",art:"ml",tag:"NINTENDO",packs:[["Juego completo",729.22]]},
  { name:"Super Smash Bros. Ultimate — Fighters Pass",category:"EXPANSIÓN DIGITAL",desc:"Pase de luchadores para Super Smash Bros.",icon:"✦",art:"ml",tag:"NINTENDO",packs:[["Fighters Pass",309.24]]},
  { name:"Super Mario RPG",category:"JUEGO DIGITAL",desc:"Juego digital para Nintendo Switch.",icon:"M",art:"ml",tag:"NINTENDO",packs:[["Juego completo",729.22]]},
  { name:"SteamWorld Build",category:"JUEGO DIGITAL",desc:"Juego digital para PC.",icon:"⚙",art:"valorant",tag:"INDIE",packs:[["Juego completo",163.55]]}
,
  { name:"RuneScape",category:"CRÉDITO DIGITAL",desc:"Tarjeta digital para RuneScape.",icon:"R",art:"valorant",tag:"PC",packs:[["25 USD",314.34]]},
  { name:"Vendir: Plague of Lies",category:"JUEGO DIGITAL",desc:"Juego digital para PC.",icon:"V",art:"ml",tag:"INDIE",packs:[["Juego completo",79.55]]},
  { name:"Football Dream: Be a Pro",category:"PUNTOS PREMIUM",desc:"Puntos premium para tu cuenta.",icon:"⚽",art:"ml",tag:"SPORTS",packs:[["60 puntos",11.94],["180 puntos",31.83],["300 puntos",51.72],["680 puntos",105.44],["940 puntos",159.15],["1.280 puntos",212.86],["1.980 puntos",318.30],["3.120 puntos",530.50],["6.480 puntos",1060.34]]},
  { name:"Racing Master",category:"GEMAS Y PASES",desc:"Gemas y paquetes de temporada.",icon:"🏎",art:"ml",tag:"RACING",packs:[["70 + 4 Gemas",12.45],["Tarjeta semanal",12.45],["Paquete de atuendo",12.95],["140 + 7 Gemas",25.02],["Tarjeta mensual",28.79],["210 + 11 Gemas",37.60],["Mejora MP Premium",56.46],["350 + 18 Gemas",62.74],["MP Deluxe",62.74],["Fondo de crecimiento",81.60],["MP Premium",119.32],["700 + 35 Gemas",125.61],["1.000 + 50 Gemas",182.19],["Pack coche legendario",182.19],["Mejora MP",243.80],["1.400 + 70 Gemas",251.35],["MP Bundle",307.93],["2.100 + 105 Gemas",377.08],["3.400 + 170 Gemas",628.55],["6.600 + 330 Gemas",1257.23]]}
,
  { name:"SteamWorld Heist II",category:"JUEGO DIGITAL",desc:"Juego digital para PC.",icon:"⚙",art:"valorant",tag:"INDIE",packs:[["Juego completo",213.75]]},
  { name:"Thunderful Bundle",category:"BUNDLE DIGITAL",desc:"Colección de juegos digitales.",icon:"✦",art:"valorant",tag:"INDIE",packs:[["Bundle completo",190.54]]}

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

document.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => {
  const index = Number(button.dataset.add);
  const game = catalog[index];
  const select = document.querySelector("#pack-" + index);
  const pack = game.packs[Number(select.value)];
  const cart = JSON.parse(localStorage.getItem("umbra_cart") || "[]");
  const existing = cart.find(item => item.game === game.name && item.pack === pack[0]);
  if (existing) existing.quantity += 1;
  else cart.push({ game: game.name, pack: pack[0], costBOB: pack[1], priceUSD: priceFor(pack[1]), quantity: 1 });
  localStorage.setItem("umbra_cart", JSON.stringify(cart));
  button.textContent = "Agregado ✓";
  setTimeout(() => button.textContent = "Agregar a la bolsa +", 1200);
}));
const priceNotice = document.querySelector("#pricingNotice");
if (priceNotice) priceNotice.textContent = "Precios estimados en USD. Conversión usada: Bs 13 = US$1. Se aplica un margen orientativo del 35% y una comisión PayPal estimada de 5,4% + US$0,30. La tarifa real depende de la cuenta y del medio de pago; confirmar antes de vender.";
const bag = document.querySelector("#bagItems");
if (bag) {
  const cart = JSON.parse(localStorage.getItem("umbra_cart") || "[]");
  if (!cart.length) bag.innerHTML = '<p>Tu bolsa está vacía por ahora.</p>';
  else {
    bag.innerHTML = cart.map((item,i) => '<article class="bag-row"><div><b>'+item.game+'</b><small>'+item.pack+' · Cantidad: '+item.quantity+'</small></div><strong>'+usd(item.priceUSD*item.quantity)+'</strong><button type="button" class="remove-item" data-remove="'+i+'">Quitar</button></article>').join('') + '<div class="bag-total"><b>Total estimado</b><strong>'+usd(cart.reduce((sum,item)=>sum+item.priceUSD*item.quantity,0))+'</strong></div><p class="notice">La bolsa guarda tu selección en este dispositivo. El pago y la entrega automática todavía no están habilitados.</p>';
    bag.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click",()=>{cart.splice(Number(button.dataset.remove),1);localStorage.setItem("umbra_cart",JSON.stringify(cart));location.reload();}));
  }
}
const toggle = document.querySelector("#menuToggle");
if (toggle) toggle.addEventListener("click", () => document.querySelector(".desktop-nav")?.classList.toggle("menu-open"));
