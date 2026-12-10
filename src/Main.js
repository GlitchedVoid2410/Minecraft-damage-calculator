const weapons = {
    sword: {
        wood: 4,
        gold: 4,
        copper: 5,
        stone: 5,
        iron: 6,
        diamond: 7,
        netherite: 8
    },
    axe: {
        wood: 7,
        gold: 7,
        copper: 9,
        stone: 9,
        iron: 9,
        diamond: 9,
        netherite: 10
    },
    fist: {
        wood: 1,
        gold: 1,
        copper: 1,
        stone: 1,
        iron: 1,
        diamond: 1,
        netherite: 1
    }
};

let fDamage = 0;

document.getElementById("calculate")
    .addEventListener("click", calculateAll);

function calculateAll() {

    // ---------------- DAMAGE ----------------
    const weapon = document.getElementById("weapon").value;
    const material = document.getElementById("material").value;

    let damage = weapons[weapon][material];

    const strength =
        Number(document.getElementById("strength").value) * 3;

    const weakness =
        document.getElementById("weakness").checked ? 4 : 0;

    let subtotal = damage + strength - weakness;

    if (document.getElementById("critical").checked) {
         subtotal *= 1.5;
    }

    const enchantment =
        document.getElementById("enchantment").value;

    const level =
        Number(document.getElementById("enchantLevel").value);

    let bonus = 0;

    switch (enchantment) {
        case "sharpness":
            bonus = level === 0 ? 0 : 0.5 * level + 0.5;
            break;

        case "bane":
        case "smite":
            bonus = level * 2.5;
            break;

        case "none":
            bonus = 0;
            break;
    }

    fDamage = subtotal + bonus;

    const finalDamage = fDamage < 0 ? 0 : fDamage;

    document.getElementById("result").textContent =
        finalDamage.toFixed(2);

    // ---------------- ARMOR ----------------
    const helmet = document.getElementById("head");
    const chest = document.getElementById("chest");
    const leggings = document.getElementById("leggings");
    const boots = document.getElementById("boots");

    const armor =
        Number(helmet.value) +
        Number(chest.value) +
        Number(leggings.value) +
        Number(boots.value);

    const toughness =
        Number(helmet.options[helmet.selectedIndex].dataset.toughness || 0) +
        Number(chest.options[chest.selectedIndex].dataset.toughness || 0) +
        Number(leggings.options[leggings.selectedIndex].dataset.toughness || 0) +
        Number(boots.options[boots.selectedIndex].dataset.toughness || 0);

    const reduction = Math.min(
        20,
        Math.max(
            armor / 5,
            armor - (4 * finalDamage) / (toughness + 8)
        )
    );

    const afterArmor =
        finalDamage * (1 - reduction / 25);

    // ---------------- PROTECTION ----------------
    const protection =
        (helmet.value === "0" ? 0 : Number(document.getElementById("proth").value)) * 4 +
        (chest.value === "0" ? 0 : Number(document.getElementById("protc").value)) * 4 +
        (leggings.value === "0" ? 0 : Number(document.getElementById("protl").value)) * 4 +
        (boots.value === "0" ? 0 : Number(document.getElementById("protb").value)) * 4;

    const afterProtection =
        afterArmor * (1 - protection / 100);


    document.getElementById("resultRed").textContent =
        afterProtection.toFixed(2);

    // ---------------- RESISTANCE ----------------
    const resistance =
        Number(document.getElementById("resistance").value);

    const afterResistance =
        resistance === 0 ? afterProtection : afterProtection * (1 - resistance * 0.2);

    document.getElementById("resultRes").textContent =
        afterResistance.toFixed(2);

    let normHits = Math.ceil(20 / finalDamage);
    let protHits = Math.ceil(20 / afterProtection);
    let resHits = Math.ceil(20 / afterResistance);

    document.getElementById("normHits").textContent = normHits.toFixed(0);
    document.getElementById("protHits").textContent = protHits.toFixed(0);
    document.getElementById("resHits").textContent = resHits.toFixed(0);
}