const games = [
  {name:"Roblox",category:"CRÉDITO Y RECARGAS",desc:"Robux y contenido para tu experiencia.",icon:"◈",art:"roblox",tag:"POPULAR"},
  {name:"Free Fire",category:"RECARGAS",desc:"Diamantes para volver al combate.",icon:"🔥",art:"freefire",tag:"GAMER PICK"},
  {name:"Mobile Legends",category:"RECARGAS",desc:"Diamantes para tu próxima partida.",icon:"⚔️",art:"ml",tag:"MOBA"},
  {name:"PUBG Mobile",category:"RECARGAS",desc:"UC para personalizar tu juego.",icon:"🎯",art:"pubg",tag:"POPULAR"},
  {name:"Minecraft",category:"VIDEOJUEGO",desc:"El mundo de bloques te espera.",icon:"⛏️",art:"minecraft",tag:"SANDBOX"},
  {name:"Valorant",category:"PUNTOS Y CONTENIDO",desc:"Contenido para tu colección.",icon:"✦",art:"valorant",tag:"TACTICAL"},
  {name:"Blood Strike",category:"RECARGAS",desc:"Contenido para tus partidas.",icon:"☠",art:"blood",tag:"ACTION"},
  {name:"Clash Royale",category:"RECARGAS",desc:"Prepara tu siguiente estrategia.",icon:"♜",art:"clash",tag:"STRATEGY"}
];
const cart = [];
const gamesGrid = document.querySelector("#gamesGrid");
games.forEach(game => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `<div class="product-art art-${game.art}"><span class="product-tag">${game.tag}</span><span>${game.icon}</span></div><div class="product-info"><small>${game.category}</small><h3>${game.name}</h3><p>${game.desc}</p><div class="product-bottom"><strong>Consultar precio</strong><button class="add-btn" type="button">＋ Añadir</button></div></div>`;
  card.querySelector("button").addEventListener("click", () => addToCart(game.name));
  gamesGrid.appendChild(card);
});
function addToCart(name){cart.push(name);document.querySelector("#cartCount").textContent=cart.length;renderCart();document.querySelector("#cartModal").hidden=false;}
function renderCart(){const target=document.querySelector("#cartItems");target.innerHTML="";if(!cart.length){target.innerHTML='<p class="empty-cart">Tu bolsa está esperando una aventura.</p>';return;}cart.forEach((name,index)=>{const row=document.createElement("div");row.className="cart-row";const title=document.createElement("span");title.textContent=name;const remove=document.createElement("button");remove.textContent="Quitar";remove.addEventListener("click",()=>{cart.splice(index,1);document.querySelector("#cartCount").textContent=cart.length;renderCart();});row.append(title,remove);target.appendChild(row);});}
document.querySelector("#accountBtn").addEventListener("click",()=>document.querySelector("#accountModal").hidden=false);
document.querySelector("#cartBtn").addEventListener("click",()=>{renderCart();document.querySelector("#cartModal").hidden=false;});
document.querySelectorAll("[data-close]").forEach(button=>button.addEventListener("click",()=>document.getElementById(button.dataset.close).hidden=true));
document.querySelectorAll(".modal-backdrop").forEach(backdrop=>backdrop.addEventListener("click",event=>{if(event.target===backdrop)backdrop.hidden=true;}));
document.querySelector("#menuToggle").addEventListener("click",()=>{document.querySelector(".desktop-nav").classList.toggle("menu-open");document.querySelector(".desktop-nav").style.display=document.querySelector(".desktop-nav").style.display==="flex"?"none":"flex";});
document.querySelector("#checkoutBtn").addEventListener("click",()=>alert("Las compras se habilitarán cuando configuremos el sistema seguro de pagos."));
