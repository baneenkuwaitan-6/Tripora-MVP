/* Tripora MVP - sample data + storage helpers */
const IMG = {
  istanbul:"https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=900&q=60",
  istanbul2:"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=60",
  dubai:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=60",
  bali:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=60",
  paris:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=60",
  santorini:"https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=900&q=60",
  cappadocia:"https://images.unsplash.com/photo-1570939274717-7eda259b50ed?auto=format&fit=crop&w=900&q=60",
  georgia:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=60",
  bahrain:"https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=60",
  beach:"https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=60"
};

/* Site links (both sites are deployed under the same GitHub account) */
/* Finds the other site's folder from this one, whatever the folders are called
   (Tripora_Travelers, tripora-travelers, my-travelers...). Names must differ only by travelers/providers. */
function siteLink(from, to, fallback){
  const dir = location.href.replace(/[^\/]*$/, "");
  const re = new RegExp(from + "(?!.*" + from + ")", "i");
  if(!re.test(dir)) return fallback;
  return dir.replace(re, m => m[0] === m[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to);
}
const TRAVELER_SITE = siteLink("providers", "travelers", "../tripora-travelers/");
const SESSION_KEY = "psession";
const DEST = {
  Russia:{img:"https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&w=900&q=60",from:"Moscow & St Petersburg"},
  Turkey:{img:IMG.istanbul,from:"Istanbul"},
  Thailand:{img:"https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=60",from:"Bangkok & Phuket"},
  Vietnam:{img:"https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=60",from:"Hanoi & Ha Long Bay"},
  Maldives:{img:IMG.beach,from:"Male"},
  Paris:{img:IMG.paris,from:"Paris"},
  Georgia:{img:IMG.georgia,from:"Tbilisi"},
  China:{img:"https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=900&q=60",from:"Beijing & Shanghai"},
  Italy:{img:"https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=60",from:"Rome & Florence"},
  Qatar:{img:"https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=900&q=60",from:"Doha"},
  Dubai:{img:IMG.dubai,from:"Dubai"}
};
const PROVIDERS = [
  {company:"Al Naser Travel & Tours",email:"naser@tripora.com"},{company:"Al Dairy Travel & Tourism",email:"aldairy@tripora.com"},
  {company:"Kunooz Travel & Tourism",email:"kunooz@tripora.com"},{company:"Orion Travel",email:"orion@tripora.com"},
  {company:"Eifel Travel",email:"eifel@tripora.com"},{company:"Discovery Travel",email:"discovery@tripora.com"},
  {company:"Worldwide Travel & Tours",email:"worldwide@tripora.com"},{company:"Seef Travel",email:"seef@tripora.com"},
  {company:"Sky Travel",email:"sky@tripora.com"},{company:"Spring Travel & Tourism",email:"spring@tripora.com"}
].map(p=>({...p,pass:"demo123",type:"provider",name:p.company}));
const FL="Flight",HT="Hotel",BF="Breakfast",TR="Transfer",TO="Tours";
/* [name, dest, provider#, price, days, stars, tag, rating, reviews, includes, highlights] */
const SPEC = [
 ["Moscow & St Petersburg","Russia",0,389,6,4,"best",4.7,58,[FL,HT,BF,TO],["Red Square & Kremlin tour","High-speed train to St Petersburg","Hermitage Museum entry","4-star hotels"]],
 ["Russian Winter Classic","Russia",6,429,7,5,"",4.8,31,[FL,HT,BF,TR],["5-star hotel","Private airport transfers","Neva river cruise","Daily breakfast"]],
 ["Istanbul Escape","Turkey",0,279,5,4,"best",4.8,124,[FL,HT,BF,TR],["Return flights included","4-star hotel in Sultanahmet","Airport transfers","Optional Bosphorus cruise"]],
 ["Cultural Turkey","Turkey",5,325,7,4,"pop",4.7,66,[FL,HT,BF,TO],["Istanbul + Cappadocia","Hot-air balloon valley tour","Underground city visit","All transfers"]],
 ["Phuket Beach Break","Thailand",1,339,6,4,"hot",4.6,97,[FL,HT,BF,TR],["Phi Phi island speedboat day","Beachfront resort","Thai massage voucher","Airport transfers"]],
 ["Bangkok & Pattaya","Thailand",7,299,5,4,"",4.5,74,[FL,HT,BF],["Grand Palace visit","Floating market trip","City hotel with breakfast","Flights included"]],
 ["Ha Long Bay Discovery","Vietnam",2,419,7,4,"pop",4.7,52,[FL,HT,BF,TO],["Overnight Ha Long Bay cruise","Hanoi old quarter walk","Hoi An lantern evening","Domestic flight"]],
 ["Hanoi & Saigon Lite","Vietnam",3,369,6,3,"",4.4,40,[FL,HT,BF],["Street-food tour","Cu Chi tunnels","3-star central hotels","Daily breakfast"]],
 ["Maldives Bliss","Maldives",1,599,5,5,"hot",4.9,112,[FL,HT,BF,TR],["Overwater villa","Seaplane transfers","Half-board dining","Snorkelling trip"]],
 ["Maldives Budget Island","Maldives",8,449,4,3,"",4.4,63,[HT,BF,TR],["Local island guesthouse","Speedboat transfers","Sandbank picnic","Snorkelling gear"]],
 ["Paris Getaway","Paris",4,450,5,4,"best",4.8,73,[FL,HT,BF],["Eiffel Tower level 2","Seine river cruise","Boutique hotel near the Louvre","Daily breakfast"]],
 ["Paris & Disneyland","Paris",9,529,6,4,"pop",4.6,48,[FL,HT,BF,TR],["2-day Disneyland pass","Family room","Airport transfers","Seine cruise"]],
 ["Georgia Adventure","Georgia",3,249,6,4,"best",4.5,61,[FL,HT,BF,TO],["Tbilisi + Kazbegi","Wine tasting tour","Cable car to Gudauri","Guided excursions"]],
 ["Batumi Sea & Mountains","Georgia",8,229,5,3,"",4.3,45,[FL,HT,BF],["Black Sea promenade","Botanical garden","Mountain village trip","Flights included"]],
 ["Beijing & Great Wall","China",6,479,7,4,"",4.6,37,[FL,HT,BF,TO],["Great Wall at Mutianyu","Forbidden City tour","Peking duck dinner","High-speed train to Shanghai"]],
 ["Shanghai City Lights","China",2,449,5,4,"",4.4,29,[FL,HT,BF],["Bund night walk","Yu Garden","Maglev ride","4-star hotel"]],
 ["Rome & Florence","Italy",4,549,6,4,"pop",4.8,69,[FL,HT,BF,TO],["Colosseum skip-the-line","Vatican museums","Train to Florence","Boutique hotels"]],
 ["Italian Classic","Italy",9,619,7,5,"",4.9,41,[FL,HT,BF,TR],["Rome, Florence & Venice","Gondola ride","5-star stays","Private transfers"]],
 ["Doha Weekend","Qatar",7,159,3,4,"best",4.5,88,[HT,BF,TO],["Museum of Islamic Art","Souq Waqif evening","Desert safari","4-star hotel"]],
 ["Doha Family Escape","Qatar",5,199,4,5,"",4.6,54,[FL,HT,BF,TR],["Katara Cultural Village","Family suite","Corniche dhow cruise","Airport transfers"]],
 ["Dubai Luxury","Dubai",0,399,5,5,"hot",4.8,201,[FL,HT,BF,TR],["Burj Khalifa (124F)","Desert safari + dinner","Marina cruise","5-star beachfront hotel"]],
 ["Dubai Quick Escape","Dubai",1,239,3,4,"",4.5,119,[HT,BF,TR],["Mall & Creek visit","Old Dubai walking tour","4-star hotel","Airport transfers"]]
];
const SEED_CAMPAIGNS = SPEC.map((s,i)=>{
  const [name,dest,p,price,days,stars,tag,rating,reviews,incl,hl]=s, d=DEST[dest].img;
  return {id:i+1,name,provider:PROVIDERS[p].company,dest,img:d,price,old:Math.round(price*1.22/5)*5,days,nights:days-1,tag,rating,reviews,incl,stars,
   gallery:[d,IMG.beach,IMG.istanbul2,IMG.paris],
   desc:`${days} days / ${days-1} nights in ${dest} with ${PROVIDERS[p].company}. ${hl[0]}, ${hl[1].toLowerCase()} and more, all in one package at a fixed price.`,highlights:hl};
});

/* ---------- storage helpers ---------- */
const store = {
  get(k, fb){ try{ const v = JSON.parse(localStorage.getItem("tp_"+k)); return v===null||v===undefined?fb:v; }catch(e){ return fb; } },
  set(k, v){ localStorage.setItem("tp_"+k, JSON.stringify(v)); }
};
function getCampaigns(){
  const extra = store.get("campaigns", []), del = store.get("deleted", []), ed = store.get("edits", {});
  return SEED_CAMPAIGNS.concat(extra).filter(c=>!del.includes(c.id)).map(c=>ed[c.id]?Object.assign({},c,ed[c.id]):c);
}
function getCampaign(id){ return getCampaigns().find(c => c.id == id); }
function currentUser(){ return store.get(SESSION_KEY, null); }
function logout(){ localStorage.removeItem("tp_"+SESSION_KEY); location.href = "index.html"; }
function toast(msg){
  let t = document.querySelector(".toast");
  if(!t){ t = document.createElement("div"); t.className="toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("show"), 2400);
}
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------- shared nav ---------- */
function renderNav(active){
  const u = currentUser();
  const favs = store.get("favs", []).length;
  const upd = u ? store.get("bookings", []).filter(b=>b.email===u.email&&b.unseen).length : 0;
  document.getElementById("nav").innerHTML = `
  <nav class="nav"><div class="nav-inner">
    <a class="logo" href="index.html"><span class="pin">✈</span> Tripora</a>
    <div class="nav-links">
      <a href="index.html" class="${active==='home'?'active':''}">Home</a>
      <a href="explore.html" class="${active==='explore'?'active':''}">Explore</a>
      <a href="compare.html" class="${active==='compare'?'active':''}">Compare</a>
      ${u?`<a href="my-trips.html" class="${active==='trips'?'active':''}">My Trips${upd?`<span class="badge" style="position:static;margin-left:6px">${upd}</span>`:''}</a>`:''}
      <a href="${PROVIDER_SITE}">For Providers</a>
    </div>
    <div class="nav-right">
      <a class="icon-btn" href="explore.html?fav=1" title="Saved campaigns">♡${favs?`<span class="badge">${favs}</span>`:''}</a>
      ${u ? `
        <div class="user-chip" onclick="location.href='my-trips.html'">
          <span class="avatar">${esc(u.name[0].toUpperCase())}</span>${esc(u.name.split(' ')[0])}
        </div>
        <button class="btn btn-ghost btn-sm" onclick="logout()">Log out</button>`
      : `
        <a class="btn btn-ghost btn-sm" href="login.html">Log in</a>
        <a class="btn btn-dark btn-sm" href="signup.html">Sign up</a>`}
    </div>
  </div></nav>`;
}

function renderFooter(){
  const f = document.getElementById("footer");
  if(!f) return;
  f.innerHTML = `
  <footer class="footer"><div class="footer-inner">
    <div>
      <a class="logo" href="index.html" style="color:#fff"><span class="pin">✈</span> Tripora</a>
      <p class="tagline">All travel campaigns in one place. Compare prices and packages from trusted providers — no more scrolling through Instagram pages.</p>
    </div>
    <div><h4>Platform</h4><a href="explore.html">Explore campaigns</a><a href="compare.html">Compare deals</a><a href="${PROVIDER_SITE}">For providers</a><a href="${PROVIDER_SITE}login.html">Provider login</a></div>
    <div><h4>Popular</h4><a href="explore.html?q=Turkey">Turkey</a><a href="explore.html?q=Dubai">Dubai</a><a href="explore.html?q=Thailand">Thailand</a><a href="explore.html?q=Maldives">Maldives</a></div>
    <div><h4>Stay in the loop</h4><p class="tagline">Get the newest campaigns in your inbox.</p>
      <form class="footer-search" onsubmit="event.preventDefault();toast('Subscribed! Welcome aboard ✈');this.reset()">
        <input type="email" required placeholder="you@email.com"><button>Join</button>
      </form>
    </div>
  </div>
  <div class="footer-bottom">© 2026 Tripora · Entrepreneurship & Research Methods · MVP demo</div></footer>`;
}

function starsHTML(r, n){
  const full = Math.round(r);
  return `<span class="stars">${"★".repeat(full)}${"☆".repeat(5-full)} <span>${r} (${n} reviews)</span></span>`;
}
function inclHTML(list){ return `<div class="incl">${list.map(i=>`<span>${i}</span>`).join("")}</div>`; }
function tagHTML(c){
  if(c.tag==="best") return `<span class="tag best">Best value</span>`;
  if(c.tag==="pop")  return `<span class="tag pop">Popular</span>`;
  if(c.tag==="hot")  return `<span class="tag hot">Hot deal</span>`;
  return "";
}
function cardHTML(c){
  const fav = store.get("favs", []).includes(c.id);
  return `<a class="camp-card" href="campaign.html?id=${c.id}">
    <div class="camp-img"><img src="${c.img}" alt="${esc(c.name)}" loading="lazy">${tagHTML(c)}
      <span class="heart ${fav?'on':''}" data-fav="${c.id}" onclick="toggleFav(event,${c.id})">${fav?'♥':'♡'}</span></div>
    <div class="camp-body">
      <h3>${esc(c.name)}</h3>
      <div class="prov">By ${esc(c.provider)}</div>
      ${starsHTML(c.rating, c.reviews)}
      ${inclHTML(c.incl)}
      <div style="font-size:.78rem;color:var(--muted);margin-bottom:8px">⏱ ${c.days} Days / ${c.nights} Nights · ${"⭐".repeat(c.stars)}</div>
      <div class="camp-foot">
        <div class="price"><b>BHD ${c.price}</b><s>BHD ${c.old}</s><span class="save">Save BHD ${c.old-c.price}!</span></div>
        <span class="btn btn-dark btn-sm">View details</span>
      </div>
    </div></a>`;
}
function toggleFav(e, id){
  e.preventDefault(); e.stopPropagation();
  let favs = store.get("favs", []);
  if(favs.includes(id)){ favs = favs.filter(x=>x!==id); toast("Removed from favourites"); }
  else { favs.push(id); toast("Saved to favourites ♥"); }
  store.set("favs", favs);
  const h = e.target.closest(".heart");
  h.classList.toggle("on", favs.includes(id));
  h.textContent = favs.includes(id) ? "♥" : "♡";
}

/* broken image fallback */
document.addEventListener("error",e=>{const t=e.target;if(t.tagName==="IMG"&&!t.dataset.fb){t.dataset.fb=1;t.src="data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><defs><linearGradient id='g'><stop offset='0' stop-color='%231b7f8c'/><stop offset='1' stop-color='%23ff7a59'/></linearGradient></defs><rect width='600' height='400' fill='url(%23g)'/><text x='300' y='215' font-size='60' text-anchor='middle' fill='white'>✈</text></svg>".replace(/%23/g,"#"))}},true);
/* seed provider accounts so every company can log in */
function allUsers(){return store.get("users",[]).concat(PROVIDERS,[{name:"Demo Traveler",email:"demo@tripora.com",pass:"demo123",type:"traveler"}])}

/* ---- provider site navigation ---- */
function renderNav(){
  const u=currentUser(),p=location.pathname,on=h=>p.endsWith(h)?"active":"";
  document.getElementById("nav").innerHTML=`<nav class="nav"><div class="nav-inner"><a class="logo" href="index.html"><span class="pin">✈</span> Tripora <small style="font-weight:500;color:var(--muted);margin-left:6px">for Providers</small></a>
  <div class="nav-links"><a href="index.html" class="${on('index.html')||on('/')}">Home</a><a href="portal.html" class="${on('portal.html')}">My Portal</a><a href="${TRAVELER_SITE}index.html">Traveler site ↗</a></div>
  <div class="nav-right">${u&&u.type==="provider"?`<div class="user-chip" onclick="location.href='portal.html'"><span class="avatar">${esc(u.company[0])}</span>${esc(u.company)}</div><button class="btn btn-ghost btn-sm" onclick="logout()">Log out</button>`:`<a class="btn btn-ghost btn-sm" href="login.html">Log in</a><a class="btn btn-dark btn-sm" href="login.html?reg=1">Register</a>`}</div></div></nav>`;
}
function renderFooter(){const f=document.getElementById("footer");if(f)f.innerHTML=`<footer class="footer"><div class="footer-inner"><div><a class="logo" href="index.html" style="color:#fff"><span class="pin">✈</span> Tripora</a><p class="tagline">Provider portal. Publish and manage your travel campaigns in one place.</p></div><div><h4>Portal</h4><a href="login.html">Log in</a><a href="login.html?reg=1">Register your company</a><a href="${TRAVELER_SITE}index.html">Traveler site</a></div></div><div class="footer-bottom">© 2026 Tripora · Entrepreneurship & Research Methods · MVP demo</div></footer>`}
