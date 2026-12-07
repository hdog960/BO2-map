import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read=name=>fs.readFileSync(new URL('../'+name,import.meta.url),'utf8');
const context={window:{}};
vm.runInNewContext(read('die-rise-data.js'),context);
const map=context.window.DIE_RISE_DATA;
const zones=new Set(map.zones.map(zone=>zone.id));
const items=new Map(map.items.map(item=>[item.id,item]));

test('Die Rise map records reference known sites and each map category has a marker',()=>{
 assert.equal(items.size,map.items.length,'unique item ids');
 for(const item of map.items){
  assert.ok(zones.has(item.zone),item.id);
  assert.ok(item.alternateZones?.every(zone=>zones.has(zone))??true,item.id);
  assert.ok(map.types[item.type],item.id);
  assert.equal(item.mapMode==='site-callout',Boolean(map.map.symbols[item.type]),item.id);
 }
 for(const type of Object.keys(map.map.symbols)){
  assert.ok(map.items.some(item=>item.type===type),type);
 }
 assert.equal(map.items.filter(item=>item.type==='perk').length,6);
 assert.equal(map.items.filter(item=>item.type==='mahjong').length,11);
 assert.equal(map.items.filter(item=>item.id.startsWith('elevator-')&&item.type==='symbol').length,4);
 assert.equal(map.items.filter(item=>item.name.startsWith('Achievement:')).length,7);
 assert.equal(items.get('pack-a-punch').type,'punch');
 assert.ok(!map.map.symbols.turbine);
});

test('all three Die Rise craftables link four part slots and a workbench',()=>{
 assert.deepEqual(Array.from(map.builds,build=>build.name),['Trample Steam','Sliquifier','NAV Table']);
 for(const build of map.builds){
  const bench=items.get(build.benchItemId);
  assert.equal(bench.type,'bench');
  assert.equal(bench.zone,build.zone);
  assert.equal(bench.buildId,build.id);
  assert.equal(build.parts.length,4);
  build.parts.forEach(([, , references],slot)=>{
   assert.ok(references.length);
   for(const ref of references){
    const part=items.get(ref);
    assert.equal(part.type,'part');
    assert.equal(part.buildId,build.id);
    assert.equal(part.buildPartIndex,slot);
   }
  });
 }
});

test('High Maintenance shares setup and finale while preserving route-specific instructions',()=>{
 const {maxis,richtofen}=map.quests;
 for(let slot=0;slot<4;slot++)assert.equal(maxis[slot],richtofen[slot]);
 assert.equal(maxis.at(-1),richtofen.at(-1));
 for(const route of [maxis,richtofen]){
  for(const step of route){
   assert.ok(zones.has(step.zone));
   assert.ok(step.note&&step.actions.length&&step.confirm&&step.warning,step.title);
   if(step.tool)assert.ok(map.builds.some(build=>build.id===step.tool),step.title);
  }
 }
 assert.match(maxis.flatMap(step=>step.actions).join(' '),/Krauss Refibrillator/);
 assert.match(richtofen.flatMap(step=>step.actions).join(' '),/20 shots per orb/);
 assert.equal(map.questGuide.maxis.players,'4 players');
 assert.equal(map.questGuide.richtofen.power,'ON throughout');
});

test('High Maintenance safeguards and both opposing Maxis launcher pairs',()=>{
 const maxis=map.quests.maxis.flatMap(s=>[s.note,...s.actions,s.confirm,s.warning]).join(' ');
 const richtofen=map.quests.richtofen.flatMap(s=>[s.note,...s.actions,s.confirm,s.warning]).join(' ');
 assert.match(maxis,/escalator-bottom lion ↔ rooftop lion beside the two adjacent elevators/);
 assert.match(maxis,/lobby lion ↔ rooftop lion beside the lone elevator/);
 assert.match(maxis,/No player needs to go down or be revived/);
 assert.match(richtofen,/four stations register/);
 assert.match(richtofen,/locks out Maxis/);
 assert.match(map.questGuide.maxis.prep.join(' '),/Prior completion/);
 assert.match(map.questGuide.maxis.result,/non-permanent/);
 assert.equal(map.quests.maxis.length,11);assert.equal(map.quests.richtofen.length,8);
});
test('Mahjong solver handles 576 color permutations and invalid observations',()=>{
 const {solveMahjong,colors}=map.questTools,dirs=['North','East','South','West'];
 const perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]];
 for(const w of perms(Array.from(colors)))for(const n of perms(Array.from(colors))){
  const result=solveMahjong(w,n);assert.equal(result.status,'ready');
  assert.deepEqual(Array.from(result.order),n.map(c=>dirs[w.indexOf(c)]));
 }
 assert.equal(solveMahjong(['Red','Red','',''],colors).status,'duplicate');
 assert.equal(solveMahjong(['Red','','',''],colors).status,'incomplete');
 assert.equal(solveMahjong(['Purple','','',''],colors).status,'invalid');
 assert.equal(solveMahjong(null,colors).status,'invalid');
});
