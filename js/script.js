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
  const picture = (c, immediate=false) => '<img src="'+esc(c.image)+'" alt="'+esc(c.name)+'" loading="'+(immediate?'eager':'lazy')+'" decoding="async" fetchpriority="'+(immediate?'auto':'low')+'" class="champion-image" onerror="this.onerror=null;this.src=\'image/monster-card.jpeg\'">';
  const rarityCost=c=>({Common:1,Rare:2,Epic:3,Legendary:4,Mythic:5}[c.type]||1);
  const card = (c,actions='') => '<article class="game-card rarity-'+esc(c.type||'Common')+'"><button type="button" class="card-art" data-action="preview" data-id="'+esc(c.id)+'" aria-label="Inspect '+esc(c.name)+'">'+picture(c)+'<span class="card-energy" title="Energy cost">✦ '+rarityCost(c)+'</span><span class="inspect-label">Inspect champion ↗</span></button><div class="card-body"><small class="rarity-name">'+esc(c.type)+' · '+esc(c.power)+'</small><h3>'+esc(c.name)+'</h3><div class="stats"><span>⚔ ATK <b>'+esc(c.ATK)+'</b></span><span>◈ DEF <b>'+esc(c.DEF)+'</b></span></div>'+actions+'</div></article>';
  let previewId=null;
  function paintPreview(){
    if(previewId===null)return;
    const c=cardsData.find(x=>same(x.id,previewId)),target=$('preview-content');if(!c||!target)return;
    const fav=read('userFavouriteCards').some(x=>same(x.id,c.id)),cart=read('usercards').some(x=>same(x.id,c.id)),owned=read('myDeck').find(x=>same(x.id,c.id));
    target.innerHTML='<div class="preview-layout rarity-'+esc(c.type)+'"><div class="preview-art">'+picture(c,true)+'</div><div class="preview-info"><p class="eyebrow rarity-name">'+esc(c.type)+' · '+esc(c.power)+'</p><h2 id="preview-title">'+esc(c.name)+'</h2><div class="preview-stats"><div><small>ATTACK</small><strong>'+c.ATK+'</strong></div><div><small>DEFENSE</small><strong>'+c.DEF+'</strong></div><div><small>ENERGY</small><strong>'+rarityCost(c)+'</strong></div></div><p>'+c.price+' simulated credits · '+(c.quantity?'Available':'Sold out')+'</p><p>Owned: '+(owned?Number(owned.quantity)||1:0)+'</p><div class="actions"><button class="primary" type="button" data-action="cart" data-id="'+c.id+'" '+(!c.quantity||cart?'disabled':'')+'>'+(cart?'✓ In cart':c.quantity?'Add to cart':'Sold out')+'</button><button class="market-save" type="button" data-action="'+(fav?'unfavorite':'favorite')+'" data-id="'+c.id+'" aria-pressed="'+fav+'">'+(fav?'♥ Favourited':'♡ Favourite')+'</button></div></div></div>';
  }
  function openPreview(id){previewId=id;paintPreview();const dialog=$('champion-preview');if(dialog&&!dialog.open)dialog.showModal();}
  $('champion-preview')?.addEventListener('close',()=>{previewId=null;});
  const navToggle=document.querySelector('.nav-toggle');
  navToggle?.addEventListener('click',()=>{const open=navToggle.getAttribute('aria-expanded')!=='true';navToggle.setAttribute('aria-expanded',String(open));$('main-nav').classList.toggle('is-open',open);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navToggle?.getAttribute('aria-expanded')==='true'){navToggle.setAttribute('aria-expanded','false');$('main-nav').classList.remove('is-open');navToggle.focus();}});
  const btn = (action,id,label) => '<button type="button" data-action="'+action+'" data-id="'+esc(id)+'">'+label+'</button>';
  function notice(message){ const el=$('notice'); if(el) { el.textContent=message; clearTimeout(notice.timer); notice.timer=setTimeout(()=>{el.textContent='';},4500); } }
  function owned(){ return read('myDeck').reduce((n,c)=>n+Math.max(0,Math.floor(Number(c.quantity)||1)),0); }
  function add(key,id){ const c=cardsData.find(x=>same(x.id,id)); if(!c)return; const list=read(key); if(list.some(x=>same(x.id,id)))return notice('Already added.'); if(key==='usercards' && c.quantity<=0)return notice('Out of stock.'); if(write(key,[...list,c]))notice(c.name+' added.'); render(); }
  function render(){
    const market=$('market-grid'), deck=$('deck-grid'), fav=$('favorite-grid'), cart=$('cart-list');
    if($('cart-count'))$('cart-count').textContent=read('usercards').length;
    if($('owned-count'))$('owned-count').textContent=owned();
    const favourites=read('userFavouriteCards').filter(canonical),collection=read('myDeck').filter(canonical);
    document.querySelectorAll('.fav-count').forEach(el=>el.textContent=favourites.length);
    if($('favorite-total'))$('favorite-total').textContent=favourites.length;
    if($('vault-owned'))$('vault-owned').textContent=owned();
    if($('vault-unique'))$('vault-unique').textContent=new Set(collection.map(x=>String(x.id))).size+' / '+cardsData.length;
    if($('vault-rarity'))$('vault-rarity').textContent=['Mythic','Legendary','Epic','Rare','Common'].find(t=>collection.some(c=>canonical(c).type===t))||'—';
    if($('featured-grid'))$('featured-grid').innerHTML=cardsData.filter(c=>c.type==='Mythic'&&c.quantity>0).slice(0,4).map(c=>card(c,'<div class="actions"><button class="market-buy" data-action="preview" data-id="'+c.id+'">Inspect champion ↗</button></div>')).join('');
    paintPreview();
    if(market){
      const term=$('search').value.trim().toLowerCase(),type=$('category').value,sort=$('sort-cards').value;
      const list=cardsData.filter(c=>(type==='all'||c.type===type)&&[c.name,c.power,c.type].some(s=>s.toLowerCase().includes(term)));
      if(sort==='atk')list.sort((a,b)=>b.ATK-a.ATK);if(sort==='def')list.sort((a,b)=>b.DEF-a.DEF);if(sort==='price')list.sort((a,b)=>a.price-b.price);
      const inCart=read('usercards'),saved=read('userFavouriteCards');
      $('market-count').textContent=list.length+' / '+cardsData.length+' champions';
      market.innerHTML=list.map(c=>{
        const added=inCart.some(x=>same(x.id,c.id)),favorite=saved.some(x=>same(x.id,c.id));
        const cartButton=c.quantity?'<button type="button" class="market-buy" data-action="cart" data-id="'+c.id+'" '+(added?'disabled':'')+'>'+(added?'✓ In cart':'Add to cart')+'</button>':'<button type="button" class="market-buy" disabled>Sold out</button>';
        const saveButton='<button type="button" class="market-save" data-action="'+(favorite?'unfavorite':'favorite')+'" data-id="'+c.id+'" aria-pressed="'+favorite+'" aria-label="'+(favorite?'Remove from saved':'Save')+' '+esc(c.name)+'">'+(favorite?'♥ Favourited':'♡ Favourite')+'</button>';
        return card(c,'<div class="market-price"><strong>'+c.price+' <small>credits</small></strong><span class="stock '+(c.quantity?'available':'sold-out')+'">'+(c.quantity?'Available':'Sold out')+'</span></div><div class="actions">'+cartButton+saveButton+'</div>');
      }).join('')||'<div class="market-empty"><h2>No champions found</h2><p>Try a different name, power or rarity.</p></div>';
    }
    if(deck)deck.innerHTML=read('myDeck').filter(canonical).map(c=>card({...canonical(c),quantity:c.quantity},'<p>Owned: '+esc(c.quantity||1)+'</p>')).join('')||'<div class="market-empty"><span class="empty-sigil">◇</span><h2>Your vault awaits.</h2><p>Collect your first champion to start building a deck.</p><a class="primary" href="market.html">Explore the market ↗</a></div>';
    if(fav)fav.innerHTML=read('userFavouriteCards').filter(canonical).map(c=>card(canonical(c),'<div class="actions">'+btn('cart',c.id,'Add to cart')+btn('unfavorite',c.id,'Remove')+'</div>')).join('')||'<div class="market-empty"><span class="empty-sigil">♡</span><h2>No favourites yet.</h2><p>Save champions from the market to build your wish list.</p><a class="primary" href="market.html">Discover champions ↗</a></div>';
    if(cart){const list=read('usercards').filter(canonical); cart.innerHTML=list.map(c=>{const x=canonical(c);return '<div class="cart-row"><strong>'+esc(x.name)+'</strong><span>'+x.price+' credits</span><input aria-label="Quantity for '+esc(x.name)+'" type="number" min="1" max="'+x.quantity+'" value="1" id="qty-'+x.id+'">'+btn('buy',x.id,'Collect')+btn('remove',x.id,'Remove')+'</div>';}).join('')||'<p>Your cart is empty.</p>'; if(list.length)cart.insertAdjacentHTML('beforeend','<div class="cart-summary"><strong id="cart-total"></strong><button class="primary" data-action="buy-all">Collect all</button></div>'); updateTotal();}
  }
  function cartSelection(ids){
    return read('usercards').filter(x=>!ids||ids.some(id=>same(id,x.id))).map(x=>({card:canonical(x),qty:Number($('qty-'+x.id)?.value)}));
  }
  function validSelection(items){return items.length>0&&items.every(({card,qty})=>card&&Number.isInteger(qty)&&qty>=1&&qty<=card.quantity);}
  function updateTotal(){const el=$('cart-total');if(!el)return;const items=cartSelection();el.textContent=validSelection(items)?items.reduce((n,x)=>n+x.qty*x.card.price,0)+' credits total':'Check quantities';}
  function collect(ids){
    const items=cartSelection(ids); if(!validSelection(items))return notice('Check every selected quantity before collecting.');
    const deck=read('myDeck'), oldCart=read('usercards'), previous=JSON.stringify(deck);
    for(const {card,qty} of items){const existing=deck.find(x=>same(x.id,card.id));if(existing)existing.quantity=(Number(existing.quantity)||1)+qty;else deck.push({...card,quantity:qty});}
    if(!write('myDeck',deck))return;
    if(!write('usercards',oldCart.filter(x=>!items.some(y=>same(y.card.id,x.id))))){try{localStorage.setItem('myDeck',previous);}catch{}return;}
    notice('Collected '+items.reduce((n,x)=>n+x.qty,0)+' cards · '+items.reduce((n,x)=>n+x.qty*x.card.price,0)+' simulated credits');render();
  }
  function buy(id){collect([id]);}
  $('cart-list')?.addEventListener('input',updateTotal);
  document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const {action,id}=b.dataset; if(action==='cart')add('usercards',id);if(action==='favorite')add('userFavouriteCards',id);if(action==='unfavorite'||action==='remove'){const key=action==='remove'?'usercards':'userFavouriteCards';write(key,read(key).filter(x=>!same(x.id,id)));render();}if(action==='preview')openPreview(id);if(action==='close-preview')$('champion-preview').close();if(action==='buy')buy(id);if(action==='buy-all')collect();if(action==='toggle-cart'){const d=$('cart-panel');if(d.open)d.close();else d.showModal();}if(action==='close-cart')$('cart-panel').close();});
  $('search')?.addEventListener('input',render);$('category')?.addEventListener('change',render);$('sort-cards')?.addEventListener('change',render);
  render();
  if(document.body.dataset.page==='play') initBattle();
  function initBattle(){
    const R=window.AetherionRules,limit=5,stateKey='aetherion.match.v4',maxRounds=7;
    const {cost,power,shuffle}=R,maxEnergy=R.energy;
    const starter=cardsData.filter(c=>c.type==='Common'||c.type==='Rare');
    let s=null,selected=null,mode='attack',busy=false,timer=null;
    const empty=()=>Array(limit).fill(null);
    function start(){
      clearTimeout(timer);busy=false;selected=null;mode='attack';
      const collection=read('myDeck').flatMap(c=>{const x=canonical(c);return x?Array.from({length:Math.min(3,Math.max(1,Math.floor(Number(c.quantity)||1)))},()=>x):[];});
      const practice=collection.length<5;
      const pool=practice?[...starter,...starter.filter(c=>c.type==='Rare')]:collection;
      const player=R.setup(shuffle(pool).slice(0,12));
      const average=pool.reduce((n,c)=>n+cost(c),0)/pool.length;
      const candidates=cardsData.filter(c=>c.quantity>0&&cost(c)<=Math.min(5,Math.ceil(average)+1));
      const rival=R.setup(shuffle([...candidates,...candidates]).slice(0,12));
      s={...player,enemy:rival.hand,enemyDeck:rival.deck,player:empty(),opponent:empty(),hp:[100,100],score:[0,0],round:0,maxRounds,energy:2,placed:false,finished:false,log:[practice?'Practice duel · loaned starter cards.':'Collection duel · your cards are safe.'],last:[],damage:[0,0]};
      persist();paint();
    }
    function persist(){try{localStorage.setItem(stateKey,JSON.stringify(s));}catch{notice('Match cannot be saved on this device.');}}
    try{const v=JSON.parse(localStorage.getItem(stateKey));if(v&&['hand','deck','enemy','enemyDeck','log','last','damage'].every(k=>Array.isArray(v[k]))&&v.player?.length===limit&&v.opponent?.length===limit&&v.hp?.length===2&&v.score?.length===2&&v.maxRounds===maxRounds&&Number.isInteger(v.round)&&v.round>=0&&v.round<=maxRounds&&Number.isFinite(v.energy))s=v;}catch{}
    function compact(c){return c?'<span class="mini-art">'+picture(c,true)+'</span><strong>'+esc(c.name)+'</strong><small>'+esc(c.mode||c.type)+'</small><span class="mini-stats">⚔ '+power(c,'attack')+' · ◈ '+power(c,'defense')+'</span><span class="cost-gem">'+cost(c)+'</span>':'<span class="empty-slot">Empty</span>';}
    function paint(){
      const previousScroll=$('hand').scrollLeft;
      $('round').textContent=s.finished?'Match complete':'Round '+Math.min(maxRounds,s.round+1)+' / '+maxRounds;
      $('score').textContent=s.hp[0]+' : '+s.hp[1];$('hp-you').value=s.hp[0];$('hp-rival').value=s.hp[1];
      $('energy').textContent=s.energy+' / '+maxEnergy(s.round);$('energy-orbs').innerHTML=Array.from({length:maxEnergy(s.round)},(_,i)=>'<i class="'+(i<s.energy?'charged':'')+'"></i>').join('');
      $('battle-log').textContent=s.log[0];$('battle-history').innerHTML=s.log.slice(1,9).map(x=>'<li>'+esc(x)+'</li>').join('');
      $('deck-left').textContent=s.deck.length;$('rival-hand').textContent=s.enemy.length;
      const current=s.hand[selected];
      $('selection-hint').textContent=s.finished?'Start a new duel to play again.':busy?'The rival is making a move…':s.placed?'Champion deployed. Resolve turn or undo.':current?'Selected: '+current.name+' · '+mode+' · tap a glowing lane.':'Tap a card, choose a stance, then tap a lane.';
      $('hand').innerHTML=s.hand.map((c,i)=>'<button class="mini-card rarity-'+esc(c.type)+' '+(selected===i?'selected':'')+'" data-hand="'+i+'" draggable="'+(!busy&&!s.placed&&!s.finished&&cost(c)<=s.energy)+'" '+(busy||s.placed||s.finished||cost(c)>s.energy?'disabled':'')+' aria-pressed="'+(selected===i)+'" aria-label="'+esc(c.name)+', '+cost(c)+' energy">'+compact(c)+'</button>').join('')||'<p>Hand empty</p>';
      $('hand').scrollLeft=previousScroll;
      const effect=i=>{const e=s.last.find(x=>x.lane===i);return e?'<span class="impact-text">'+(e.damage?'−'+e.damage:e.type==='guard'?'GUARD':'CLASH')+'</span>':'';};
      $('opponent').innerHTML=s.opponent.map((c,i)=>'<div class="lane '+(s.last.some(x=>x.lane===i)?'clash':'')+'">'+compact(c)+effect(i)+'</div>').join('');
      $('player').innerHTML=s.player.map((c,i)=>'<button class="lane '+(s.last.some(x=>x.lane===i)?'clash':'')+' '+(!busy&&R.canDeploy(s,selected,i)?'target':'')+'" data-lane="'+i+'" '+(busy||!R.canDeploy(s,selected,i)?'disabled':'')+' aria-label="Deploy to lane '+(i+1)+'">'+compact(c)+'</button>').join('');
      $('end-turn').disabled=busy||s.finished;$('end-turn').textContent=busy?'Resolving…':s.placed?'Resolve turn':'Pass turn';
      $('undo').disabled=busy||s.finished||!s.placed||!s.pending;$('attack').setAttribute('aria-pressed',String(mode==='attack'));$('defense').setAttribute('aria-pressed',String(mode==='defense'));
      $('attack').disabled=$('defense').disabled=busy||s.placed||s.finished;$('new-match').disabled=busy;
      $('arena-result').textContent=s.finished?(s.hp[0]>s.hp[1]?'VICTORY':s.hp[0]<s.hp[1]?'DEFEAT':'DRAW'):'';
      $('arena-result').classList.toggle('visible',s.finished);
    }
    function addLog(message){s.log.unshift(message);s.log=s.log.slice(0,15);}
    function place(i){
      if(busy||!R.deploy(s,selected,i,mode))return;
      s.pending={lane:i,index:selected};selected=null;s.last=[];addLog('Champion deployed. Resolve your turn when ready.');persist();paint();$('player').children[i].classList.add('summon');
    }
    function undo(){if(busy||!s.pending||!s.placed)return;const {lane,index}=s.pending,c=s.player[lane];if(!c)return;const {mode:stance,...card}=c;s.hand.splice(index,0,card);s.energy+=cost(card);s.player[lane]=null;s.placed=false;s.pending=null;selected=index;mode=stance;addLog('Deployment undone.');persist();paint();}
    function rivalMove(){
      const free=s.opponent.map((c,i)=>c?null:i).filter(i=>i!==null),budget=maxEnergy(s.round),options=[];
      for(const i of free)for(let j=0;j<s.enemy.length;j++){const c=s.enemy[j];if(cost(c)>budget)continue;for(const stance of ['attack','defense']){const p=s.player[i],value=power(c,stance),op=p?power(p,p.mode):0;const utility=p?(value>op?25:value===op?8:-10)+Math.min(12,Math.abs(value-op)/5):stance==='attack'?value/6:1;options.push({i,j,stance,utility:utility-cost(c)*.5+Math.random()*3});}}
      options.sort((a,b)=>b.utility-a.utility);const best=options[0];if(best)s.opponent[best.i]={...s.enemy.splice(best.j,1)[0],mode:best.stance};
    }
    function resolve(){
      const result=R.resolve(s);s.last=result.events;s.damage=result.damage;s.pending=null;busy=false;selected=null;
      for(const log of result.logs.reverse())addLog(log);
      addLog(s.finished?(s.hp[0]>s.hp[1]?'Victory!':s.hp[0]<s.hp[1]?'Defeat.':'Draw.')+' Final health '+s.hp.join(' – '):'Round '+(s.round+1)+' · Energy restored · Draw up to one card.');persist();paint();
      for(const [i,id] of ['hp-you','hp-rival'].entries())if(result.damage[i]){const el=$(id).parentElement;el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');}
    }
    function end(){if(busy||s.finished)return;busy=true;selected=null;s.last=[];rivalMove();addLog('Rival responds…');paint();$('arena').classList.add('resolving');timer=setTimeout(()=>{$('arena').classList.remove('resolving');resolve();},matchMedia('(prefers-reduced-motion: reduce)').matches?0:700);}
    $('hand').addEventListener('click',e=>{const b=e.target.closest('[data-hand]');if(b&&!b.disabled&&!busy){const i=Number(b.dataset.hand);selected=selected===i?null:i;paint();if(matchMedia('(max-width: 700px)').matches&&selected!==null)$('selection-hint').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}});
    $('hand').addEventListener('dragstart',e=>{const b=e.target.closest('[data-hand]');if(b&&!b.disabled&&!busy){selected=Number(b.dataset.hand);e.dataTransfer.setData('text/plain',String(selected));}else e.preventDefault();});
    $('player').addEventListener('click',e=>{const b=e.target.closest('[data-lane]');if(b)place(Number(b.dataset.lane));});
    $('player').addEventListener('dragover',e=>{if(e.target.closest('[data-lane]'))e.preventDefault();});
    $('player').addEventListener('drop',e=>{const b=e.target.closest('[data-lane]');if(b){e.preventDefault();place(Number(b.dataset.lane));}});
    $('attack').addEventListener('click',()=>{mode='attack';paint();});$('defense').addEventListener('click',()=>{mode='defense';paint();});$('end-turn').addEventListener('click',end);$('undo').addEventListener('click',undo);
    $('new-match').addEventListener('click',()=>{if(!busy&&(s.finished||confirm('Start a new match? Current battle progress will be lost.')))start();});
    if(s)paint();else start();
  }
})();
