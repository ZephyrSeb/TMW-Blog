var parser = new DOMParser();
var xmlDoc;
var format;
var packSize;
var cardPool = [];
var sideboard = [];
var draftPacks = [,];
var aiPreferenceP = [];
var aiPreferenceS1 = [];
var aiPreferenceS2 = [];
var currentPack = -1;
var currentSet = 0;

async function OnLoad() {
    let set = document.getElementById("set-select").value;
    let jsonPath = "";
    let text;
    if (set != "custom") {
        jsonPath = await fetch("assets/limited/" + set.toUpperCase() + ".json");
        document.getElementById("custom-set").disabled = true;
        text = await jsonPath.text();
        format = JSON.parse(text);
    }
    if (set == "custom") {
        document.getElementById("custom-set").disabled = false;
        document.getElementById("custom-set").addEventListener("change", (e) => {
            let fileReader = new FileReader();
            var file = e.target.files[0];
            fileReader.readAsText(file);
            fileReader.onload = function(evt) {
                text = evt.target.result;
                format = JSON.parse(text);
            }
        })
    }
    
    var xml = await fetch("assets/cards.xml");
    var text2 = await xml.text();
    xmlDoc = parser.parseFromString(text2, "text/xml");
    urlParams = new URLSearchParams(window.location.search)
    var rawCards = xmlDoc.getElementsByTagName("carddex")[0].getElementsByTagName("cards")[0].getElementsByTagName("card");

    document.getElementById("card-display").style.width="252px";
    document.getElementById("card-display").style.height="352px";
}

function Generate() {
    let formatSelect = document.getElementById("format-select").value;
    let generateButton = document.getElementById("generate-button");
    generateButton.disabled = true;
    let replace = true;
    if (format.format.length > 0) {
        let cardCount = 0;
        if (format.format == "cube") {
            for (let loop in format.lists) {
                cardCount += format.lists[loop].list.length;
            }
        }
        let pulls = 0;
        for (let loop in format.slots) {
            pulls += format.slots[loop].rolls;
        }
        if (cardCount >= pulls * 24) replace = false;
    }
    packSize = 0;
    for (let i in format.slots) {
        packSize += format.slots[i].rolls;
    }
    if (formatSelect == "sealed") GenerateSealed(replace);
    if (formatSelect == "draft") GenerateDraft(replace);
}

function GenerateSealed(replace) {
    cardPool = [];
    sideboard = [];
    for (let i = 0; i < 2 * format.packs; i++) {
        cardPool = cardPool.concat(GeneratePacks(replace));
    }
    document.getElementById("land-w").value = 0;
    document.getElementById("land-u").value = 0;
    document.getElementById("land-b").value = 0;
    document.getElementById("land-r").value = 0;
    document.getElementById("land-g").value = 0;
    DrawCards();
    UpdateDeckCount();
}

function GenerateDraft(replace) {
    cardPool = [];
    sideboard = [];
    for (let i = 0; i < 8 * format.packs; i++) {
        draftPacks[i] = GeneratePacks(replace);
    }
    document.getElementById("land-w").value = 0;
    document.getElementById("land-u").value = 0;
    document.getElementById("land-b").value = 0;
    document.getElementById("land-r").value = 0;
    document.getElementById("land-g").value = 0;
    currentPack = 0;
    for (let i = 0; i < 7; i++) {
        aiPreferenceP[i] = ChooseColor();
        aiPreferenceS1[i] = ChooseColor();
        aiPreferenceS2[i] = ChooseColor();
        while (aiPreferenceS1[i] == aiPreferenceP[i]) aiPreferenceS1[i] = ChooseColor();
        while (aiPreferenceS2[i] == aiPreferenceP[i]) aiPreferenceS2[i] = ChooseColor();
    }
    DrawCards();
    UpdateDeckCount();
}

function UpdateDeckCount() {
    let deckSize = document.getElementById("deck-count");
    let landW = Number(document.getElementById("land-w").value);
    let landU = Number(document.getElementById("land-u").value);
    let landB = Number(document.getElementById("land-b").value);
    let landR = Number(document.getElementById("land-r").value);
    let landG = Number(document.getElementById("land-g").value);
    deckSize.textContent = landW + landU + landB + landR + landG + cardPool.length;
    if (currentPack > -1 && currentSet < format.packs) {
        let set = currentSet + 1;
        let pack = 1 + packSize - draftPacks[currentPack].length;
        document.getElementById("draft-count").innerHTML = "Pack " + set + ", Pick " + pack;
    }
}

