const cardsData = [
  {
    id: 1,
    name: "hafozlik",
    image: "https://i.pinimg.com/736x/a9/80/57/a980578670029d3c2bf049667bf37f0a.jpg",
    ATK: 7000,
    DEF: 4000,
    power: "Darkness",
    type: "Mythic",
    price: 500,
    quantity: 1
  },
  {
    id: 2,
    name: "Zephyrax",
    image: "https://i.pinimg.com/736x/db/74/67/db746767684079439d647e8692b21d3a.jpg",
    ATK: 7600,
    DEF: 4200,
    power: "Storm",
    type: "Mythic",
    price: 500,
    quantity: 1
  },
  {
    id: 3,
    name: "Abyssion",
    image: "https://i.pinimg.com/736x/ce/2e/8e/ce2e8e42d1124ac9fb164d45e2fc8203.jpg",
    ATK: 7200,
    DEF: 4100,
    power: "Abyss",
    type: "Mythic",
    price: 500,
    quantity: 1
  },
  {
    id: 4,
    name: "Solarion",
    image: "https://i.pinimg.com/1200x/f4/1d/3b/f41d3b6c47199a3bb23d76a1b94f932a.jpg",
    ATK: 8000,
    DEF: 3900,
    power: "Light",
    type: "Mythic",
    price: 500,
    quantity: 0
  },
  {
    id: 5,
    name: "Nihra, Void Queen",
    image: "https://i.pinimg.com/736x/95/68/ea/9568ea1a5f8256050e5019d09b9bcadc.jpg",
    ATK: 8500,
    DEF: 4200,
    power: "Void",
    type: "Mythic",
    price: 500,
    quantity: 41
  },
  {
    id: 6,
    name: "Aymas the Brave",
    image: "https://i.pinimg.com/1200x/62/2a/2e/622a2edf56e6be001bc8f19c60efabad.jpg",
    ATK: 6000,
    DEF: 3500,
    power: "Fire",
    type: "Legendary",
    price: 300,
    quantity: 91
  },
  {
    id: 7,
    name: "Angilita the Pure",
    image: "https://i.pinimg.com/736x/8c/12/a4/8c12a4ddae2c4c20a0fbe7f9c6efbca7.jpg",
    ATK: 6200,
    DEF: 3600,
    power: "Light",
    type: "Legendary",
    price: 300,
    quantity: 1
  },
  {
    id: 8,
    name: "Tarnok, Lord of Blades",
    image: "https://i.pinimg.com/736x/7e/1f/ca/7e1fca724e3e0c2f3562902f7e3fb73f.jpg",
    ATK: 5900,
    DEF: 3700,
    power: "Metal",
    type: "Legendary",
    price: 300,
    quantity: 12
  },
  {
    id: 9,
    name: "Crystara",
    image: "https://i.pinimg.com/1200x/ee/ca/a0/eecaa03777c898532b0a4160d9efd7c9.jpg",
    ATK: 5000,
    DEF: 3100,
    power: "Ice",
    type: "Epic",
    price: 150,
    quantity: 19
  },
  {
    id: 10,
    name: "Draven the Silent",
    image: "https://i.pinimg.com/736x/6b/87/dd/6b87ddd9a1aa9a02d4cb498d778f5d3f.jpg",
    ATK: 5200,
    DEF: 2900,
    power: "Shadow",
    type: "Epic",
    price: 150,
    quantity: 15
  },
  {
    id: 11,
    name: "Flamoria",
    image: "https://i.pinimg.com/736x/1c/a9/32/1ca9320f06108f289ce76e6139758d5d.jpg",
    ATK: 5100,
    DEF: 3000,
    power: "Flame",
    type: "Epic",
    price: 150,
    quantity: 1
  },
  {
    id: 12,
    name: "Kelon Beast",
    image: "https://i.pinimg.com/736x/11/5a/c3/115ac3dc0bc6586620b5fed1f8ddcc1f.jpg",
    ATK: 3500,
    DEF: 2400,
    power: "Nature",
    type: "Rare",
    price: 80,
    quantity: 1
  },
  {
    id: 13,
    name: "Mira of the Tides",
    image: "https://i.pinimg.com/736x/f3/70/44/f37044a7e9ef6dcb8b2417da530888fe.jpg",
    ATK: 3400,
    DEF: 2300,
    power: "Water",
    type: "Rare",
    price: 80,
    quantity: 1
  },
  {
    id: 14,
    name: "Voltra",
    image: "https://i.pinimg.com/1200x/3a/c9/28/3ac9284b8f203b7123a48eb404cbb53f.jpg",
    ATK: 3700,
    DEF: 2100,
    power: "Electric",
    type: "Rare",
    price: 80,
    quantity: 1
  },
  {
    id: 15,
    name: "Slime Jr.",
    image: "https://i.pinimg.com/1200x/8e/4a/c3/8e4ac32c2ff078fef75da2c02a91640f.jpg",
    ATK: 800,
    DEF: 400,
    power: "Water",
    type: "Common",
    price: 30,
    quantity: 1
  },
  {
    id: 16,
    name: "Cactus Bug",
    image: "https://i.pinimg.com/736x/1e/6a/5d/1e6a5d4ab3c310b5d5380c9db2943b24.jpg",
    ATK: 1000,
    DEF: 600,
    power: "Earth",
    type: "Common",
    price: 30,
    quantity: 1
  },
  {
    id: 17,
    name: "Tiny Bat",
    image: "https://i.pinimg.com/736x/b5/c7/b3/b5c7b3992133d73c4d2cd7ce16a9bd1d.jpg",
    ATK: 900,
    DEF: 500,
    power: "Dark",
    type: "Common",
    price: 30,
    quantity: 1
  },
  {
    id: 18,
    name: "Fire Bug",
    image: "https://i.pinimg.com/736x/47/e1/49/47e149d2994ddd069412531fdcb5785c.jpg",
    ATK: 1100,
    DEF: 700,
    power: "Fire",
    type: "Common",
    price: 30,
    quantity: 1
  }
];


