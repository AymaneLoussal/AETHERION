/* Pure battle rules; also usable from Node for regression tests. */
(function(root){
  const cost=c=>({Common:1,Rare:2,Epic:3,Legendary:4,Mythic:5}[c.type]||1);
  const power=(c,mode)=>Math.round((mode==='defense'?c.DEF*1.65:c.ATK)/100);
  const energy=round=>Math.min(5,2+round);
  const shuffle=(a,rng=Math.random)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
  function refill(hand,deck,n=1){while(n-->0&&deck.length&&hand.length<5)hand.push(deck.shift());}
  function setup(pool,rng=Math.random){
    const deck=shuffle(pool,rng), hand=[];
    // Ensure an affordable opening card whenever the deck contains one.
    const i=deck.findIndex(c=>cost(c)<=2);if(i>=0)hand.push(deck.splice(i,1)[0]);
    refill(hand,deck,5-hand.length);return {hand,deck};
  }
  function canDeploy(s,index,lane){return !s.finished&&!s.placed&&Number.isInteger(index)&&Number.isInteger(lane)&&lane>=0&&lane<s.player.length&&!!s.hand[index]&&!s.player[lane]&&cost(s.hand[index])<=s.energy;}
  function deploy(s,index,lane,mode){if(!canDeploy(s,index,lane)||!['attack','defense'].includes(mode))return false;const c=s.hand.splice(index,1)[0];s.energy-=cost(c);s.player[lane]={...c,mode};s.placed=true;return true;}
  function resolve(s){
    const logs=[],events=[];let damage=[0,0];
    for(let i=0;i<s.player.length;i++){
      const p=s.player[i],o=s.opponent[i];if(!p&&!o)continue;
      if(p&&o){
        const a=power(p,p.mode),b=power(o,o.mode);
        if(a===b){s.player[i]=s.opponent[i]=null;events.push({lane:i,type:'tie',damage:0});logs.push('Lane '+(i+1)+': both champions fall.');continue;}
        const side=a>b?0:1,winner=side===0?p:o;
        const hit=winner.mode==='attack'?Math.max(3,Math.ceil(Math.abs(a-b)/4)):0;
        damage[1-side]+=hit;s.score[side]++;
        if(side===0)s.opponent[i]=null;else s.player[i]=null;
        events.push({lane:i,type:hit?'clash':'guard',side,damage:hit});
        logs.push(winner.name+' wins lane '+(i+1)+(hit?' · '+hit+' damage':' · guarded'));
      }else{
        const champ=p||o,side=p?0:1;
        if(champ.mode==='attack'){const hit=Math.max(3,Math.ceil(power(champ,'attack')/6));damage[1-side]+=hit;events.push({lane:i,type:'strike',side,damage:hit});logs.push(champ.name+' strikes for '+hit);}
      }
    }
    s.hp=s.hp.map((hp,i)=>Math.max(0,hp-damage[i]));s.round++;s.placed=false;s.energy=energy(s.round);s.finished=s.round>=s.maxRounds||s.hp.some(h=>h===0);
    if(!s.finished){refill(s.hand,s.deck);refill(s.enemy,s.enemyDeck);}
    return {events,logs,damage};
  }
  const rules={cost,power,energy,shuffle,refill,setup,canDeploy,deploy,resolve};
  if(typeof module!=='undefined'&&module.exports)module.exports=rules;else root.AetherionRules=rules;
})(typeof globalThis!=='undefined'?globalThis:this);