async function DrawCards() {
    cardPool.sort();
    sideboard.sort();
    document.getElementById("column-0").innerHTML = "";
    document.getElementById("column-1").innerHTML = "";
    document.getElementById("column-2").innerHTML = "";
    document.getElementById("column-3").innerHTML = "";
    document.getElementById("column-4").innerHTML = "";
    document.getElementById("sideboard-0").innerHTML = "";
    document.getElementById("sideboard-1").innerHTML = "";
    document.getElementById("sideboard-2").innerHTML = "";
    document.getElementById("sideboard-3").innerHTML = "";
    document.getElementById("sideboard-4").innerHTML = "";
    let cardDisplay = document.getElementById("card-display");
    for (let cardName in cardPool) {
        //console.log(cardPool[cardName]);
        let mv = FindCard(cardPool[cardName]).getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent;
        let mvm = mv;
        if (mv > 4) mvm = 4;
        let div = document.createElement("div");
        let canvas = document.createElement("canvas");
        div.name = cardPool[cardName];
        div.addEventListener("click", function() {RemoveCard(div, "main")});
        div.addEventListener("mouseenter", function() {DrawCard(cardDisplay, FindCard(cardPool[cardName]), 1)});
        document.getElementById("column-" + mvm.toString()).appendChild(div);
        canvas.style.width="189px";
        canvas.style.height="33px";
        canvas.width=504;
        canvas.height=88;
        DrawCardTruncated(canvas, FindCard(cardPool[cardName]), 1);
        div.appendChild(canvas);
    }
    i = 0;
    for (let cardName in sideboard) {
        let mv = FindCard(sideboard[cardName]).getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent;
        let mvm = mv;
        if (mv > 4) mvm = 4;
        let div = document.createElement("div");
        let canvas = document.createElement("canvas");
        div.name = sideboard[cardName];
        div.addEventListener("click", function() {RemoveCard(div, "side")});
        div.addEventListener("mouseenter", function() {DrawCard(cardDisplay, FindCard(sideboard[cardName]), 1)});
        document.getElementById("sideboard-" + mvm.toString()).appendChild(div);
        canvas.style.width="189px";
        canvas.style.height="33px";
        canvas.width=504;
        canvas.height=88;
        DrawCardTruncated(canvas, FindCard(sideboard[cardName]), 1);
        div.appendChild(canvas);
    }
    if (currentPack > -1) {
        let packDisplay = document.getElementById("draft");
        packDisplay.innerHTML = '';
        for (let cardName in draftPacks[currentPack]) {
            let div = document.createElement("div");
            div.style.display = 'inline-block';
            let canvas = document.createElement("canvas");
            div.addEventListener("mouseenter", function() {DrawCard(cardDisplay, FindCard(draftPacks[currentPack][cardName]), 1)});
            div.addEventListener("click", function() {
                cardPool.push(draftPacks[currentPack][cardName]);
                draftPacks[currentPack].splice(cardName, 1);
                AdvanceDraftPacks();
            })
            packDisplay.appendChild(div);
            canvas.style.width="252px";
            canvas.style.height="352px";
            canvas.width=504;
            canvas.height=704;
            DrawCard(canvas, FindCard(draftPacks[currentPack][cardName]), 1);
            div.appendChild(canvas);
        }
    }
}

function AdvanceDraftPacks() {
    if (draftPacks[currentPack].length > 0) {
        for (let i = currentSet * 8; i < (currentSet + 1) * 8; i++) {
            if (i != currentPack) RemoveCardAtRandom(i);
        }
        currentPack++;
        if (currentPack >= 8 * (currentSet + 1)) currentPack = 8 * currentSet;
    }
    else {
        currentSet++;
        currentPack = currentSet * 8;
    }
    DrawCards();
    UpdateDeckCount();
}

function RemoveCardAtRandom(pack) {
    let ai = (pack - currentPack) % 8;
    let index = draftPacks[pack].length;
    let weights = [];
    let totalWeight = 0;
    for (let i = 0; i < index; i++) {
        let card = FindCard(draftPacks[pack][i]);
        let rarity = card.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent;
        let color = card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent;
        let type = card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent;
        let weight = 0;
        if (rarity.toLowerCase() == "common") weight += 1;
        if (rarity.toLowerCase() == "uncommon") weight += 3;
        if (rarity.toLowerCase() == "rare") weight += 7;
        if (rarity.toLowerCase() == "mythic") weight += 9;
        if (color.includes(aiPreferenceP[ai])) weight += 5;
        if (color.includes(aiPreferenceS1[ai])) weight += 3;
        if (color.includes(aiPreferenceS2[ai])) weight += 3;
        if (type.toLowerCase().includes("land")) weight += 3;
        weights[i] = weight;
        totalWeight += weight;
    }
    let rand = Math.floor(Math.random() * totalWeight);
    let testWeight = 0;
    let finalCard = -1;
    for (let i = 0; i < index; i++) {
        testWeight += weights[i];
        if (testWeight > rand && finalCard == -1) finalCard = i;
    }
    draftPacks[pack].splice(finalCard, 1);
}

