/**
 * ==========================================
 * 
 * JEDEN PRZEBIEG
 * 
 * ==========================================
 */
/**
 * ==========================================
 * 
 * URUCHAMIANIE
 * 
 * ==========================================
 */
/**
 * ==========================================
 * 
 * ZATRZYMANIE
 * 
 * ==========================================
 */
/**
 * ==========================================
 * 
 * PETLA SKANERA
 * 
 * ==========================================
 */
/**
 * ==========================================
 * 
 * ORE SCANNER 15
 * 
 * MINECRAFT EDUCATION
 * 
 * ==========================================
 */
/**
 * ==========================================
 * 
 * LISTA RUD
 * 
 * ==========================================
 */
player.onChat("scan", function () {
    if (!(scannerOn)) {
        scannerOn = true
        player.say("ORE SCANNER 15: ONLINE")
    } else {
        player.say("Skaner juz dziala!")
    }
})
loops.forever(function () {
    if (scannerOn) {
        scanOnce()
    }
    loops.pause(200)
})
player.onChat("stop", function () {
    if (scannerOn) {
        scannerOn = false
        player.say("ORE SCANNER 15: OFFLINE")
    } else {
        player.say("Skaner jest juz wylaczony!")
    }
})
// ======================================
// ODBIERANIE RUD
// ======================================
function scanOnce () {
    // Zerowanie licznikow
    for (let j = 0; j <= counts.length - 1; j++) {
        counts[j] = 0
    }
    // Pozycja gracza
    center = player.position()
    for (let x = -RADIUS; x <= RADIUS; x++) {

        if (!scannerOn) break;

        for (let y = -RADIUS; y <= RADIUS; y++) {

            if (!scannerOn) break;

            for (let z = -RADIUS; z <= RADIUS; z++) {

                if (!scannerOn) break;

                // Ograniczenie do kuli
                if (
                    x * x + y * y + z * z
                    <= RADIUS * RADIUS
                ) {

                    let spot = positions.add(
                        center,
                        pos(x, y, z)
                    );

                    // Sprawdzanie rud
                    for (let k = 0; k < oreBlocks.length; k++) {

                        if (blocks.testForBlock(oreBlocks[k], spot)) {

                            // Usuwanie rudy
                            blocks.place(airBlock, spot);

                            // Zliczanie
                            counts[k]++;

                            break;
                        }
                    }

                    checked++;

                    // Ograniczenie obciazenia gry
                    if (checked % 128 == 0) {
                        loops.pause(10);
                    }
                }
            }
        }
    }
for (let l = 0; l <= counts.length - 1; l++) {
        if (counts[l] > 0) {
            mobs.give(
            mobs.target(LOCAL_PLAYER),
            itemIds[l],
            counts[l]
            )
            total += counts[l]
        }
    }
    if (total > 0) {
        player.say("ORE SCANNER: Zebrano " + total + " rud!")
    }
}
let total = 0
let center: Position = null
let itemIds: number[] = []
let counts: number[] = []
// ==========================================
// PRZYGOTOWANIE
// ==========================================
let oreBlocks: number[] = []
let scannerOn = false
let checked = 0
let RADIUS = 15
let oreNames = [
"coal_ore",
"deepslate_coal_ore",
"copper_ore",
"deepslate_copper_ore",
"diamond_ore",
"deepslate_diamond_ore",
"emerald_ore",
"deepslate_emerald_ore",
"gold_ore",
"deepslate_gold_ore",
"iron_ore",
"deepslate_iron_ore",
"lapis_ore",
"deepslate_lapis_ore",
"redstone_ore",
"deepslate_redstone_ore",
"nether_quartz_ore",
"nether_gold_ore",
"ancient_debris"
]
let itemNames = [
"coal",
"coal",
"raw_copper",
"raw_copper",
"diamond",
"diamond",
"emerald",
"emerald",
"raw_gold",
"raw_gold",
"raw_iron",
"raw_iron",
"lapis_lazuli",
"lapis_lazuli",
"redstone",
"redstone",
"quartz",
"gold_nugget",
"ancient_debris"
]
for (let i = 0; i <= oreNames.length - 1; i++) {
    oreBlocks.push(blocks.blockByName(oreNames[i]))
    itemIds.push(blocks.blockByName(itemNames[i]))
    counts.push(0)
}
let airBlock = blocks.blockByName("air")