(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const read = key => { try { const v=JSON.parse(localStorage.getItem(key)); return Array.isArray(v)?v.filter(c=>c && typeof c==='object'):[]; } catch { return []; } };
  const write = (key,value) => { try { localStorage.setItem(key,JSON.stringify(value)); return true; } catch { notice('Storage unavailable. Changes could not be saved.'); return false; } };
  const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const same = (a,b) => String(a)===String(b);
  const canonical = c => cardsData.find(x=>same(x.id,c.id));
  const picture = c => '<img src="'+esc(c.image)+'" alt="'+esc(c.name)+'" loading="lazy" onerror="this.onerror=null;this.src=\'image/monster-card.jpeg\'">';
  const card = (c,actions='') => '<article class="game-card rarity-'+esc(c.type||'Common')+'">'+picture(c)+'<div class="card-body"><small>'+esc(c.type)+' · '+esc(c.power)+'</small><h3>'+esc(c.name)+'</h3><div class="stats"><span>ATK <b>'+esc(c.ATK)+'</b></span><span>DEF <b>'+esc(c.DEF)+'</b></span></div>'+actions+'</div></article>';
  const btn = (action,id,label) => '<button type="button" data-action="'+action+'" data-id="'+esc(id)+'">'+label+'</button>';
  function notice(message){ const el=$('notice'); if(el) { el.textContent=message; clearTimeout(notice.timer); notice.timer=setTimeout(()=>{el.textContent='';},4500); } }
  function owned(){ return read('myDeck').reduce((n,c)=>n+Math.max(0,Math.floor(Number(c.quantity)||1)),0); }
  function add(key,id){ const c=cardsData.find(x=>same(x.id,id)); if(!c)return; const list=read(key); if(list.some(x=>same(x.id,id)))return notice('Already added.'); if(key==='usercards' && c.quantity<=0)return notice('Out of stock.'); if(write(key,[...list,c]))notice(c.name+' added.'); render(); }
  function render(){
    const market=$('market-grid'), deck=$('deck-grid'), fav=$('favorite-grid'), cart=$('cart-list');
    if($('cart-count'))$('cart-count').textContent=read('usercards').length;
    if($('owned-count'))$('owned-count').textContent=owned();
    if(market){const term=$('search').value.trim().toLowerCase(), type=$('category').value; const list=cardsData.filter(c=>(type==='all'||c.type===type)&&[c.name,c.power,c.type].some(s=>s.toLowerCase().includes(term))); market.innerHTML=list.map(c=>card(c,'<p class="price">'+c.price+' credits · '+(c.quantity?'Available':'Sold out')+'</p><div class="actions">'+(c.quantity?btn('cart',c.id,'Add to cart'):'')+btn('favorite',c.id,'Save')+'</div>')).join('')||'<p>No matching cards.</p>';}
    if(deck)deck.innerHTML=read('myDeck').filter(canonical).map(c=>card({...canonical(c),quantity:c.quantity},'<p>Owned: '+esc(c.quantity||1)+'</p>')).join('')||'<p>Your collection is empty. <a href="market.html">Explore the market</a>.</p>';
    if(fav)fav.innerHTML=read('userFavouriteCards').filter(canonical).map(c=>card(canonical(c),'<div class="actions">'+btn('cart',c.id,'Add to cart')+btn('unfavorite',c.id,'Remove')+'</div>')).join('')||'<p>No saved cards yet.</p>';
    if(cart){const list=read('usercards').filter(canonical); cart.innerHTML=list.map(c=>{const x=canonical(c);return '<div class="cart-row"><strong>'+esc(x.name)+'</strong><span>'+x.price+' credits</span><input aria-label="Quantity for '+esc(x.name)+'" type="number" min="1" max="'+x.quantity+'" value="1" id="qty-'+x.id+'">'+btn('buy',x.id,'Collect')+btn('remove',x.id,'Remove')+'</div>';}).join('')||'<p>Your cart is empty.</p>';}
  }
  function buy(id){const c=cardsData.find(x=>same(x.id,id)), list=read('usercards'); if(!c||!list.some(x=>same(x.id,id)))return; const qty=Number($('qty-'+id)?.value); if(!Number.isInteger(qty)||qty<1||qty>c.quantity)return notice('Enter a valid quantity.'); const deck=read('myDeck'); const existing=deck.find(x=>same(x.id,id)); if(existing)existing.quantity=(Number(existing.quantity)||1)+qty; else deck.push({...c,quantity:qty}); if(write('myDeck',deck)){write('usercards',list.filter(x=>!same(x.id,id)));notice('Collected '+qty+' × '+c.name+' for '+qty*c.price+' credits (simulated).');render();}}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const {action,id}=b.dataset; if(action==='cart')add('usercards',id);if(action==='favorite')add('userFavouriteCards',id);if(action==='unfavorite'||action==='remove'){const key=action==='remove'?'usercards':'userFavouriteCards';write(key,read(key).filter(x=>!same(x.id,id)));render();}if(action==='buy')buy(id);if(action==='toggle-cart'){const d=$('cart-panel');if(d.open)d.close();else d.showModal();}if(action==='close-cart')$('cart-panel').close();});
  $('search')?.addEventListener('input',render);$('category')?.addEventListener('change',render);
  render();
  if(document.body.dataset.page==='play') initBattle();
  function initBattle(){
    const limit=5, stateKey='aetherion.match.v2';
    const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
    const starter=cardsData.filter(c=>c.type==='Common'||c.type==='Rare');
    let s=null, selected=null, mode='attack';
    function start(){const collection=read('myDeck').flatMap(c=>{const x=canonical(c);return x?Array.from({length:Math.min(5,Math.max(1,Math.floor(Number(c.quantity)||1)))},()=>x):[];});const pool=collection.length>=limit?collection:starter;const hand=shuffle(pool).slice(0,limit);const eligible=cardsData.filter(c=>c.quantity>0&&c.ATK<=Math.max(...hand.map(x=>x.ATK)));const enemy=shuffle(eligible.length>=limit?eligible:Array.from({length:limit},(_,i)=>eligible[i%eligible.length]||starter[i])).slice(0,limit);s={hand,enemy,player:Array(limit).fill(null),opponent:Array(limit).fill(null),score:[0,0],round:0,placed:false,finished:false,log:collection.length>=limit?'Battle started with your collection.':'Practice battle with a loaned starter deck.'};selected=null;persist();paint();}
    function persist(){try{localStorage.setItem(stateKey,JSON.stringify(s));}catch{notice('Match cannot be saved on this device.');}}
    try{const saved=JSON.parse(localStorage.getItem(stateKey));if(saved&&Array.isArray(saved.hand)&&Array.isArray(saved.enemy)&&saved.player?.length===limit&&saved.opponent?.length===limit&&saved.score?.length===2&&Number.isInteger(saved.round)&&saved.round>=0&&saved.round<=limit)s=saved;}catch{}
    function compact(c){return c?'<span class="mini-art">'+picture(c)+'</span><strong>'+esc(c.name)+'</strong><small>'+esc(c.mode||c.type)+' · ATK '+esc(c.ATK)+' / DEF '+esc(c.DEF)+'</small>':'<span class="empty-slot">Empty lane</span>';}
    function paint(){ $('round').textContent=s.finished?'Match complete':'Round '+Math.min(limit,s.round+1)+' / '+limit;$('score').textContent=s.score[0]+' : '+s.score[1];$('battle-log').textContent=s.log;$('hand').innerHTML=s.hand.map((c,i)=>'<button class="mini-card '+(selected===i?'selected':'')+'" data-hand="'+i+'" draggable="'+(!s.placed&&!s.finished)+'" '+(s.placed||s.finished?'disabled':'')+'>'+compact(c)+'</button>').join('')||'<p>Hand empty</p>';$('opponent').innerHTML=s.opponent.map(c=>'<div class="lane">'+compact(c)+'</div>').join('');$('player').innerHTML=s.player.map((c,i)=>'<button class="lane" data-lane="'+i+'" '+(s.placed||s.finished||c?'disabled':'')+' aria-label="Deploy to lane '+(i+1)+'">'+compact(c)+'</button>').join('');$('end-turn').disabled=s.finished||!s.placed;$('attack').setAttribute('aria-pressed',String(mode==='attack'));$('defense').setAttribute('aria-pressed',String(mode==='defense'));}
    function place(i){if(s.finished||s.placed||selected===null||!s.hand[selected]||s.player[i]||i<0||i>=limit)return;s.player[i]={...s.hand.splice(selected,1)[0],mode};selected=null;s.placed=true;s.log='Card deployed. End your turn to resolve combat.';persist();paint();}
    function end(){if(s.finished||!s.placed)return;const c=s.enemy.shift();if(c){const free=s.opponent.map((x,i)=>x?null:i).filter(i=>i!==null);const contested=free.filter(i=>s.player[i]);const lane=contested[0]??free[0];if(lane!==undefined)s.opponent[lane]={...c,mode:c.ATK>=c.DEF?'attack':'defense'};}const log=[];for(let i=0;i<limit;i++){const p=s.player[i],o=s.opponent[i];if(!p||!o)continue;const a=Number(p[p.mode==='defense'?'DEF':'ATK']),b=Number(o[o.mode==='defense'?'DEF':'ATK']);if(a>b){s.score[0]++;s.opponent[i]=null;log.push(p.name+' wins lane '+(i+1));}else if(a<b){s.score[1]++;s.player[i]=null;log.push(o.name+' wins lane '+(i+1));}else{s.player[i]=s.opponent[i]=null;log.push('Lane '+(i+1)+' draws');}}s.round++;s.placed=false;s.finished=s.round>=limit||s.hand.length===0||s.player.every(Boolean);s.log=s.finished?(s.score[0]>s.score[1]?'Victory!':s.score[0]<s.score[1]?'Defeat.':'Draw.')+' '+log.join(' · '):log.join(' · ')||'No opposing cards in the same lane.';persist();paint();}
    $('hand').addEventListener('click',e=>{const b=e.target.closest('[data-hand]');if(b&&!s.placed&&!s.finished){selected=Number(b.dataset.hand);paint();}});
    $('hand').addEventListener('dragstart',e=>{const b=e.target.closest('[data-hand]');if(b&&!s.placed&&!s.finished){selected=Number(b.dataset.hand);e.dataTransfer.setData('text/plain',String(selected));}});
    $('player').addEventListener('click',e=>{const b=e.target.closest('[data-lane]');if(b)place(Number(b.dataset.lane));});
    $('player').addEventListener('dragover',e=>{if(e.target.closest('[data-lane]'))e.preventDefault();});
    $('player').addEventListener('drop',e=>{const b=e.target.closest('[data-lane]');if(b){e.preventDefault();place(Number(b.dataset.lane));}});
    $('attack').addEventListener('click',()=>{mode='attack';paint();});$('defense').addEventListener('click',()=>{mode='defense';paint();});$('end-turn').addEventListener('click',end);$('new-match').addEventListener('click',()=>{if(s.finished||confirm('Start a new match? Current battle progress will be lost.'))start();});
    if(s)paint();else start();
  }
})();
