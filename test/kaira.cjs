const assert=require('node:assert/strict'),E=require('../engine'),D=E.D;
const m=E.migrateMeta({kills:9,heroXp:{sera:321}});
assert(!E.heroUnlocked(m,'kaira'));m.kills++;assert(E.heroUnlocked(m,'kaira'));
assert(E.heroUnlocked(E.migrateMeta({ach:{boss_morgana:123}}),'kaira'));
assert.equal(m.heroXp.sera,321);
assert.equal(Object.values(D.CARDS).filter(c=>c.cls==='spear').length,15);
assert.equal(require('../story').kaira.length,5);
for(const [id,n] of [['ka_break',17],['ka_hold',14]]){
 const x=E.newRun('kaira',24);E.startCombat(x,['morgana'],'boss');
 const c=x.combat;c.hand=[{uid:901,id:'ka_guard'},{uid:902,id:'ka_strike'},{uid:903,id}];
 c.enemies[0].block=0;c.enemies[0].st={};c.energy=4;
 assert.equal(c.p.gale,1);
 for(const u of [901,902])assert(E.playCard(x,u,0).ok);
 assert.equal(c.p.gale,3);
 const r=JSON.parse(JSON.stringify(x)),z=r.combat,prev=z.enemies[0].hp,armor=z.p.block;
 assert(E.describe(E.cardDef(id),{p:z.p,target:z.enemies[0]}).includes(String(n)));
 assert(E.playCard(r,903,0).ok);assert.equal(z.p.gale,0);
 assert.equal(armor+2+(id==='ka_hold'?n:0),z.p.block);
 assert.equal(prev-z.enemies[0].hp,id==='ka_break'?n:0);
 assert(!E.playCard(r,903,0).ok);
}
const w=E.newRun('kaira',1);w.won=w.over=true;E.recordRun(m,w);E.checkAchievements(m,w);assert(E.galleryUnlocked(m,'g_kaira'));
console.log('PASS Kaira unlock, 15 cards, 5 stories, stance restore, previews, rewards');
