/* Original BO2 Die Rise field notes and a schematic of its floor groups. */
window.DIE_RISE_DATA = (function () {
 const zones = [
  {id:"spawn", name:"Spawn & Lion Lobby", group:"Spawn building", x:132, y:116, quick:true,
   description:"Olympia, the two lion statues and the freight elevator are in the lobby. The first double doors lead to the M14 and Quick Revive landing."},
  {id:"trample", name:"Trample Steam Floors", group:"Spawn building", x:132, y:244, quick:true,
   description:"Follow the passenger elevator landings below the lobby to the Trample Steam bench. The PDW-57 landing above the bench has the Die Rise Navcard."},
  {id:"mall", name:"Mall & Food Court", group:"Spawn building", x:132, y:369,
   description:"Broken stairs from the upper spawn building lead to the SVU-AS and Food Court. The opening near the box is a route toward the inverted tower."},
  {id:"freight", name:"Freight Landing", group:"Spawn building", x:132, y:493,
   description:"The freight car falls here from spawn. Pick up an elevator key in the corridor, then cross the gap toward the Power Building."},
  {id:"inverted", name:"Upside-Down Building", group:"Inverted building", x:355, y:270, quick:true,
   description:"The Mystery Box starts beside the M16 in the inverted rooms. Descend the broken shaft for Galvaknuckles and the AN-94 area."},
  {id:"buddha", name:"Buddha Room", group:"Inverted building", x:355, y:421,
   description:"The lower room with the Buddha statues is the site of Maxis’s kill and upgraded Ballistic Knife steps. Check the upper ledge for a Mahjong tile and a teddy bear."},
  {id:"roof", name:"Dragon Rooftop", group:"Power building", x:553, y:116, quick:true,
   description:"Two dragons overlook the radio tower. The NAV Table workbench sits below the tower ramp. The roof has a return jump toward the spawn building."},
  {id:"power", name:"Power & Sewing Room", group:"Power building", x:553, y:292, quick:true,
   description:"Open the green door and flip the switch by the sewing machines. Four passenger shafts in this building carry Juggernog, Double Tap, Mule Kick and Pack-a-Punch."},
  {id:"workshop", name:"Sliquifier & Showers", group:"Power building", x:553, y:459,
   description:"The Sliquifier bench is below the power room. Nearby areas include the bank showers, weapon locker, kitchen and lower AK-74u ledge."}
 ];

 const types = {
  perk:{name:"Perks", color:"#79d2a0", short:"P"},
  part:{name:"Parts", color:"#dbb274", short:"+"},
  bench:{name:"Workbenches", color:"#9fd7d2", short:"B"},
  paid:{name:"Paid doors", color:"#e79a68", short:"$"},
  box:{name:"Mystery Box", color:"#bba2f1", short:"?"},
  lift:{name:"Elevators & keys", color:"#72c8df", short:"↕"},
  route:{name:"Jumps & drops", color:"#f3b777", short:"→"},
  power:{name:"Power switch", color:"#f3d36e", short:"⚡"},
  punch:{name:"Pack-a-Punch", color:"#f0a1b6", short:"UP"},
  symbol:{name:"Quest symbols", color:"#dcb982", short:"◎"},
  mahjong:{name:"Mahjong tiles", color:"#c8ddb0", short:"M"},
  weapon:{name:"Wall buys", color:"#8ba9e3", short:"W"},
  secret:{name:"Secrets & achievements", color:"#b5c58b", short:"★"}
 };
 const mapTypes = ["perk","part","bench","paid","box","lift","route","power","punch","symbol","mahjong"];
 const map = {
  overviewCategories:1,
  calloutOffsets:[[67,0],[-67,0],[0,63],[0,-60],[60,54],[-60,54],[60,-52],[-60,-52]],
  symbols:Object.fromEntries(mapTypes.map(type=>[type,type==="bench"?"⚒":types[type].short])),
  labels:Object.fromEntries(mapTypes.map(type=>[type,types[type].name])),
  priority:Object.fromEntries(["lift","route","power","punch","perk","box","bench","paid","part","symbol","mahjong"].map((type,index)=>[type,index])),
  worldLabels:[
   ["SPAWN & LIONS",132,66], ["TRAMPLE STEAM",132,193], ["FOOD COURT",132,318],
   ["FREIGHT LANDING",132,443], ["UPSIDE-DOWN",355,219], ["BUDDHA ROOM",355,366],
   ["DRAGON ROOF",553,66], ["POWER ROOM",553,241], ["SLIQUIFIER / BANK",553,407]
  ],
  cornerLabels:[["NOT TO SCALE",486,555]]
 };
 const items = [];
 function add(type,zone,id,name,room,price,detail,extra={}) {
  const mapped = mapTypes.includes(type);
  const mapReason = mapped
   ? "Marker identifies the floor group or site. Use the room notes to find the feature in-game."
   : "Field Index reference.";
  items.push({id,type,zone,name,room,price,detail,mapMode:mapped?"site-callout":"index-only",mapReason,...extra});
  return id;
 }

 add("perk","spawn","quick-revive","Quick Revive","Fixed shaft just beyond the first lobby doors","1500","Co-op price. In solo it costs 500 and can be bought without turning on main power.");
 add("perk","trample","speed-cola","Speed Cola","One of two shuffled spawn-building shafts","3000","Check the shaft off the upper hall and the lower shaft below the Trample Steam bench. The other shaft carries Who’s Who.");
 add("perk","trample","whos-who","Who’s Who","One of two shuffled spawn-building shafts","2000","When downed, a double can revive your original body. The elevator shares its possible shafts with Speed Cola.");
 add("perk","power","juggernog","Juggernog","One of four shuffled Power Building shafts","2500","Check each cabin across Power Building stops, including rooftop landings. Main power is required.",{alternateZones:["roof","workshop"]});
 add("perk","power","double-tap","Double Tap Root Beer","One of four shuffled Power Building shafts","2000","Cabin assignment changes between matches. Main power is required.",{alternateZones:["roof","workshop"]});
 add("perk","power","mule-kick","Mule Kick","One of four shuffled Power Building shafts","4000","Cabin assignment changes between matches. Main power is required.",{alternateZones:["roof","workshop"]});
 add("punch","power","pack-a-punch","Pack-a-Punch","One of four shuffled Power Building shafts","5000","The machine rides an elevator. Upgrade while the cabin is stopped, and take your weapon before it leaves.",{alternateZones:["roof","workshop"]});
 add("power","power","main-switch","Main power switch","Sewing room behind the green double doors","750-point room access","Flip the wall switch to activate passenger elevators and perk machines.");
 add("box","inverted","first-box","Starting Mystery Box","Inverted room beside the M16","950","The box begins upside down here each match.");
 add("box","mall","food-court-box","Food Court Mystery Box","Food Court","950","Possible relocation after the starting box moves.");
 add("box","roof","roof-box","Rooftop Mystery Box","Small rooftop room close to the lone elevator","950","Possible relocation. The same area has a lion symbol and a Mahjong tile candidate.");

 add("paid","spawn","lobby-door","Lobby double doors","Between the lion statues","750","Opens the route to the M14, Quick Revive shaft and lower spawn floors.");
 add("paid","trample","couch-debris","Lower spawn couch debris","Route below the Trample Steam bench","Paid debris","Clearing the couch opens access to the lower spawn-building perk elevator.");
 add("paid","power","power-door","Green power-room doors","Across the gap from the freight landing","750","Open the green double doors to reach the switch and sewing machines.");
 add("paid","workshop","stairs-debris","Power Building stair debris","Stair route near the Sliquifier floor","Paid debris","The elevator also reaches the floor above this obstruction.");

 add("lift","spawn","freight-lift","Falling freight elevator","Cargo car inside the starting lobby","","In co-op, gather everyone inside to ride it down to the key corridor.");
 add("lift","freight","elevator-key","Elevator keys","Floor of the freight landing corridor","","A key uses the same carry slot as a buildable part. Use one to call a passenger cabin or return the freight car through the nearby control panel.");
 add("lift","spawn","quick-shaft","Quick Revive shaft","By the M14 beyond the lobby doors","","This cabin is fixed. The route passes the PDW landing and reaches the Trample Steam floor.");
 add("lift","trample","spawn-shuffled-shafts","Spawn-building perk shafts","Upper corridor and lower room beyond the couch","","Speed Cola and Who’s Who shuffle between these two shafts.");
 add("lift","power","power-shafts","Sewing-room elevator pair","Side-by-side shafts in the Power Building","","Use the shafts for access to the roof and lower landings. Step off before the highest stop if riding on top.",{alternateZones:["roof"]});
 add("lift","workshop","kitchen-shaft","Kitchen-side elevator","Near the MP5 and lower workshop routes","","This is one of the four passenger cabins in the Power Building. Its roof has a quest symbol.");
 add("lift","roof","lone-roof-shaft","Lone rooftop elevator","Rooftop alcove near a Mystery Box location","","Use the shaft to identify the NAV electrical box area and the Maxis lion symbol.");
 add("route","freight","power-gap","Freight landing → power","Gap at the end of the key corridor","","Make the running jump to the next building, then buy the green power-room doors.");
 add("route","roof","roof-return","Rooftop → spawn building","Ledge behind the radio tower","","The return jump reaches the spawn-building side near the Trample Steam floors. Check the landing before leaving the roof.");
 add("route","mall","inverted-crossing","Food Court → inverted building","Broken opening by the Food Court box area","","Use the route into the upside-down rooms. Trace your return through the powered elevator routes.");
 add("route","inverted","inverted-shaft","Inverted shaft descent","Broken shaft near Galvaknuckles and AN-94","","Make the descent in stages onto visible ledges. The inverted building has no working passenger elevator.");
 add("route","buddha","buddha-exit","Buddha Room exit","Broken wall and connecting ledges","","Look for the exit ledge toward the Power Building side. Use the Trample Steam only with a clear landing.");
 add("route","trample","steam-crossing","Trample Steam crossings","Marked launch edges across the buildings","","Wait for the plate to prime and line up the landing before stepping on.");

 const builds = [
  {id:"trample", code:"TS", name:"Trample Steam", color:"#e7bd6b", zone:"trample", location:"Bench two floors below the spawn lobby",
   note:"Four parts around spawn and the first doors. The finished plate launches players and zombies. Both High Maintenance routes use four.",
   components:[
    ["Chicken wire","spawn","Beside the first doors or just past them along the left wall.","Check both sides of the lobby doors."],
    ["Motor / compressor","spawn","Lobby desk or the corner near the broken stairs.","Both candidate spots are in the starting section."],
    ["Bellows","spawn","Left lobby stair rubble or against the wall across the lobby.","Look along the stairs and adjacent floor."],
    ["Flag","spawn","Near the chair at the foot of the right stairs or against the escalator rail.","The flag can be near either the lobby or the escalator."]
   ]},
  {id:"sliquifier", code:"SL", name:"Sliquifier", color:"#80d4e0", zone:"workshop", location:"Workbench one level below the power room",
   note:"Four parts on the power and workshop floors. Build it for Richtofen’s dragon-orb step.",
   components:[
    ["Mannequin foot","power","Upper stair landing by the television and debris.","Check the upper floor of the Power Building."],
    ["Gas canister","workshop","Green cage by the bench or a table near the power switch.","If the cage is empty, check upstairs.",["power"]],
    ["Handbrake","power","Tables by the power-room elevators or beside the refrigerator near the bench.","Check both power and workshop floors.",["workshop"]],
    ["Wires and discs","workshop","Barrel by the stair debris or stand in the showers/laundry area.","Search the workshop and the nearby shower area."]
   ]},
  {id:"nav", code:"NAV", name:"NAV Table", color:"#e6a2c6", zone:"roof", location:"Wall beneath the radio tower ramp",
   note:"Four rooftop parts on Original difficulty. This table accepts the TranZit Navcard for the story link.",
   components:[
    ["Wooden board","roof","Vent or duct below the metal catwalk.","Look in front of the assembly area."],
    ["Radio","roof","On the floor to the right of the rooftop stairwell.","Check the roof side of the stair shelter."],
    ["Meteorite","roof","Rubble beside the Claymore route.","Look for the purple rock in the debris."],
    ["Electrical box","roof","Wall near the lone elevator below the Semtex platform.","Use the roof scaffolding and descend to the elevator landing."]
   ]}
 ].map(({components,...build})=>{
  const benchItemId=add("bench",build.zone,build.id+"-bench",build.name+" workbench",build.location,"",build.note,{buildId:build.id});
  const parts=components.map(([name,zone,room,note,alternateZones=[]],index)=>{
   const ref=add("part",zone,build.id+"-part-"+index,build.name+" "+name,room,"",note,
    {shortName:name,buildId:build.id,buildPartIndex:index,alternateZones});
   return [name,note,[ref]];
  });
  return {...build,benchItemId,parts};
 });

 [
  ["spawn","elevator-qr","Quick Revive elevator ring","On top of the Quick Revive cabin","High Maintenance: one player stands on this ring during the synchronized four-elevator step."],
  ["trample","elevator-trample","Trample Steam elevator ring","Roof of the cabin next to the Trample Steam bench","High Maintenance: stand on the symbol at the same time as the other three players."],
  ["power","elevator-power","Power-room elevator ring","On the cabin roof near the power switch","High Maintenance: use the elevator by the sewing-room switch."],
  ["workshop","elevator-mp5","MP5 elevator ring","On the cabin roof near the MP5 route","High Maintenance: the fourth player activates this cabin ring."],
  ["spawn","floor-m14","Golden floor ring · M14","Quick Revive landing by the M14","Shared floor-ring puzzle. Discover the order in this match."],
  ["workshop","floor-ak","Golden floor ring · AK-74u","Rooftop/ledge outside the shower and bank side, above the AK-74u","Shared floor-ring puzzle. A correct step stays lit after you leave it."],
  ["roof","floor-roof","Golden floor ring · roof","Near the drop-down to the left of the Semtex area","Shared floor-ring puzzle. Mark its current order as a team."],
  ["mall","floor-food","Golden floor ring · Food Court","Past the SVU-AS on the Food Court route","Shared floor-ring puzzle. Stop the sequence when a ring goes out."],
  ["roof","dragon-orbs","Dragon mouth orbs","Inside the two rooftop dragon mouths","After the floor rings, use a sniper to knock both orbs to the spawn lions."],
  ["spawn","lion-spawn","Maxis lion plate · lobby","Foot of the left stairs inside the starting room","Place a Trample Steam aligned with the lion’s head."],
  ["spawn","lion-escalator","Maxis lion plate · escalator","Bottom of the escalators near Quick Revive","One of the two spawn-side Trample Steams that receives an orb."],
  ["roof","lion-pair","Maxis lion plate · elevator pair","Rooftop beside the two adjacent power-room elevators","Align one Trample Steam toward the tower."],
  ["roof","lion-lone","Maxis lion plate · lone elevator","Rooftop by the lone elevator and Box alcove","This is the other roof-side receiving plate."],
  ["spawn","zombie-m14","Richtofen zombie plate · M14","Outside Quick Revive near the M14","Aim a Trample Steam in the direction the zombie symbol faces."],
  ["roof","zombie-roof-1","Richtofen zombie plate · rooftop 1","One of the two seals by the route below the Claymores","Bring one Trample Steam for each marked seal."],
  ["roof","zombie-roof-2","Richtofen zombie plate · rooftop 2","Second seal near the same rooftop drop","Use both nearby seals as separate stations."],
  ["roof","zombie-semtex","Richtofen zombie plate · Semtex","Balcony by the Semtex wall buy","Send a zombie toward the tower from this plate."],
  ["buddha","buddha-quest","Maxis Buddha Room ritual","Ground floor by the statues","Keep party kills inside the room until Maxis confirms, then use the upgraded Ballistic Knife here."],
  ["roof","tower","Radio tower / Pylon","Above the NAV Table ramp","Match Mahjong by color, then strike all four corner posts with Galvaknuckles in the resulting order."]
 ].forEach(([zone,id,name,room,detail])=>add("symbol",zone,id,name,room,"",detail));

 [
  ["roof","tower-north","North tower post","At the base of the marked tower corner. This tile establishes North."],
  ["spawn","lobby-desk","Spawn desk","On the lobby desk that can also hold the Trample Steam motor."],
  ["spawn","escalator","Escalator foot","Near the M14 landing at the bottom of the escalator."],
  ["mall","broken-stairs","Stairs to the SVU-AS","On the broken stairs between upper spawn and the mall."],
  ["inverted","round-cushions","Round-cushion couch","Couch by the initial Mystery Box."],
  ["inverted","shaft-ledge","Shaft ledge above the AN-94","On a lower standable ledge in the broken shaft near Galvaknuckles."],
  ["buddha","upper-ledge","Buddha upper ledge","Back of the upper ledge in the Buddha Room, near the teddy bear."],
  ["power","sewing-table","Sewing-machine table","On a table in the power room."],
  ["workshop","shelf","Lower Power Building shelf","Shelf near the Sliquifier/AK-74u side of the lower Power Building."],
  ["workshop","kitchen","Kitchen counter","Counter by the MP5."],
  ["roof","lawn-chair","Rooftop Box chair","Chair in the rooftop Box area near the lone elevator."]
 ].forEach(([zone,id,name,room])=>add("mahjong",zone,"tile-"+id,"Mahjong · "+name,room,"","Candidate tile location. Pair each compass direction with the number in the same color. Eight tiles appear in a match."));

 [
  ["spawn","olympia","Olympia","Starting lobby by the first doors",500],
  ["spawn","m14","M14","Outside the lobby near Quick Revive",500],
  ["trample","pdw","PDW-57","Upper spawn landing near the Quick Revive shaft",1000],
  ["trample","b23r","B23R","Trample Steam room",1000],
  ["mall","svu","SVU-AS","Upper mall reached by broken stairs",1000],
  ["inverted","m16","Colt M16A1","Next to the first Mystery Box",1200],
  ["inverted","an94","AN-94","Facing the inverted shaft exit",1200],
  ["inverted","galvaknuckles","Galvaknuckles","Room on the right after descending the broken shaft",6000],
  ["workshop","mp5","MP5","Near the Power Building kitchen",1000],
  ["workshop","remington","Remington 870 MCS","Lowest hallway near a single elevator",1500],
  ["workshop","ak74u","AK-74u","Low exterior ledge",1200],
  ["roof","bowie","Bowie Knife","Top of the shaft near the power-room side",3000],
  ["roof","claymore","Claymores","Narrow rooftop hallway by the skylight",1000],
  ["roof","semtex","Semtex","Rooftop platform",250]
 ].forEach(([zone,id,name,room,price])=>add("weapon",zone,id,name,room,String(price),id==="galvaknuckles"?"Required for the tower finale. On Maxis, delay the knife holder’s purchase until after the Buddha ritual.":"Fixed wall buy."));

 [
  ["trample","navcard","Die Rise Navcard","PDW-57 floor beside the glass cases","Insert this card at Buried’s NAV Table. The Die Rise table reads TranZit’s card."],
  ["workshop","bank","Bank","Showers in the Power Building","Use the shower-side deposit and withdrawal prompts. The bank carries points between compatible maps."],
  ["workshop","locker","Weapon locker","Refrigerator near the workshop","Stores a weapon between compatible matches. Some weapons are exchanged for a map-compatible equivalent."],
  ["mall","bear-svu","Song teddy bear · SVU-AS","Shelves close to the sniper wall buy","Activate all three bears to hear We All Fall Down."],
  ["buddha","bear-buddha","Song teddy bear · Buddha Room","Upper ledge near the window barrier","One of three song-trigger bears."],
  ["power","bear-power","Song teddy bear · sewing room","Near the sewing machines","One of three song-trigger bears."],
  ["spawn","jumping-jacks","Jumping Jack bonus round","Map-wide special rounds","Defeat the wave accurately without missing shots to earn a perk bottle. Trample Steam and melee avoid missed bullets."],
  ["freight","phd","PhD Flopper cameo","Visible as the freight elevator drops","The machine is scenery and is inaccessible in the original map."]
 ].forEach(([zone,id,name,room,detail])=>add("secret",zone,id,name,room,"",detail));

 [
  ["roof","high-maintenance","High Maintenance","75G","Complete either main quest route with four players on Original."],
  ["power","shafted","Shafted","35G","Use every perk machine and Pack-a-Punch in a single match."],
  ["power","mad-without-power","Mad Without Power","30G","Reach round 10 before turning on the power."],
  ["workshop","slippery","Slippery When Undead","15G","Get five kills from a single Sliquifier shot."],
  ["trample","vertigoner","Vertigoner","10G","Launch ten zombies in one match with the Trample Steam."],
  ["trample","best-friend","I'm My Own Best Friend","10G","Use Who’s Who to revive your own body."],
  ["roof","face-dragon","Facing the Dragon","10G","Reach the rooftop and face the dragon during round one."]
 ].forEach(([zone,id,name,price,detail])=>add("secret",zone,id,"Achievement: "+name,"Match objective",price,detail));

 const start = [
  {title:"Turn on power and build the NAV Table", zone:"power", tool:"nav",
   note:"Start with four players on Original. Use the freight elevator to reach power, then assemble the rooftop NAV Table.",
   actions:[
    "Gather all four players in the freight elevator in the starting lobby. At the bottom, follow the key corridor and jump to the Power Building.",
    "Buy the green double doors for 750 points, flip the switch in the sewing room and leave it on.",
    "Ride up to the Dragon Rooftop. Bring the board, radio, meteorite and electrical box to the wall below the tower ramp."
   ],
   confirm:"Passenger elevators are running and the completed NAV Table is below the rooftop tower.",
   warning:"Step off an elevator roof before it rises into the top of its shaft. The Navcard is for linking maps, so focus on assembling the table first."},
  {title:"Synchronize the four elevator rings", zone:"spawn",
   note:"Put one player on each of four marked cabin roofs and step onto the golden rings together.",
   actions:[
    "Split into two pairs. In the spawn building, take the Quick Revive cabin and the cabin by the Trample Steam bench.",
    "In the Power Building, take the cabin by the power switch and the cabin by the MP5 route.",
    "Call out when everyone can safely stand on a ring, then activate all four at once."
   ],
   confirm:"The rings stay lit and the quest dialogue plays.",
   warning:"A ring on a cabin roof is different from a ring on the floor. Avoid riding into the upper stop."},
  {title:"Find the floor-ring order", zone:"mall",
   note:"Use the M14, Food Court, Semtex-side roof and bank-side rooftop/ledge rings. The order changes each match.",
   actions:[
    "Send one player to the ring by the M14, one past the SVU-AS in the Food Court, one to the roof left of the Semtex route, and one to the ledge outside the bank/showers above the AK-74u.",
    "Try one ring and step off. If it stays lit, record it as the next correct entry.",
    "After a wrong entry resets the lights, restart from the known prefix and try a remaining ring."
   ],
   confirm:"All four floor rings stay lit and you hear the next dialogue.",
   warning:"Call entries one at a time so you can identify the correct sequence."},
  {title:"Snipe both dragon-mouth orbs", zone:"roof",
   note:"Shoot a ball out of each dragon’s mouth. Both appear beneath the spawn lions.",
   actions:[
    "Buy the SVU-AS for 1,000 points in the upper mall, or use another sniper rifle.",
    "At the Dragon Rooftop, find a clear angle into each dragon’s mouth and shoot its orb.",
    "Return to the spawn lobby and verify one orb under each lion’s paw."
   ],
   confirm:"Both orbs are present under the lions at spawn.",
   warning:"Decide on your route now. Richtofen charges the orbs in place, while Maxis needs players to pick them up."}
 ];
 const finale = [
  {title:"Decode the Mahjong tiles", zone:"roof",
   note:"Eight tiles appear in eleven possible locations. Pair a direction and a number by color.",
   actions:[
    "Use the Mahjong tiles map filter for all eleven candidate sites. Record the color and symbol of each of the eight tiles you find.",
    "Read directions as North 北, East 東, South 南 and West 西. A bird is 1. Two, three and four bamboo marks are 2, 3 and 4.",
    "Match each colored direction tile to the number tile in the same color. For example, a green West tile and green three mean West is third.",
    "Use the marked tower corner as North. From the North side looking toward the tower center, West is on your right, East on your left, and South across from you."
   ],
   confirm:"You have four distinct directions in numbered order and can identify the North post at the tower.",
   warning:"Use the colors and symbols from this match. A bird is a number tile."},
  {title:"Strike the four tower posts in order", zone:"roof",
   note:"Buy Galvaknuckles in the upside-down building and use them on the four Pylon corners.",
   actions:[
    "Buy the 6,000-point Galvaknuckles after your route’s charge step. On Maxis, finish the Ballistic Knife ritual before that player buys them.",
    "Return to the rooftop tower and identify its four corner posts from North.",
    "Punch each post once in the 1 → 2 → 3 → 4 order you read from the tiles."
   ],
   confirm:"The full tower pulses orange for Maxis or blue for Richtofen, and the team receives the perk reward. High Maintenance unlocks if eligible.",
   warning:"If the attempt fails, verify the direction and color pairings, then wait until the next round for another attempt."}
 ];
 const quests = {
  maxis:[
   ...start,
   {title:"Collect the dragon orbs", zone:"spawn",
    note:"Two different players collect one orb each beneath the lions.",
    actions:["Assign a different carrier to each lion.", "Interact with each orb beneath the paws. Remember who holds which orb for the later plate step."],
    confirm:"The team has two orb carriers, each with a place-orb prompt at a valid plate.",
    warning:"There is no reliable inventory icon. Keep note of the carriers and leave Sliquifier fire away from the orbs."},
   {title:"Clear the Buddha Room", zone:"buddha",
    note:"Get 15 consecutive kills on the ground floor of the Buddha Room.",
    actions:["Move the whole team to the Buddha Room and funnel zombies onto its ground floor.", "Count kills together and stop killing elsewhere until Maxis gives the reincarnation cue."],
    confirm:"Maxis says reincarnation will reveal the way forward.",
    warning:"An outside kill can reset the streak. Keep shooters and their targets on the lower floor."},
   {title:"Use the upgraded Ballistic Knife", zone:"buddha",
    note:"Get the Krauss Refibrillator and fire it in the Buddha Room after Maxis’s cue.",
    actions:[
     "Have a player who has never bled out or bought Galvaknuckles or the Bowie Knife obtain the Ballistic Knife from the Mystery Box.",
     "Spend 5,000 at the Pack-a-Punch elevator to turn it into the Krauss Refibrillator.",
     "Return to the Buddha Room and fire it. If the cue fails, try firing at a zombie inside the room."
    ],
    confirm:"Maxis acknowledges the completed ritual.",
    warning:"A prior bleed-out or melee upgrade can block this step. Give the knife role to an eligible player."},
   {title:"Deploy the four lion plates", zone:"roof", tool:"trample",
    note:"Use the two spawn-side lion symbols and the two rooftop lion symbols.",
    actions:[
     "Build four Trample Steams. Assign two players to the foot of the left lobby stairs and the escalator bottom near Quick Revive.",
     "Send the other two to the rooftop elevator pair and the lone elevator by the rooftop Box room.",
     "Face each Trample Steam in the direction its lion looks, toward the tower. Keep the orb carriers available for the spawn-side plates."
    ],
    confirm:"All four Trample Steams lock to their lion symbols.",
    warning:"Check the lion symbols. The golden zombie plates belong to Richtofen."},
   {title:"Launch the orbs to charge Maxis’s tower", zone:"spawn", tool:"trample",
    note:"Place one orb on the lobby plate and the other on the escalator plate.",
    actions:[
     "With all four plates aligned, have each carrier use the place prompt on the assigned spawn-side plate.",
     "Watch both orbs travel to their receiving plates and back as the tower charges.",
     "If an orb returns to the lion before completion, collect it again and recheck the plates."
    ],
    confirm:"Orange wisps reach the Pylon and its base glows orange.",
    warning:"If there is no place prompt, check the carrier and plate alignment. Replace plates that fail to lock."},
   ...finale
  ],
  richtofen:[
   ...start,
   {title:"Spin both orbs with the Sliquifier", zone:"spawn", tool:"sliquifier",
    note:"Leave the orbs beneath the lions and charge each with Sliquifier shots.",
    actions:[
     "Build the Sliquifier in the room below the switch and save its ammo for the orbs.",
     "Shoot each orb in place until it spins. Budget roughly 20 shots per orb and use the visible spin as your cue.",
     "Have Samuel listen for Richtofen’s request for a sacrifice."
    ],
    confirm:"Both orbs spin and Richtofen gives the sacrifice cue.",
    warning:"Do this before collecting the orbs for Maxis. Verify each orb’s spin before spending more shots."},
   {title:"Charge the tower from four zombie plates", zone:"roof", tool:"trample",
    note:"Set up one Trample Steam per golden zombie symbol and launch targets toward the tower.",
    actions:[
     "Bring four Trample Steams to the golden zombie symbols: the M14 landing, two near the rooftop drop below the Claymores, and the Semtex balcony.",
     "Aim each plate along the zombie symbol toward the Pylon.",
     "Lead zombies onto the plates until each location registers and Samuel gets the signal to use Galvaknuckles."
    ],
    confirm:"Richtofen acknowledges the charge and the tower base glows blue.",
    warning:"Lion symbols are for Maxis. If one plate fails to register, check its position, facing and condition."},
   ...finale
  ]
 };
 const sharedPrep = [
  "Start a four-player match from the lobby on Original difficulty.",
  "Keep the Power Building switch on and assemble the NAV Table on the Dragon Rooftop.",
  "Bring a sniper rifle, four Trample Steams and Galvaknuckles for the finale. Choose one route after the shared steps."
 ];
 const sharedFaq = [
  ["Can fewer players finish the quest?","The original BO2 quest requires four players for the synchronized elevator rings."],
  ["Why did the floor rings reset?","A wrong entry clears the sequence. Re-enter the known prefix and try a different ring next."],
  ["Why did the tower reject my punches?","Pair tile colors, use the tile at the North post to orient yourself, and wait for the next round before retrying."]
 ];
 const questGuide = {
  maxis:{
   players:"4 players", power:"ON throughout", gear:"Sniper / Trample Steam / Ballistic Knife / Galvaknuckles",
   intro:"Take the dragon orbs, complete the Buddha Room ritual, then bounce the orbs between the lion plates to charge the Pylon.",
   prep:[...sharedPrep,"Assign the Ballistic Knife role early. That player should avoid buying either melee upgrade and avoid bleeding out before the ritual."],
   reminder:"Use the two spawn-side plates to launch the orbs after all four lion plates lock into place.",
   result:"The full tower surges orange and the team receives all six perks. The High Maintenance achievement unlocks if eligible.",
   faq:[...sharedFaq,["The upgraded knife didn’t work. What should we check?","Wait for the Buddha Room kill cue, use an eligible holder and fire the upgraded knife in the room. If needed, try shooting a zombie there."]]
  },
  richtofen:{
   players:"4 players", power:"ON throughout", gear:"Sniper / Sliquifier / Trample Steam / Galvaknuckles",
   intro:"Spin the dragon orbs with the Sliquifier, then use four zombie-symbol plates to charge the Pylon before the Mahjong finale.",
   prep:[...sharedPrep,"Reserve Sliquifier ammo for the two dragon orbs. Assign Samuel to listen for Richtofen’s instructions."],
   reminder:"Use the golden zombie plates and align each toward the tower.",
   result:"The full tower surges blue and the team receives all six perks. The High Maintenance achievement unlocks if eligible.",
   faq:[...sharedFaq,["Why is the tower base still dark?","Check that both orbs were spinning and all four zombie-symbol plates registered. Replace damaged plates and verify their aim."]]
  }
 };

 const plans = Object.fromEntries([
  ["spawn", [["Upper lobby",["Lion Lobby","Freight car","M14 / Quick Revive"]]]],
  ["trample", [["PDW landing",["Elevator landing","PDW-57","Navcard display cases"]],["Bench floor",["Quick Revive route","Trample Steam bench","B23R"]],["Lower landing",["Couch debris","Lower perk shaft"]]]],
  ["mall", [["Upper mall",["Broken stairs","SVU-AS / teddy bear","Floor ring"]],["Food Court",["Box site","Inverted crossing"]]]],
  ["freight", [["Bottom landing",["Freight car","Key corridor","Jump to power"]]]],
  ["inverted", [["Inverted rooms",["Starting Box / M16","Broken shaft"]],["Lower shaft",["Galvaknuckles","AN-94","Buddha route"]]]],
  ["buddha", [["Ground floor",["Buddha statues","Ritual floor","Exit ledges"]],["Upper ledge",["Window barrier","Teddy bear / Mahjong"]]]],
  ["roof", [["Rooftop",["Dragon platforms","Radio tower","NAV Table bench"]],["Lower roof",["Semtex ledge","Lone elevator / Box","Claymore route"]]]],
  ["power", [["Switch floor",["Green doors","Sewing / power switch","Twin elevator shafts"]],["Upper landing",["Stair landing","TV / mannequin foot"]]]],
  ["workshop", [["Workshop",["Sliquifier bench","Locker refrigerator","Stair debris"]],["Nearby landings",["Bank showers","MP5 kitchen","AK-74u ledge"]]]]
 ].map(([id,floors])=>[id,{floors:floors.map(([name,rooms])=>({
  name,rooms:rooms.map((room,index)=>({name:room,x:24+index*190,y:109,w:174,h:130}))
 }))}]));

 const questReferences = [
  {name:"COD Zombies Guides",url:"https://www.codzombiesguides.com/main-quests/black-ops-2/die-rise"},
  {name:"ZFRR High Maintenance",url:"https://zfrr.me/hub/die-rise-easter-egg/"}
 ];
 const references = [
  ...questReferences,
  {name:"GamesRadar Die Rise guide",url:"https://www.gamesradar.com/call-duty-black-ops-2-revolution-dlc-die-rise-guide-walkthrough/"},
  {name:"ZFRR elevators",url:"https://zfrr.me/hub/die-rise-elevators/"},
  {name:"ZFRR buildables",url:"https://zfrr.me/hub/die-rise-buildables/"},
  {name:"ZFRR perks and Pack-a-Punch",url:"https://zfrr.me/hub/die-rise-perks-and-pack-a-punch/"},
  {name:"ZFRR wall buys and Box",url:"https://zfrr.me/hub/die-rise-weapons/"},
  {name:"ZFRR achievements",url:"https://zfrr.me/hub/die-rise-achievements/"}
 ];
 return {zones,types,items,builds,quests,questGuide,plans,map,questReferences,references};
})();