function GeneratePacks(replace) {
    let cardPool = [];
    for (let j in format.slots) {
        for (let roll = 0; roll < format.slots[j].rolls; roll++) {
            let possibleSlots = format.slots[j].slot;
            let finalSlot = -1;
            if (possibleSlots.length > 0) {
                let totalWeight = 0;
                for (let loop in possibleSlots) {
                    totalWeight += possibleSlots[loop].weight;
                }
                chosenSlot = Math.floor(Math.random() * totalWeight);
                let cumulativeWeight = 0;
                for (let loop in possibleSlots) {
                    cumulativeWeight += possibleSlots[loop].weight;
                    if (chosenSlot < cumulativeWeight && finalSlot == -1) finalSlot = loop;
                }
                for (let loop in format.lists) {
                    if (format.lists[loop].name == format.slots[j].slot[finalSlot].name) {
                        let rand = Math.floor(Math.random() * format.lists[loop].list.length);
                        cardPool.push(format.lists[loop].list[rand]);
                        if (!replace) format.lists[loop].list.splice(rand, 1);
                    }
                }
            }
            else {
                for (let loop in format.lists) {
                    if (format.lists[loop].name == format.slots[j].slot.name) {
                        let rand = Math.floor(Math.random() * format.lists[loop].list.length);
                        cardPool.push(format.lists[loop].list[rand]);
                        if (!replace) format.lists[loop].list.splice(rand, 1);
                    }
                }
            }
        }
    }
    return cardPool;
}

function FindCard(name) {
    let cards = xmlDoc.getElementsByTagName("carddex")[0].getElementsByTagName("cards")[0];
    for (let card in cards.getElementsByTagName("card")) {
        if (cards.getElementsByTagName("card")[card].getElementsByTagName("name")[0].textContent == name) return cards.getElementsByTagName("card")[card];
    }
    return "";
}

function CopyDeck() {
    if (cardPool.length > 0) {
        let clipboard = "";
        let uniqueCard = [...new Set(cardPool)];
        for (let i in uniqueCard) {
            if (uniqueCard[i] != "") {
                clipboard += cardPool.filter((value) => value == uniqueCard[i]).length + " " + uniqueCard[i] + "\n";
            }
        }
        let landW = Number(document.getElementById("land-w").value);
        let landU = Number(document.getElementById("land-u").value);
        let landB = Number(document.getElementById("land-b").value);
        let landR = Number(document.getElementById("land-r").value);
        let landG = Number(document.getElementById("land-g").value);
        if (landW > 0) clipboard += landW + " Plains\n";
        if (landU > 0) clipboard += landU + " Island\n";
        if (landB > 0) clipboard += landB + " Swamp\n";
        if (landR > 0) clipboard += landR + " Mountain\n";
        if (landG > 0) clipboard += landG + " Forest\n";
        if (sideboard.length > 0) {
            clipboard += "\n";
            let uniqueCard = [...new Set(sideboard)];
            for (let i in uniqueCard) {
                if (uniqueCard[i] != "") {
                    clipboard += sideboard.filter((value) => value == uniqueCard[i]).length + " " + uniqueCard[i] + "\n";
                }
            }
        }
        navigator.clipboard.writeText(clipboard);
        alert("Copied deck");
    }
}

function RemoveCard(id, board) {
    let cardName = id.name;
    let index;
    if (board == "main") index = cardPool.indexOf(cardName);
    else index = sideboard.indexOf(cardName);
    if (board == "main") {
        cardPool[index] = "";
        cardPool.splice(index, 1);
        sideboard.push(cardName);
    }
    else {
        sideboard[index] = "";
        sideboard.splice(index, 1);
        cardPool.push(cardName);
    }
    DrawCards();
    UpdateDeckCount();
}

function ChooseColor() {
    let x = Math.floor(Math.random() * 5)
    if (x < 1) return "W";
    else if (x < 2) return "U";
    else if (x < 3) return "B";
    else if (x < 4) return "R";
    else if (x < 5) return "G";
}