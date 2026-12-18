var talentKeywords = [
    "changeling",
    "chilltouch",
    "climbing",
    "deathtouch",
    "defender",
    "defiant",
    "devoid",
    "devour",
    "disembody",
    "double strike",
    "exploit",
    "first strike",
    "flourish",
    "flying",
    "haste",
    "hexproof",
    "horsemanship",
    "illusory",
    "increment",
    "indestructible",
    "infiltrate",
    "lifelink",
    "melee",
    "menace",
    "myriad",
    "outflank",
    "overgrow",
    "phasing",
    "prowess",
    "reach",
    "shadow",
    "skulk",
    "soulbond",
    "specialist",
    "stasis",
    "tenacity",
    "terminal",
    "toxic",
    "training",
    "trample",
    "vigilance",
    "wandering soul",
    "ward",
    "wither"
]

var commanderDecks = [
    "artzon, tabaxi hero.txt",
    "bellenyss, guided by stars.txt",
    "bernard garrett.txt",
    "brack, the usurper.txt",
    "christian stensen, godslayer.txt",
    "doug, the booming blade.txt",
    "dreselia of the pine grove.txt",
    "felix, elemental dualist.txt",
    "general baxia, wu tactician.txt",
    "idrasa alma, shadelord.txt",
    "jarad killian, travelling artist.txt",
    "lord labine, outpost captain.txt",
    "milo demaret, assembly speaker.txt",
    "mundoug and jorisli herog.txt",
    "naia, angelic artifice.txt",
    "office party.txt",
    "ornwin, spiritual guide.txt",
    "rosie mason, private investigator.txt",
    "sasai, scion of urborgh.txt",
    "slizaar, serpentine artifice.txt",
    "the first painter.txt",
    "the great beluging beast of blagghrt.txt",
    "the inevitable bear.txt",
    "trivaz galvanized.txt"
]

function getImage(url) {
  return new Promise((resolve) => {
    const i = new Image()
    i.onload = () => resolve(i)
    i.src = url
  })
}

async function DrawCard(canvas, card, size) {
    let imgPT = await getImage(GetCardPT(card));
    let imgPotency = await getImage("assets/card-parts/potency-symbol-large.svg");
    let imgDefense = await getImage("assets/card-parts/defense-symbol-large.svg");
    let imgRarity = await getImage(GetSetSymbol(card.getElementsByTagName("set")[0].getElementsByTagName("code")[0].textContent, card.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent));
    manaBack = await getImage("assets/card-parts/mana-symbol-back.svg");
    var manaSymbol = [];
    let manacost = card.getElementsByTagName("prop")[0].getElementsByTagName("manacost")[0].textContent.split(" // ")[0];
    let manalength = 0;
    let j = 0;
    let pos = 0;
    while (pos < manacost.length) {
        manaSymbol[j] = new Image();
        if (manacost.at(pos) == "{") {
            let length = 0;
            if (manacost.at(pos + 2) == "}") length = 2;
            if (manacost.at(pos + 3) == "}") length = 3;
            if (manacost.at(pos + 4) == "}") length = 4;
            manaSymbol[j] = await getImage(findManaSymbol(manacost.substring(pos + 1, pos + length))); pos += length + 1;
        }
        else {manaSymbol[j] = await getImage(findManaSymbol(manacost.at(pos))); pos++;}
        j++;
    }
    manalength = j;
    if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "split" || card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "prepared") {
        var manacost2;
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "split") manacost2 = card.getElementsByTagName("prop")[0].getElementsByTagName("manacost")[0].textContent.split(" // ")[1];
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "prepared") manacost2 = card.getElementsByTagName("prop")[0].getElementsByTagName("preparedspell")[0].getElementsByTagName("manacost")[0].textContent;
        var manaSymbol2 = [];
        let j = 0;
        let pos = 0;
        while (pos < manacost2.length) {
            manaSymbol2[j] = new Image();
            if (manacost2.at(pos) == "{") {
                let length = 0;
                if (manacost.at(pos + 2) == "}") length = 2;
                if (manacost.at(pos + 3) == "}") length = 3;
                if (manacost.at(pos + 4) == "}") length = 4;
                manaSymbol2[j] = await getImage(findManaSymbol(manacost2.substring(pos + 1, pos + length))); pos += length + 1;
            }
            else {manaSymbol2[j] = await getImage(findManaSymbol(manacost2.at(pos))); pos++;}
            j++;
        }
    }
    let imgBack = await getImage(GetCardBack(card));
    
    let name = card.getElementsByTagName("name")[0].textContent;
    let type = card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent;
    let textbox = card.getElementsByTagName("text")[0].textContent;
    let pt = "";
    if (card.getElementsByTagName("prop")[0].getElementsByTagName("pt").length > 0) {
        pt = card.getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent;
    }
    let setno = "TMW-"+ card.getElementsByTagName("set")[0].getElementsByTagName("code")[0].textContent + " " + card.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.at(0).toUpperCase();
    let manavalue = card.getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent;
    let potency = "";
    let defense = "";
    if (card.getElementsByTagName("prop")[0].getElementsByTagName("potency").length > 0) potency = card.getElementsByTagName("prop")[0].getElementsByTagName("potency")[0].textContent;
    if (card.getElementsByTagName("prop")[0].getElementsByTagName("defense").length > 0) defense = card.getElementsByTagName("prop")[0].getElementsByTagName("defense")[0].textContent;
    let pw = 0;
    saga1 = await getImage("assets/card-parts/saga-chapter-1.svg");
    saga2 = await getImage("assets/card-parts/saga-chapter-2.svg");
    saga3 = await getImage("assets/card-parts/saga-chapter-3.svg");
    saga4 = await getImage("assets/card-parts/saga-chapter-4.svg");
    saga5 = await getImage("assets/card-parts/saga-chapter-5.svg");
    saga6 = await getImage("assets/card-parts/saga-chapter-6.svg");
    saga7 = await getImage("assets/card-parts/saga-chapter-7.svg");

    let context = canvas.getContext('2d');
    if (type.includes("Planeswalker")) pw = 10
    context.drawImage(imgBack, 0, 0, 504 * size, 704 * size);
    if (card.getElementsByTagName("prop")[0].getElementsByTagName("watermark").length > 0) {
        let watermark = new Image();
        if (card.getElementsByTagName("watermark")[0].textContent == "The Lost") watermark = await getImage("assets/card-parts/watermark-the-lost.svg");
        if (card.getElementsByTagName("watermark")[0].textContent == "Chi Yu") watermark = await getImage("assets/card-parts/watermark-chi-yu.svg");
        if (card.getElementsByTagName("watermark")[0].textContent == "Sanada") watermark = await getImage("assets/card-parts/watermark-sanada.svg");
        if (card.getElementsByTagName("watermark")[0].textContent == "Icejade Cradle") watermark = await getImage("assets/card-parts/watermark-icejade-cradle.svg");
        if (card.getElementsByTagName("watermark")[0].textContent == "Land of Iron") watermark = await getImage("assets/card-parts/watermark-land-of-iron.svg");
        if (card.getElementsByTagName("watermark")[0].textContent == "Dragma") watermark = await getImage("assets/card-parts/watermark-dragma.svg");
        if (card.getElementsByTagName("watermark")[0].textContent == "Despia") watermark = await getImage("assets/card-parts/watermark-despia.svg");
        context.drawImage(watermark, 156 * size, 448 * size, 192 * size, 192 * size);
    }
    //Split cards
    if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "split") {
        for (let sp = 0; sp < 2; sp++) {
            if (sp == 0) {
                for (let j = 0; j < manaSymbol.length; j++) {
                    context.drawImage(manaBack, (439.5 - 26 * (manaSymbol.length - j - 1)) * size, (42 + 312 * sp) * size, 24 * size, 24 * size);
                    context.drawImage(manaSymbol[j], (440 - 26 * (manaSymbol.length - j - 1)) * size, (40 + 312 * sp) * size, 24 * size, 24 * size);
                }
            }
            else {
                for (let j = 0; j < manaSymbol2.length; j++) {
                    context.drawImage(manaBack, (439.5 - 26 * (manaSymbol2.length - j - 1)) * size, (42 + 312 * sp) * size, 24 * size, 24 * size);
                    context.drawImage(manaSymbol2[j], (440 - 26 * (manaSymbol2.length - j - 1)) * size, (40 + 312 * sp) * size, 24 * size, 24 * size);
                }
            }
            context.font=20 * size + "pt Beleren";
            context.fillStyle = "#000000";
            context.fillText(card.getElementsByTagName("name")[0].textContent.split(" // ")[sp], 48 * size, (64 + 312 * sp) * size, (396 - 20 * manacost.length) * size);
            context.font=18 * size + "pt Beleren";
            context.fillText(type, 48 * size, (312 + 312 * sp) * size, 384 * size);
            context.font=16 * size + "pt MPlantin";
            wrapText(context, card.getElementsByTagName("text")[sp].textContent, 48 * size, (192 + 312 * sp) * size, 192 * size, 200 * size, 20 * size, size, "split");
            context.drawImage(imgRarity, 432 * size, (288 + 312 * sp) * size, 32 * size, 32 * size);
        }
    }
    //Prepared Spells
    else if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "prepared") {
        context.font=20 * size + "pt Beleren";
        context.fillStyle = "#000000";
        context.textAlign = "left";
        context.fillText(name, 48 * size, (64 - pw) * size, (396 - 20 * manalength) * size);//name
        context.font=18 * size + "pt Beleren";
        context.fillText(type, 48 * size, 424 * size, 384 * size);//typeline
        context.font=16 * size + "pt MPlantin";
        wrapText(context, textbox, 48 * size, 558 * size, 200 * size, 196 * size, 20 * size, size);//textbox
        context.drawImage(imgRarity, 432 * size, 400 * size, 32 * size, 32 * size);//rarity symbol
        for (let j = 0; j < manaSymbol.length; j++) {
            context.drawImage(manaBack, (439.5 - 26 * (manaSymbol.length - j - 1)) * size, (42 - pw) * size, 24 * size, 24 * size);
            context.drawImage(manaSymbol[j], (440 - 26 * (manaSymbol.length - j - 1)) * size, (40 - pw) * size, 24 * size, 24 * size);
        }
        context.font=16 * size + "pt Beleren";
        context.fillStyle = "#FFFFFF";
        context.textAlign = "left";
        context.fillText(card.getElementsByTagName("preparedspell")[0].getElementsByTagName("name")[0].textContent, 260 * size, 464 * size, (208 - 20 * manalength) * size);//name
        context.fillText(card.getElementsByTagName("preparedspell")[0].getElementsByTagName("type")[0].textContent, 260 * size, 496 * size, 208 * size);//typeline
        for (let j = 0; j < manaSymbol2.length; j++) {
            context.drawImage(manaBack, (447.5 - 18 * (manaSymbol2.length - j - 1)) * size, 450 * size, 16 * size, 16 * size);
            context.drawImage(manaSymbol2[j], (448 - 18 * (manaSymbol2.length - j - 1)) * size, 448 * size, 16 * size, 16 * size);
        }
        context.font=16 * size + "pt MPlantin";
        wrapText(context, card.getElementsByTagName("preparedspell")[0].getElementsByTagName("text")[0].textContent, 260 * size, 576 * size, 200 * size, 144 * size, 20 * size, size);//textbox
    }
    else {
        if (type.includes("Creature") || type.includes("Vehicle")) context.drawImage(imgPT, 390 * size, 626 * size, 88 * size, 42 * size);
        if (type.includes("Mystical")) {
            context.drawImage(imgPotency, 440 * size, 588 * size, 44 * size, 76 * size);
            context.font = 20 * size + "pt Beleren";
            context.fillStyle = "#FFF";
            context.textAlign = "center";
            context.fillText(potency, 462 * size, 652 * size);
        }
        if (type.includes("Battle")) {
            context.drawImage(imgDefense, 436 * size, 616 * size, 52 * size, 52 * size);
            context.font = 20 * size + "pt Beleren";
            context.fillStyle = "#FFF";
            context.textAlign = "center";
            context.fillText(defense, 462 * size, 652 * size);
        }
        for (let j = 0; j < manaSymbol.length; j++) {
            context.drawImage(manaBack, (439.5 - 26 * (manaSymbol.length - j - 1)) * size, (42 - pw) * size, 24 * size, 24 * size);
            context.drawImage(manaSymbol[j], (440 - 26 * (manaSymbol.length - j - 1)) * size, (40 - pw) * size, 24 * size, 24 * size);
        }
        context.font=20 * size + "pt Beleren";
        context.fillStyle = "#000000";
        context.textAlign = "left";
        context.fillText(name, 48 * size, (64 - pw) * size, (396 - 20 * manalength) * size);
        //Normal cards
        if (!type.includes("Saga") && !type.includes("Planeswalker") && !type.includes("Class")) {
            context.font=18 * size + "pt Beleren";
            context.fillText(type, 48 * size, 424 * size, 384 * size);
            context.font=16 * size + "pt MPlantin";
            wrapText(context, textbox, 48 * size, 558 * size, 408 * size, 196 * size, 20 * size, size);
            context.drawImage(imgRarity, 432 * size, 400 * size, 32 * size, 32 * size);
        }
        //Class cards
        if (type.includes("Class")) {
            context.font=18 * size + "pt Beleren";
            context.fillText(type, 48 * size, 624 * size, 384 * size);
            context.drawImage(imgRarity, 432 * size, 600 * size, 32 * size, 32 * size);
            context.font="Italic " + 14 * size + "pt MPlantin";
            context.fillStyle = "#000000";
            context.textAlign = "left";
            wrapText(context, card.getElementsByTagName("text")[0].textContent, 258 * size, 116 * size, 200 * size, 48 * size, 20 * size, size, "Saga");
            context.font=14 * size + "pt MPlantin";
            wrapText(context, card.getElementsByTagName("text")[1].textContent, 258 * size, 212 * size, 200 * size, 128 * size, 20 * size, size, "Saga");
            wrapText(context, card.getElementsByTagName("text")[3].textContent, 258 * size, 376 * size, 200 * size, 128 * size, 20 * size, size, "Saga");
            wrapText(context, card.getElementsByTagName("text")[5].textContent, 258 * size, 540 * size, 200 * size, 128 * size, 20 * size, size, "Saga");
            wrapText(context, card.getElementsByTagName("text")[2].textContent, 258 * size, 300 * size, 200 * size, 32 * size, 20 * size, size, "Saga");
            wrapText(context, card.getElementsByTagName("text")[4].textContent, 258 * size, 460 * size, 200 * size, 32 * size, 20 * size, size, "Saga");
        }
        //Saga cards
        if (type.includes("Saga")) {
            chapter_dict = {
                "1": saga1,
                "2": saga2,
                "3": saga3,
                "4": saga4,
                "5": saga5,
                "6": saga6,
                "7": saga7
            }
            context.font=18 * size + "pt Beleren";
            context.fillText(type, 48 * size, 624 * size, 384 * size);
            context.drawImage(imgRarity, 432 * size, 600 * size, 32 * size, 32 * size);
            context.font=16 * size + "pt MPlantin";
            let uniqueChapters = card.getElementsByTagName("text").length;
            let chapters = card.getElementsByTagName("text")[uniqueChapters - 1].textContent.split(": ")[0].split(",")[card.getElementsByTagName("text")[uniqueChapters - 1].textContent.split(": ")[0].split(",").length - 1];
            wrapText(context, card.getElementsByTagName("text")[0].textContent, 42 * size, 162 * size, 206 * size, 112 * size, 20 * size, size);
            let chapterSeparator = await getImage("assets/card-parts/chapter-separator.svg");
            for (let s = 0; s < uniqueChapters - 1; s++) {
                let chapterText = "";
                if (card.getElementsByTagName("text")[s + 1].textContent.indexOf(":") > -1) chapterText = card.getElementsByTagName("text")[s + 1].textContent.split(": ")[1];
                else chapterText = card.getElementsByTagName("text")[s + 1].textContent;
                wrapText(context, chapterText, 64 * size, 216 * size + (s + 0.5) * 308 * size / (uniqueChapters - 1), 184 * size, 282 * size / (uniqueChapters - 1), 20 * size, size);
                context.drawImage(chapterSeparator, 56 * size, 208 * size + (s+1) * 308 * size / (uniqueChapters - 1), 192 * size, 4 * size);
                if (card.getElementsByTagName("text")[s + 1].textContent.indexOf(":") > -1) {
                    let currentChapters = card.getElementsByTagName("text")[s + 1].textContent.split(": ")[0].split(",");
                
                    for (let t = 0; t < currentChapters.length; t++) {
                        let chapterBanner = chapter_dict[currentChapters[t]];
                        context.drawImage(chapterBanner, 18 * size, (216 + ((s + 0.25) * 308 / (uniqueChapters - 1) - (currentChapters.length - 1) * 20) + (t * 46)) * size, 40 * size, 46 * size);
                    }
                }
            }
        }
        //Planeswalker cards
        context.font="Bold " + 22 * size + "pt MPlantin"
        context.textAlign = "center";
        context.fillText(pt, 434 * size, 656 * size);
        if (type.includes("Planeswalker")) {
            let layout = 0;
            if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "tall") layout = -48;
            context.textAlign = "left";
            context.font=18 * size + "pt Beleren";
            context.fillText(type, 48 * size, (424 + layout) * size, 384 * size);
            context.drawImage(imgRarity, 432 * size, (400 + layout) * size, 32 * size, 32 * size);
            for (let s = 0; s < card.getElementsByTagName("text").length; s++) {
                let text = card.getElementsByTagName("text")[s].textContent;
                if (card.getElementsByTagName("text")[s].textContent.indexOf(": ") > -1 && card.getElementsByTagName("text")[s].textContent.indexOf(": ") < 5) {
                    text = card.getElementsByTagName("text")[s].textContent.split(": ")[1];
                }
                if (Number(card.getElementsByTagName("text")[s].textContent.split(": ")[0]) > 0) {
                    let img = await getImage("assets/card-parts/loyalty-up.svg");
                    context.drawImage(img, 22 * size, (448 + 64 * s + layout) * size, 64 * size, 40 * size);
                    context.font="Bold " + 17 * size + "pt Beleren";
                    context.fillStyle = "#FFFFFF";
                    context.textAlign = "center";
                    context.fillText(card.getElementsByTagName("text")[s].textContent.split(": ")[0], 52 * size, (477 + 64 * s + layout) * size);
                }
                if (Number(card.getElementsByTagName("text")[s].textContent.split(": ")[0]) < 0 || card.getElementsByTagName("text")[s].textContent.split(": ")[0] == "-X") {
                    let img = await getImage("assets/card-parts/loyalty-down.svg");
                    context.drawImage(img, 22 * size, (456 + 64 * s + layout) * size, 64 * size, 40 * size);
                    context.font="Bold " + 17 * size + "pt Beleren";
                    context.fillStyle = "#FFFFFF";
                    context.textAlign = "center";
                    context.fillText(card.getElementsByTagName("text")[s].textContent.split(": ")[0], 52 * size, (480 + 64 * s + layout) * size);
                }
                if (Number(card.getElementsByTagName("text")[s].textContent.split(": ")[0]) == 0) {
                    let img = await getImage("assets/card-parts/loyalty-0.svg");
                    context.drawImage(img, 22 * size, (456 + 64 * s + layout) * size, 64 * size, 40 * size);
                }
                context.textAlign = "left";
                context.font=14 * size + "pt MPlantin";
                context.fillStyle = "#000000";
                wrapText(context, text, 92 * size, (496 + s * 64 + layout - 12) * size, (460-92) * size, 68 * size, 16 * size, size, "Planeswalker");
            }
            context.font="Bold " + 22 * size + "pt Beleren";
            context.textAlign = "center";
            context.fillStyle = "#FFFFFF";
            context.fillText(card.getElementsByTagName("prop")[0].getElementsByTagName("loyalty")[0].textContent, 442 * size, 654 * size);
        }
    }
    context.font=12 * size + "pt Beleren Small Caps";
    context.textAlign = "left";
    context.fillStyle = "#FFFFFF";
    context.fillText(setno, 32 * size, 672 * size);
    context.font=16 * size + "pt MPlantin";
}

async function DrawCardTruncated(canvas, card, size) {
    let type = card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent;
    manaBack = await getImage("assets/card-parts/mana-symbol-back.svg");
    var manaSymbol = [];
    let manacost = card.getElementsByTagName("prop")[0].getElementsByTagName("manacost")[0].textContent.split(" // ")[0];
    manalength = 0;
    let j = 0;
    let pos = 0;
    while (pos < manacost.length) {
        manaSymbol[j] = new Image();
        if (manacost.at(pos) == "{") {
            let length = 0;
            if (manacost.at(pos + 2) == "}") length = 2;
            if (manacost.at(pos + 3) == "}") length = 3;
            if (manacost.at(pos + 4) == "}") length = 4;
            manaSymbol[j] = await getImage(findManaSymbol(manacost.substring(pos + 1, pos + length))); pos += length + 1;
        }
        else {manaSymbol[j] = await getImage(findManaSymbol(manacost.at(pos))); pos++;}
        j++;
    }
    manalength = j;
    let imgBack = await getImage(GetCardBack(card));
    let name = card.getElementsByTagName("name")[0].textContent;
    let manavalue = card.getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent;
    let pw = 0;

    let context = canvas.getContext('2d');
    if (type.includes("Planeswalker")) pw = 10
    context.drawImage(imgBack, 0, 0, 504 * size, 704 * size);
    if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "split") {
        for (let sp = 0; sp < 2; sp++) {
            if (sp == 0) {
                for (let j = 0; j < manaSymbol.length; j++) {
                    context.drawImage(manaBack, (439.5 - 26 * (manaSymbol.length - j - 1)) * size, (42 + 312 * sp) * size, 24 * size, 24 * size);
                    context.drawImage(manaSymbol[j], (440 - 26 * (manaSymbol.length - j - 1)) * size, (40 + 312 * sp) * size, 24 * size, 24 * size);
                }
            }
        }
    }
    else {
        for (let j = 0; j < manaSymbol.length; j++) {
            context.drawImage(manaBack, (439.5 - 26 * (manaSymbol.length - j - 1)) * size, (42 - pw) * size, 24 * size, 24 * size);
            context.drawImage(manaSymbol[j], (440 - 26 * (manaSymbol.length - j - 1)) * size, (40 - pw) * size, 24 * size, 24 * size);
        }
        context.font=20 * size + "pt Beleren";
        context.fillStyle = "#000000";
        context.textAlign = "left";
        context.fillText(name, 48 * size, (64 - pw) * size, (396 - 20 * manalength) * size);
    }
}

async function wrapText(context, text, x, y, maxWidth, maxHeight, lineHeight, size, type = "") {
    let mana_dict = {
        "{W}": "assets/card-parts/white-mana-symbol.svg",
        "{U}": "assets/card-parts/blue-mana-symbol.svg",
        "{B}": "assets/card-parts/black-mana-symbol.svg",
        "{R}": "assets/card-parts/red-mana-symbol.svg",
        "{G}": "assets/card-parts/green-mana-symbol.svg",
        "{C}": "assets/card-parts/colorless-mana-symbol.svg",
        "{A}": "assets/card-parts/gold-mana-symbol.svg",
        "{T}": "assets/card-parts/tap-symbol.svg",
        "{0}": "assets/card-parts/generic-mana-symbol-0.svg",
        "{1}": "assets/card-parts/generic-mana-symbol-1.svg",
        "{2}": "assets/card-parts/generic-mana-symbol-2.svg",
        "{3}": "assets/card-parts/generic-mana-symbol-3.svg",
        "{4}": "assets/card-parts/generic-mana-symbol-4.svg",
        "{5}": "assets/card-parts/generic-mana-symbol-5.svg",
        "{6}": "assets/card-parts/generic-mana-symbol-6.svg",
        "{7}": "assets/card-parts/generic-mana-symbol-7.svg",
        "{8}": "assets/card-parts/generic-mana-symbol-8.svg",
        "{9}": "assets/card-parts/generic-mana-symbol-9.svg",
        "{10}": "assets/card-parts/generic-mana-symbol-10.svg",
        "{11}": "assets/card-parts/generic-mana-symbol-11.svg",
        "{12}": "assets/card-parts/generic-mana-symbol-12.svg",
        "{13}": "assets/card-parts/generic-mana-symbol-13.svg",
        "{14}": "assets/card-parts/generic-mana-symbol-14.svg",
        "{15}": "assets/card-parts/generic-mana-symbol-15.svg",
        "{16}": "assets/card-parts/generic-mana-symbol-16.svg",
        "{X}": "assets/card-parts/generic-mana-symbol-x.svg",
        "{W/U}": "assets/card-parts/azorius-mana-symbol.svg",
        "{U/B}": "assets/card-parts/dimir-mana-symbol.svg",
        "{B/R}": "assets/card-parts/rakdos-mana-symbol.svg",
        "{R/G}": "assets/card-parts/gruul-mana-symbol.svg",
        "{G/W}": "assets/card-parts/selesnya-mana-symbol.svg",
        "{W/B}": "assets/card-parts/orzhov-mana-symbol.svg",
        "{U/R}": "assets/card-parts/izzet-mana-symbol.svg",
        "{B/G}": "assets/card-parts/golgari-mana-symbol.svg",
        "{R/W}": "assets/card-parts/boros-mana-symbol.svg",
        "{G/U}": "assets/card-parts/simic-mana-symbol.svg",
        "{A/P}": "assets/card-parts/prism-mana-symbol.svg",
        "{A/T}": "assets/card-parts/treasure-mana-symbol.svg",
        "{A/C}": "assets/card-parts/clue-mana-symbol.svg",
        "{2/W}": "assets/card-parts/twobrid-white-mana-symbol.svg",
        "{2/U}": "assets/card-parts/twobrid-blue-mana-symbol.svg",
        "{2/B}": "assets/card-parts/twobrid-black-mana-symbol.svg",
        "{2/R}": "assets/card-parts/twobrid-red-mana-symbol.svg",
        "{2/G}": "assets/card-parts/twobrid-green-mana-symbol.svg",
        "{2/C}": "assets/card-parts/twobrid-colorless-mana-symbol.svg",
        "{3/A}": "assets/card-parts/threebrid-gold-mana-symbol.svg",
        "{1/P}": "assets/card-parts/phyrexian-mana-symbol.svg",
        "{L}": "assets/card-parts/land-mana-symbol.svg",
        "{S}": "assets/card-parts/snow-mana-symbol.svg",
        "{F}": "assets/card-parts/fiery-mana-symbol.svg",
        "{P}": "assets/card-parts/potency-symbol.svg",
        "{P/1}": "assets/card-parts/potency-symbol-1.svg",
        "{P/2}": "assets/card-parts/potency-symbol-2.svg",
        "{P/3}": "assets/card-parts/potency-symbol-3.svg",
        "{P/4}": "assets/card-parts/potency-symbol-4.svg",
        "{P/5}": "assets/card-parts/potency-symbol-5.svg",
        "{P/*}": "assets/card-parts/potency-symbol-star.svg",
        "{S/+1}": "assets/card-parts/spark-up-1.svg",
        "{S/+2}": "assets/card-parts/spark-up-2.svg",
        "{S/-1}": "assets/card-parts/spark-down-1.svg",
        "{S/-2}": "assets/card-parts/spark-down-2.svg",
        "{S/-3}": "assets/card-parts/spark-down-3.svg",
        "{S/-4}": "assets/card-parts/spark-down-4.svg",
        "{S/-5}": "assets/card-parts/spark-down-5.svg",
        "{S/-6}": "assets/card-parts/spark-down-6.svg",
        "{S/-7}": "assets/card-parts/spark-down-7.svg",
        "{S/-8}": "assets/card-parts/spark-down-8.svg",
        "{S/-9}": "assets/card-parts/spark-down-9.svg",
        "{S/-10}": "assets/card-parts/spark-down-10.svg",
        "{V}": "assets/card-parts/void-mana-symbol.svg",
        "{V/W}": "assets/card-parts/white-void-mana-symbol.svg",
        "{V/U}": "assets/card-parts/blue-void-mana-symbol.svg",
        "{V/B}": "assets/card-parts/black-void-mana-symbol.svg",
        "{V/R}": "assets/card-parts/red-void-mana-symbol.svg",
        "{V/G}": "assets/card-parts/green-void-mana-symbol.svg",
        "{I/W}": "assets/card-parts/white-color-indicator.svg",
        "{I/U}": "assets/card-parts/blue-color-indicator.svg",
        "{I/B}": "assets/card-parts/black-color-indicator.svg",
        "{I/R}": "assets/card-parts/red-color-indicator.svg",
        "{I/G}": "assets/card-parts/green-color-indicator.svg"
    };

    for (let n = 0; n < Object.entries(mana_dict).length; n++) {
        Object.entries(mana_dict)[n][1].onload = function() {n++;}
    }
    writeText();

    async function writeText() {
        let textboxHeight = 0;
        let preline = 0;
        let prekerning = 0;
        let precurrentString = "";
        for (let i = 0; i < text.length; i++) {
            if (text[i] == "{") {
                let bool = false;
                let nextChar = 0;
                precurrentString = "";
                while (!bool) {
                    if (i + nextChar >= text.length) bool = true;
                    else {
                        precurrentString = precurrentString + text[i + nextChar];
                        if (text[i + nextChar] == "}") bool = true;
                        if (text[i + nextChar + 1] == "*") bool = true;
                        if (text[i + nextChar + 1] == "_") bool = true;
                    }
                    nextChar++;
                }
                prekerning += 20 * size;
                i += nextChar - 1;
            }
            else if (text[i] == "*") {}
            else if (text[i] == "_") {}
            else if (text[i] == "\n") {
                preline += 1.5;
                prekerning = 0;
            }
            else {
                let bool = false;
                let nextChar = 0;
                precurrentString = "";
                while (!bool) {
                    if (i + nextChar >= text.length) bool = true;
                    else {
                        precurrentString = precurrentString + text[i + nextChar];
                        if (text[i + nextChar] == " ") bool = true;
                        if (text[i + nextChar] == "\n") bool = true;
                        if (text[i + nextChar + 1] == "*") bool = true;
                        if (text[i + nextChar + 1] == "_") bool = true;
                    }
                    nextChar++;
                }
                if (prekerning + context.measureText(precurrentString).width > maxWidth) {
                    preline++;
                    prekerning = 0;
                }
                if (precurrentString[precurrentString.length - 1] == "\n") {
                    preline += 1.5;
                    prekerning = 0;
                }
                else prekerning += context.measureText(precurrentString).width;
                i += nextChar - 1;}
        }
        preline++;
        let modifier = 1;
        if ((preline + 1) * lineHeight > maxHeight) modifier = maxHeight / ((preline + 1) * lineHeight);
        textboxHeight = modifier * preline * lineHeight / 2;

        let line = 0;
        let kerning = 0;
        let currentString = "";
        let style = "";
        for (let i = 0; i < text.length; i++) {
            let fontSize = (lineHeight - 4) * modifier;
            context.textAlign = "left";
            context.font = fontSize + "pt MPlantin";
            context.fillStyle = "#000000";
            currentString = text[i];
            if (style == "bold") context.font = "bold " + fontSize + "pt MPlantin";
            if (style == "italic") context.font = "italic " + fontSize + "pt MPlantin";
            //Test for mana symbols
            if (text[i] == "{") {
                let bool = false;
                let nextChar = 0;
                currentString = "";
                while (!bool) {
                    if (i + nextChar >= text.length) bool = true;
                    else {
                        currentString = currentString + text[i + nextChar];
                        if (text[i + nextChar] == "}") bool = true;
                    }
                    nextChar++;
                }
                if (kerning + 20 * size > maxWidth) {
                    line += modifier;
                    kerning = 0;
                }
                let img = await getImage(mana_dict[currentString]);
                height = 1;
                width = 1;
                woffset = 0;
                hoffset = 0;
                kerningSize = 20 * size;
                if (currentString.substring(0,2) == "{P") {height *= 1.5; hoffset = -6;}
                if (currentString.substring(0,3) == "{S/") {width *= 3; height *= 1.8; woffset = -5 * size; hoffset = -6 * size; kerningSize = 50 * size;}
                context.drawImage(img, x + kerning + woffset, y + line * lineHeight - fontSize - textboxHeight - size + hoffset, fontSize * 1.2 * width, fontSize * 1.2 * height);
                kerning += kerningSize;
                i += nextChar - 1;
            }
            //Test for formatting tags
            else if (text[i] == "*") {
                if (style == "") {
                    context.font = "bold " + fontSize + "pt MPlantin";
                    style = "bold";
                }
                else {
                    context.font = fontSize + "pt MPlantin";
                    style = "";
                }
            }
            else if (text[i] == "_") {
                if (style == "") {
                    context.font = "italic " + fontSize + "pt MPlantin";
                    style = "italic";
                }
                else {
                    context.font = fontSize + "pt MPlantin";
                    style = "";
                }
            }
            else if (text[i] == "\n") {
                line += 1.5 * modifier;
                kerning = 0;
            }
            else {
                let bool = false;
                let nextChar = 0;
                currentString = "";
                while (!bool) {
                    if (i + nextChar >= text.length) bool = true;
                    else {
                        currentString = currentString + text[i + nextChar];
                        if (text[i + nextChar] == " ") bool = true;
                        if (text[i + nextChar] == "\n") bool = true;
                        if (text[i + nextChar + 1] == "*") bool = true;
                        if (text[i + nextChar + 1] == "_") bool = true;
                        if (text[i + nextChar + 1] == "{") bool = true;
                    }
                    nextChar++;
                }
                if (kerning + context.measureText(currentString).width > maxWidth) {
                    line += modifier;
                    kerning = 0;
                }
                context.fillText(currentString, x + kerning, y + lineHeight * line - textboxHeight);
                if (currentString[currentString.length - 1] == "\n") {
                    line += 1.5 * modifier;
                    kerning = 0;
                }
                else kerning += context.measureText(currentString).width;
                i += nextChar - 1;
            }
        }
    }
}

function findManaSymbol(s) {
    if (s == "W") return "assets/card-parts/white-mana-symbol.svg";
    else if (s == "U") return "assets/card-parts/blue-mana-symbol.svg";
    else if (s == "B") return "assets/card-parts/black-mana-symbol.svg";
    else if (s == "R") return "assets/card-parts/red-mana-symbol.svg";
    else if (s == "G") return "assets/card-parts/green-mana-symbol.svg";
    else if (s == "A") return "assets/card-parts/gold-mana-symbol.svg";
    else if (s == "0") return "assets/card-parts/generic-mana-symbol-0.svg";
    else if (s == "1") return "assets/card-parts/generic-mana-symbol-1.svg";
    else if (s == "2") return "assets/card-parts/generic-mana-symbol-2.svg";
    else if (s == "3") return "assets/card-parts/generic-mana-symbol-3.svg";
    else if (s == "4") return "assets/card-parts/generic-mana-symbol-4.svg";
    else if (s == "5") return "assets/card-parts/generic-mana-symbol-5.svg";
    else if (s == "6") return "assets/card-parts/generic-mana-symbol-6.svg";
    else if (s == "7") return "assets/card-parts/generic-mana-symbol-7.svg";
    else if (s == "8") return "assets/card-parts/generic-mana-symbol-8.svg";
    else if (s == "9") return "assets/card-parts/generic-mana-symbol-9.svg";
    else if (s == "10") return "assets/card-parts/generic-mana-symbol-10.svg";
    else if (s == "11") return "assets/card-parts/generic-mana-symbol-11.svg";
    else if (s == "12") return "assets/card-parts/generic-mana-symbol-12.svg";
    else if (s == "13") return "assets/card-parts/generic-mana-symbol-13.svg";
    else if (s == "14") return "assets/card-parts/generic-mana-symbol-14.svg";
    else if (s == "15") return "assets/card-parts/generic-mana-symbol-15.svg";
    else if (s == "16") return "assets/card-parts/generic-mana-symbol-16.svg";
    else if (s == "X") return "assets/card-parts/generic-mana-symbol-x.svg";
    else if (s == "C") return "assets/card-parts/colorless-mana-symbol.svg";
    else if (s == "W/U") return "assets/card-parts/azorius-mana-symbol.svg";
    else if (s == "U/B") return "assets/card-parts/dimir-mana-symbol.svg";
    else if (s == "B/R") return "assets/card-parts/rakdos-mana-symbol.svg";
    else if (s == "R/G") return "assets/card-parts/gruul-mana-symbol.svg";
    else if (s == "G/W") return "assets/card-parts/selesnya-mana-symbol.svg";
    else if (s == "W/B") return "assets/card-parts/orzhov-mana-symbol.svg";
    else if (s == "U/R") return "assets/card-parts/izzet-mana-symbol.svg";
    else if (s == "B/G") return "assets/card-parts/golgari-mana-symbol.svg";
    else if (s == "R/W") return "assets/card-parts/boros-mana-symbol.svg";
    else if (s == "G/U") return "assets/card-parts/simic-mana-symbol.svg";
    else if (s == "A/P") return "assets/card-parts/prism-mana-symbol.svg";
    else if (s == "A/T") return "assets/card-parts/treasure-mana-symbol.svg";
    else if (s == "A/C") return "assets/card-parts/clue-mana-symbol.svg";
    else if (s == "2/C") return "assets/card-parts/twobrid-colorless-mana-symbol.svg";
    else if (s == "3/A") return "assets/card-parts/threebrid-gold-mana-symbol.svg";
    else if (s == "1/P") return "assets/card-parts/phyrexian-mana-symbol.svg";
    else if (s == "L") return "assets/card-parts/land-mana-symbol.svg";
    else if (s == "S") return "assets/card-parts/snow-mana-symbol.svg";
    else if (s == "F") return "assets/card-parts/fiery-mana-symbol.svg";
    else if (s == "P") return "assets/card-parts/potency-symbol.svg";
    else if (s == "P/1") return "assets/card-parts/potency-symbol-1.svg";
    else if (s == "P/2") return "assets/card-parts/potency-symbol-2.svg";
    else if (s == "P/3") return "assets/card-parts/potency-symbol-3.svg";
    else if (s == "P/4") return "assets/card-parts/potency-symbol-4.svg";
    else if (s == "P/5") return "assets/card-parts/potency-symbol-5.svg";
    else if (s == "P/*") return "assets/card-parts/potency-symbol-star.svg";
    else if (s == "V") return "assets/card-parts/void-mana-symbol.svg";
    else if (s == "V/W") return "assets/card-parts/white-void-mana-symbol.svg";
    else if (s == "V/U") return "assets/card-parts/blue-void-mana-symbol.svg";
    else if (s == "V/B") return "assets/card-parts/black-void-mana-symbol.svg";
    else if (s == "V/R") return "assets/card-parts/red-void-mana-symbol.svg";
    else if (s == "V/G") return "assets/card-parts/green-void-mana-symbol.svg";
    else if (s == "I/W") return "assets/card-parts/white-color-indicator.svg";
    else if (s == "I/U") return "assets/card-parts/blue-color-indicator.svg";
    else if (s == "I/B") return "assets/card-parts/black-color-indicator.svg";
    else if (s == "I/R") return "assets/card-parts/red-color-indicator.svg";
    else if (s == "I/G") return "assets/card-parts/green-color-indicator.svg";
    else return "assets/card-parts/white-mana-symbol.svg";
}

function Search() {
    window.scrollTo(0,0);
    var searchCriteria = document.getElementById("search").value;
    var rawCards = xmlDoc.getElementsByTagName("carddex")[0].getElementsByTagName("cards")[0].getElementsByTagName("card");
    var cards = [];
    let showTokens = false;
    let random = false;
    if (searchCriteria != "") {
        for (let i = 0; i < searchCriteria.toLowerCase().split(" ").length; i++) {
            if (searchCriteria.toLowerCase().split(" ")[i] == "t:token" || searchCriteria.toLowerCase().split(" ")[i] == "is:token") showTokens = true;
            if (searchCriteria.toLowerCase().split(" ")[i] == "is:random") random = true;
        }
    }
    for (let i = 0; i < rawCards.length; i++) {
        if (rawCards[i].getElementsByTagName("side")[0].textContent == "front" && !showTokens) {
            if (rawCards[i].getElementsByTagName("token").length == 0) {
                cards.push(rawCards[i]);
            }
        }
        if (rawCards[i].getElementsByTagName("side")[0].textContent == "front" && showTokens) {
            if (rawCards[i].getElementsByTagName("token").length > 0) {
                cards.push(rawCards[i]);
            }
        }
        if (rawCards[i].getElementsByTagName("token").length > 0 && searchCriteria.toLowerCase().includes(rawCards[i].getElementsByTagName("name")[0].textContent.toLowerCase())) cards.push(rawCards[i]);
    }
    if (searchCriteria == "") LoadCards(cards);
    else {
        terms = [];
        if (searchCriteria.search("\[:=<>\]") > -1) {
            while (searchCriteria.length > 0) {
                let termStart = searchCriteria.toLowerCase().substring(0, searchCriteria.search("\[:=<>\]"));
                let modifiedSearchCriteria = searchCriteria.toLowerCase().substring(searchCriteria.search("\[:=<>\]"), searchCriteria.length);
                let termEnd = "";
                if (modifiedSearchCriteria.charAt(1) == '"') {
                    let termType = modifiedSearchCriteria.charAt(0);
                    modifiedSearchCriteria = modifiedSearchCriteria.slice(2);
                    termEnd = termType + modifiedSearchCriteria.split('"')[0];
                }
                else if (modifiedSearchCriteria.charAt(2) == '"') {
                    let termType = modifiedSearchCriteria.substring(0, 2);
                    modifiedSearchCriteria = modifiedSearchCriteria.slice(3);
                    termEnd = termType + modifiedSearchCriteria.split('"')[0];
                }
                else termEnd = modifiedSearchCriteria.split(" ")[0];
                terms.push(termStart + termEnd);
                searchCriteria = searchCriteria.substring((termStart + termEnd).length + 1, searchCriteria.length);
                while (searchCriteria.charAt(0) == " " || searchCriteria.charAt(0) == '"') {
                    searchCriteria = searchCriteria.substring(1, searchCriteria.length);
                }
            }
        }
        else terms = [searchCriteria.toLowerCase()];
        var newCards = [];
        for (let i = 0; i < cards.length; i++) {
            var include = [];
            for (let j = 0; j < terms.length; j++) {
                include.push(true);
                var negate = false;
                var check = terms[j];
                if (terms[j].substring(0,1) == "-") {
                    negate = true;
                    check = terms[j].slice(1);
                }
                if (!check.includes(":") && !check.includes("<") && !check.includes(">") && !check.includes("=") && !cards[i].getElementsByTagName("name")[0].textContent.toLowerCase().includes(check)) include[j] = false;
                if (check.substring(0,5) == "name:") {
                    if (!cards[i].getElementsByTagName("name")[0].textContent.toLowerCase().includes(check.split(":")[1].toLowerCase())) include[j] = false;
                }
                if (check.substring(0,5) == "name=") {
                    if (cards[i].getElementsByTagName("name")[0].textContent.toLowerCase() != check.split("=")[1].toLowerCase()) include[j] = false;
                }
                if (check.substring(0,4) == "set:") {
                    var temp = false;
                    for (let k = 0; k < cards[i].getElementsByTagName("set").length; k++) {
                        if (cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent.toLowerCase() == check.split(":")[1].toLowerCase()) temp = true;
                    }
                    if (!temp) include[j] = false;
                }
                if (check.substring(0,5) == "year:" || check.substring(0,5) == "year=") {
                    var temp = false;
                    let years = [];
                    for (let k = 0; k < cards[i].getElementsByTagName("set").length; k++) {
                        let finalI = -1;
                        for (let l = 0; l < xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set").length; l++) {
                            if (cards[i].getElementsByTagName("set")[0].getElementsByTagName("code")[0].textContent.toLowerCase() == xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set")[l].getElementsByTagName("code")[0].textContent.toLowerCase())
                                years.push(xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set")[l].getElementsByTagName("release")[0].textContent.split("/")[1]);
                        }
                    }
                    if (years.includes(check.split(":")[1])) temp = true;
                    if (years.includes(check.split("=")[1])) temp = true;
                    if (!temp) include[j] = false;
                }
                if (check.substring(0,5) == "year<" || check.substring(0,5) == "year>") {
                    var temp = false;
                    let years = [];
                    for (let k = 0; k < cards[i].getElementsByTagName("set").length; k++) {
                        let finalI = -1;
                        for (let l = 0; l < xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set").length; l++) {
                            if (cards[i].getElementsByTagName("set")[0].getElementsByTagName("code")[0].textContent.toLowerCase() == xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set")[l].getElementsByTagName("code")[0].textContent.toLowerCase())
                                years.push(parseInt(xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set")[l].getElementsByTagName("release")[0].textContent.split("/")[1]));
                        }
                    }
                    if (years.length > 0) {
                        years.sort();
                        if (!isNaN(years[0])) {
                            let year = 0;
                            let comparator = "";
                            if (check.substring(4,6) == "<=") {year = parseInt(check.split("<=")[1]); comparator = "<=";}
                            else if (check.substring(4,6) == ">=") {year = parseInt(check.split(">=")[1]); comparator = ">=";}
                            else if (check.substring(4,5) == "<") {year = parseInt(check.split("<")[1]); comparator = "<";}
                            else if (check.substring(4,5) == ">") {year = parseInt(check.split(">")[1]); comparator = ">";}
                            if (comparator == "<=" && years[0] <= year) temp = true;
                            if (comparator == ">=" && years[0] >= year) temp = true;
                            if (comparator == "<" && years[0] < year) temp = true;
                            if (comparator == ">" && years[0] > year) temp = true;
                        }
                    }
                    if (!temp) include[j] = false;
                }
                if (check.substring(0,2) == "c:" || check.substring(0,6) == "color:") {
                    if (!isNaN(check.split(":")[1])) {
                        if (!(check.split(":")[1] == cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < check.split(":")[1].length; k++) {
                            if (!(cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().includes(check.split(":")[1][k]))) include[j] = false;
                        }
                    }
                }
                if (check.substring(0,2) == "c=" || check.substring(0,6) == "color=") {
                    if (!isNaN(check.split("=")[1])) {
                        if (!(check.split("=")[1] == cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < check.split("=")[1].length; k++) {
                            if (!(cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().includes(check.split("=")[1][k]))) include[j] = false;
                        }
                        for (let k = 0; k < cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length; k++) {
                            if (!check.split("=")[1].includes(cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase()[k])) include[j] = false;
                        }
                    }
                }
                if (check.substring(0,3) == "c>=" || check.substring(0,7) == "color>=") {
                    if (!isNaN(check.split(">=")[1])) {
                        if (!(check.split(">=")[1] <= cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < check.split(">=")[1].length; k++) {
                            if (!(cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().includes(check.split(">=")[1][k]))) include[j] = false;
                        }
                    }
                }
                else if (check.substring(0,2) == "c>" || check.substring(0,6) == "color>") {
                    if (!isNaN(check.split(">")[1])) {
                        if (!(check.split(">")[1] < cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < check.split(">")[1].length; k++) {
                            if (!(cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().includes(check.split(">")[1][k]))) include[j] = false;
                        }
                        if (cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase() == check.split(">")[1]) include[j] = false;
                    }
                }
                if (check.substring(0,3) == "c<=" || check.substring(0,7) == "color<=") {
                    if (!isNaN(check.split("<=")[1])) {
                        if (!(check.split("<=")[1] >= cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length; k++) {
                            if (!check.split("<=")[1].includes(cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase()[k])) include[j] = false;
                        }
                    }
                }
                else if (check.substring(0,2) == "c<" || check.substring(0,6) == "color<") {
                    if (!isNaN(check.split("<")[1])) {
                        if (!(check.split("<")[1] > cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase().length; k++) {
                            if (!check.split("<")[1].includes(cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase()[k])) include[j] = false;
                        }
                        if (cards[i].getElementsByTagName("colors")[0].textContent.toLowerCase() == check.split("<")[1]) include[j] = false;
                    }
                }
                if (check.substring(0,3) == "ci:") {
                    for (let k = 0; k < check.split(":")[1].length; k++) {
                        if (!(cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().includes(check.split(":")[1][k]))) include[j] = false;
                    }
                }
                if (check.substring(0,3) == "ci=") {
                    if (!isNaN(check.split("=")[1])) {
                        if (!(check.split("=")[1] == cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        if (!(cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase() == check.split("=")[1])) include[j] = false;
                    }
                }
                if (check.substring(0,4) == "ci>=") {
                    if (!isNaN(check.split(">=")[1])) {
                        if (!(check.split(">=")[1] <= cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < check.split(">=")[1].length; k++) {
                            if (!(cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().includes(check.split(">=")[1][k]))) include[j] = false;
                        }
                    }
                }
                else if (check.substring(0,3) == "ci>") {
                    if (!isNaN(check.split(">")[1])) {
                        if (!(check.split(">")[1] < cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                    for (let k = 0; k < check.split(">")[1].length; k++) {
                            if (!(cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().includes(check.split(">")[1][k]))) include[j] = false;
                        }
                        if (cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase() == check.split(">")[1]) include[j] = false;
                    }
                }
                if (check.substring(0,4) == "ci<=") {
                    if (!isNaN(check.split("<=")[1])) {
                        if (!(check.split("<=")[1] >= cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().length; k++) {
                            if (!check.split("<=")[1].includes(cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase()[k])) include[j] = false;
                        }
                    }
                }
                else if (check.substring(0,3) == "ci<") {
                    if (!isNaN(check.split("<")[1])) {
                        if (!(check.split("<")[1] > cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().length)) include[j] = false;
                    }
                    else {
                        for (let k = 0; k < cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase().length; k++) {
                            if (!check.split("<")[1].includes(cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase()[k])) include[j] = false;
                        }
                        if (cards[i].getElementsByTagName("coloridentity")[0].textContent.toLowerCase() == check.split("<")[1]) include[j] = false;
                    }
                }
                if (check.substring(0,3) == "mv:") {
                    if (!(cards[i].getElementsByTagName("cmc")[0].textContent.toLowerCase() == check.split(":")[1])) include[j] = false;
                }
                if (check.substring(0,3) == "mv=") {
                    if (!(cards[i].getElementsByTagName("cmc")[0].textContent.toLowerCase() == check.split("=")[1])) include[j] = false;
                }
                if (check.substring(0,4) == "mv<=") {
                    if (!(Number(cards[i].getElementsByTagName("cmc")[0].textContent) <= Number(check.split("<=")[1]))) include[j] = false;
                }
                else if (check.substring(0,3) == "mv<") {
                    if (!(Number(cards[i].getElementsByTagName("cmc")[0].textContent) < Number(check.split("<")[1]))) include[j] = false;
                }
                if (check.substring(0,4) == "mv>=") {
                    if (!(Number(cards[i].getElementsByTagName("cmc")[0].textContent) >= Number(check.split(">=")[1]))) include[j] = false;
                }
                else if (check.substring(0,3) == "mv>") {
                    if (!(Number(cards[i].getElementsByTagName("cmc")[0].textContent) > Number(check.split(">")[1]))) include[j] = false;
                }
                if (check.substring(0,2) == "t:" || check.substring(0,5) == "type:") {
                    if (!cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes(check.split(":")[1])) include[j] = false;
                }
                if (check.substring(0,9) == "friendly:") {
                    let temp = false;
                    if (cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes(check.split(":")[1])) temp = true;
                    for (let j = 0; j < cards[i].getElementsByTagName("text").length; j++) {
                        if (cards[i].getElementsByTagName("text")[j].textContent.toLowerCase().includes(check.split(":")[1]))
                        temp = true;
                    }
                    if (!temp) include[j] = false;
                }
                if (check.substring(0,3) == "mc:" || check.substring(0,5) == "mana:") {
                    if (!cards[i].getElementsByTagName("manacost")[0].textContent.toLowerCase().includes(check.split(":")[1])) include[j] = false;
                }
                if (check.substring(0,7) == "flavor:") {
                    if (cards[i].getElementsByTagName("flavor").length > 0) {
                        if (!cards[i].getElementsByTagName("flavor")[0].textContent.toLowerCase().includes(check.split(":")[1])) include[j] = false;
                    }
                    else include[j] = false;
                }
                if (check.substring(0,2) == "o:" || check.substring(0,5) == "oracle:") {
                    let temp = false;
                    for (let j = 0; j < cards[i].getElementsByTagName("text").length; j++) {
                        if (cards[i].getElementsByTagName("text")[j].textContent.toLowerCase().includes(check.split(":")[1]))
                        temp = true;
                    }
                    if (!temp) include[j] = false;
                }
                if (check.substring(0,2) == "p:" || check.substring(0,4) == "pow:") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[0] == check.split(":")[1])) include[j] = false;
                }
                if (check.substring(0,2) == "p=" || check.substring(0,4) == "pow=") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[0] == check.split("=")[1])) include[j] = false;
                }
                if (check.substring(0,3) == "p<=" || check.substring(0,5) == "pow<=") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[0] <= check.split("<=")[1])) include[j] = false;
                }
                else if (check.substring(0,2) == "p<" || check.substring(0,4) == "pow<") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[0] < check.split("<")[1])) include[j] = false;
                }
                if (check.substring(0,3) == "p>=" || check.substring(0,5) == "pow>=") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[0] >= check.split(">=")[1])) include[j] = false;
                }
                else if (check.substring(0,2) == "p>" || check.substring(0,4) == "pow>") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[0] > check.split(">")[1])) include[j] = false;
                }
                if (check.substring(0,4) == "tou:") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[1] == check.split(":")[1])) include[j] = false;
                }
                if (check.substring(0,4) == "tou=") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[1] == check.split("=")[1])) include[j] = false;
                }
                if (check.substring(0,5) == "tou<=") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[1] <= check.split("<=")[1])) include[j] = false;
                }
                else if (check.substring(0,4) == "tou<") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[1] < check.split("<")[1])) include[j] = false;
                }
                if (check.substring(0,5) == "tou>=") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[1] >= check.split(">=")[1])) include[j] = false;
                }
                else if (check.substring(0,4) == "tou>") {
                    if (cards[i].getElementsByTagName("pt").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("pt")[0].textContent.toLowerCase().split("/")[1] > check.split(">")[1])) include[j] = false;
                }
                if (check.substring(0,8) == "potency:") {
                    if (cards[i].getElementsByTagName("potency").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("potency")[0].textContent.toLowerCase() == check.split(":")[1])) include[j] = false;
                }
                if (check.substring(0,8) == "potency=") {
                    if (cards[i].getElementsByTagName("potency").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("potency")[0].textContent.toLowerCase() == check.split("=")[1])) include[j] = false;
                }
                if (check.substring(0,9) == "potency<=") {
                    if (cards[i].getElementsByTagName("potency").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("potency")[0].textContent.toLowerCase() <= check.split("<=")[1])) include[j] = false;
                }
                else if (check.substring(0,8) == "potency<") {
                    if (cards[i].getElementsByTagName("potency").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("potency")[0].textContent.toLowerCase() < check.split("<")[1])) include[j] = false;
                }
                if (check.substring(0,9) == "potency>=") {
                    if (cards[i].getElementsByTagName("potency").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("potency")[0].textContent.toLowerCase() >= check.split(">=")[1])) include[j] = false;
                }
                else if (check.substring(0,8) == "potency>") {
                    if (cards[i].getElementsByTagName("potency").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("potency")[0].textContent.toLowerCase() > check.split(">")[1])) include[j] = false;
                }
                if (check.substring(0,8) == "loyalty:") {
                    if (cards[i].getElementsByTagName("loyalty").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("loyalty")[0].textContent.toLowerCase() == check.split(":")[1])) include[j] = false;
                }
                if (check.substring(0,8) == "loyalty=") {
                    if (cards[i].getElementsByTagName("loyalty").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("loyalty")[0].textContent.toLowerCase() == check.split("=")[1])) include[j] = false;
                }
                if (check.substring(0,9) == "loyalty<=") {
                    if (cards[i].getElementsByTagName("loyalty").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("loyalty")[0].textContent.toLowerCase() <= check.split("<=")[1])) include[j] = false;
                }
                else if (check.substring(0,8) == "loyalty<") {
                    if (cards[i].getElementsByTagName("loyalty").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("loyalty")[0].textContent.toLowerCase() < check.split("<")[1])) include[j] = false;
                }
                if (check.substring(0,9) == "loyalty>=") {
                    if (cards[i].getElementsByTagName("loyalty").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("loyalty")[0].textContent.toLowerCase() >= check.split(">=")[1])) include[j] = false;
                }
                else if (check.substring(0,8) == "loyalty>") {
                    if (cards[i].getElementsByTagName("loyalty").length == 0) include[j] = false;
                    else if (!(cards[i].getElementsByTagName("loyalty")[0].textContent.toLowerCase() > check.split(">")[1])) include[j] = false;
                }
                if (check == "is:dfc") {
                    if (cards[i].getElementsByTagName("layout")[0].textContent.toLowerCase() != "transform" &&
                        cards[i].getElementsByTagName("layout")[0].textContent.toLowerCase() != "restore") include[j] = false;
                }
                if (check == "is:split") {
                    if (cards[i].getElementsByTagName("layout")[0].textContent.toLowerCase() != "split") include[j] = false;
                }
                if (check == "is:hybrid") {
                    if (cards[i].getElementsByTagName("layout")[0].textContent.toLowerCase() != "hybrid") include[j] = false;
                }
                if (check == "is:permanent") {
                    if (cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("instant") ||
                        cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("sorcery") ||
                        cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("condition")) include[j] = false;
                }
                if (check == "is:historic") {
                    if (!cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("artifact") &&
                        !cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("legendary") &&
                        !cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("saga")) include[j] = false;
                }
                if (check == "is:undead") {
                    if (!cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("spirit") &&
                        !cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("vampire") &&
                        !cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("werewolf") &&
                        !cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("zombie")) include[j] = false;
                }
                if (check == "is:party") {
                    if (!cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("cleric") &&
                        !cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("rogue") &&
                        !cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("warrior") &&
                        !cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("wizard")) include[j] = false;
                }
                if (check == "is:vanilla") {
                    if (!cards[i].getElementsByTagName("text")[0].textContent == "") include[j] = false;
                }
                if (check == "is:flavor") {
                    if (cards[i].getElementsByTagName("flavor").length == 0) include[j] = false;
                }
                if (check == "is:watermark") {
                    if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("watermark").length == 0) include[j] = false;
                }
                if (check.substring(0,2) == "w:") {
                    if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("watermark").length == 0) include[j] = false;
                    else {
                        if (!cards[i].getElementsByTagName("prop")[0].getElementsByTagName("watermark")[0].textContent.toLowerCase().includes(check.split(":")[1].toLowerCase())) include[j] = false;
                    }
                }
                if (check == "is:commander") {
                    let temp = false;
                    if (cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("legendary")) {
                        if ((cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("creature")) ||
                        cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("vehicle") ||
                        cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("divine") ||
                        cards[i].getElementsByTagName("type")[0].textContent.toLowerCase().includes("background")) temp = true;
                        for (let j = 0; j < cards[i].getElementsByTagName("text").length; j++) {
                            if (cards[i].getElementsByTagName("text")[j].textContent.toLowerCase().includes("can be your commander"))
                            temp = true;
                        }
                    }
                    if (!temp) include[j] = false;
                }
                var cardRarityNo;
                if (cards[i].getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "common") cardRarityNo = 0;
                if (cards[i].getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "uncommon") cardRarityNo = 1;
                if (cards[i].getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "rare") cardRarityNo = 2;
                if (cards[i].getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "mythic") cardRarityNo = 3;
                if (check.substring(0,2) == "r:" || check.substring(0,2) == "r=" || check.substring(0,7) == "rarity:" || check.substring(0,7) == "rarity=") {
                    var rarity = check.split(/[:|=]+/)[1];
                    var rarityNo;
                    if (rarity.toLowerCase() == "common" || rarity.toLowerCase() == "c") rarityNo = 0;
                    if (rarity.toLowerCase() == "uncommon" || rarity.toLowerCase() == "u") rarityNo = 1;
                    if (rarity.toLowerCase() == "rare" || rarity.toLowerCase() == "r") rarityNo = 2;
                    if (rarity.toLowerCase() == "mythic" || rarity.toLowerCase() == "m") rarityNo = 3;
                    if (cardRarityNo != rarityNo) include[j] = false;
                }
                if (check.substring(0,3) == "r<=" || check.substring(0,8) == "rarity<=") {
                    var rarity = check.split("<=")[1];
                    var rarityNo;
                    if (rarity.toLowerCase() == "common" || rarity.toLowerCase() == "c") rarityNo = 0;
                    if (rarity.toLowerCase() == "uncommon" || rarity.toLowerCase() == "u") rarityNo = 1;
                    if (rarity.toLowerCase() == "rare" || rarity.toLowerCase() == "r") rarityNo = 2;
                    if (rarity.toLowerCase() == "mythic" || rarity.toLowerCase() == "m") rarityNo = 3;
                    if (cardRarityNo > rarityNo) include[j] = false;
                }
                else if (check.substring(0,2) == "r<" || check.substring(0,7) == "rarity<") {
                    var rarity = check.split("<")[1];
                    var rarityNo;
                    if (rarity.toLowerCase() == "common" || rarity.toLowerCase() == "c") rarityNo = 0;
                    if (rarity.toLowerCase() == "uncommon" || rarity.toLowerCase() == "u") rarityNo = 1;
                    if (rarity.toLowerCase() == "rare" || rarity.toLowerCase() == "r") rarityNo = 2;
                    if (rarity.toLowerCase() == "mythic" || rarity.toLowerCase() == "m") rarityNo = 3;
                    if (cardRarityNo >= rarityNo) include[j] = false;
                }
                if (check.substring(0,3) == "r>=" || check.substring(0,8) == "rarity>=") {
                    var rarity = check.split(">=")[1];
                    var rarityNo;
                    if (rarity.toLowerCase() == "common" || rarity.toLowerCase() == "c") rarityNo = 0;
                    if (rarity.toLowerCase() == "uncommon" || rarity.toLowerCase() == "u") rarityNo = 1;
                    if (rarity.toLowerCase() == "rare" || rarity.toLowerCase() == "r") rarityNo = 2;
                    if (rarity.toLowerCase() == "mythic" || rarity.toLowerCase() == "m") rarityNo = 3;
                    if (cardRarityNo < rarityNo) include[j] = false;
                }
                else if (check.substring(0,2) == "r>" || check.substring(0,7) == "rarity>") {
                    var rarity = check.split(">")[1];
                    var rarityNo;
                    if (rarity.toLowerCase() == "common" || rarity.toLowerCase() == "c") rarityNo = 0;
                    if (rarity.toLowerCase() == "uncommon" || rarity.toLowerCase() == "u") rarityNo = 1;
                    if (rarity.toLowerCase() == "rare" || rarity.toLowerCase() == "r") rarityNo = 2;
                    if (rarity.toLowerCase() == "mythic" || rarity.toLowerCase() == "m") rarityNo = 3;
                    if (cardRarityNo <= rarityNo) include[j] = false;
                }
                if (check.substring(0,7) == "create:" || check.substring(0,8) == "creates:") {
                    var tokenType = check.split(":")[1];
                    if (cards[i].getElementsByTagName("related").length > 0) {
                        for (let k = 0; k < cards[i].getElementsByTagName("related").length; k++) {
                            var tempCards = xmlDoc.getElementsByTagName("carddex")[0].getElementsByTagName("cards")[0].getElementsByTagName("card");
                            var tokens = [];
                            for (let l = 0; l < tempCards.length; l++) {
                                if (tempCards[l].getElementsByTagName("name")[0].textContent == cards[i].getElementsByTagName("related")[0].textContent) {
                                        if (tempCards[l].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes(tokenType)) {
                                            tokens.push(tempCards[l]);
                                        }
                                }
                            }
                            if (tokens.length == 0) include[j] = false;
                        }
                    }
                    else include[j] = false;
                }
                if (check.substring(0,7) == "talent:") {
                    let temp = false;
                    for (let j = 0; j < cards[i].getElementsByTagName("text").length; j++) {
                        talents = cards[i].getElementsByTagName("text")[j].textContent.toLowerCase().split("*");
                        if (talents.length > 1) {
                            for (let k = 1; k < talents.length; k+=2) {
                                if (talents[k].includes(check.split(":")[1])) temp = true;
                            }
                        }
                    }
                    if (!temp) include[j] = false;
                }
                if (check.substring(0,6) == "talent" && (check.substring(6,7) == "=" || check.substring(6,7) == "<" || check.substring(6,7) == ">")) {
                    let talents = [];
                    for (let j = 0; j < cards[i].getElementsByTagName("text").length; j++) {
                        boldText = cards[i].getElementsByTagName("text")[j].textContent.toLowerCase().split("*");
                        if (boldText.length > 1) {
                            for (let k = 1; k < boldText.length; k+=2) {
                                for (let l = 0; l < talentKeywords.length; l++) {
                                    if (boldText[k].includes(talentKeywords[l]) && !talents.includes(talentKeywords[l])) talents.push(talentKeywords[l]);
                                }
                            }
                        }
                    }
                    let compare = "";
                    if (check.substring(6,8) == "<=" || check.substring(6,8) == ">=") compare = check.substring(6,8);
                    else compare = check.substring(6,7);
                    if (compare == "=" && !(talents.length == check.split("=")[1])) include[j] = false;
                    if (compare == "<" && !(talents.length < check.split("<")[1])) include[j] = false;
                    if (compare == "<=" && !(talents.length <= check.split("<=")[1])) include[j] = false;
                    if (compare == ">" && !(talents.length > check.split(">")[1])) include[j] = false;
                    if (compare == ">=" && !(talents.length >= check.split(">=")[1])) include[j] = false;
                }
                if (check.substring(0,7) == "precon:") {
                    let containsCard = false;
                    let searchName = check.split(":")[1].toLowerCase();
                    let finalI = -1;
                    for (let k = 0; k < commanderDeckText.length; k++) {
                        if (commanderDecks[k].includes(searchName)) finalI = k;
                    }
                    if (finalI > -1) {
                        for (let k = 0; k < commanderDeckText[finalI].split("\n").length; k++) {
                            let firstSpace = commanderDeckText[finalI].split("\n")[k].indexOf(" ");
                            if (firstSpace > -1) {
                                let cardEntry = commanderDeckText[finalI].split("\n")[k].substring(firstSpace + 1, commanderDeckText[finalI].split("\n")[k].length - 1);
                                if (cardEntry.toLowerCase() == cards[i].getElementsByTagName("name")[0].textContent.toLowerCase()) containsCard = true;
                            }
                        }
                    }
                    if (!containsCard) include[j] = false;
                }
                if (check.substring(0,4) == "tag:") {
                    var tag = check.split(":")[1];
                    let containsTag = false;
                    if (cards[i].getElementsByTagName("tag").length > 0) {
                        for (let k = 0; k < cards[i].getElementsByTagName("tag").length; k++) {
                            if (tag.toLowerCase() == cards[i].getElementsByTagName("tag")[k].textContent.toLowerCase()) containsTag = true;
                        }
                    }
                    if (!containsTag) include[j] = false;
                }
                if (check == "legal:primordial" || check == "legal:pioneer") {
                    let format = false;
                    for (let k = 0; k < cards[i].getElementsByTagName("set").length; k++) {
                        if (cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "KFS" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "KOF" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "CRO" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "ABY" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "WOG" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "SKA" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "EXS" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "AZU" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "NAT" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "VCL" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "MSS" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "DRT" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "FES" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "POS" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "INF" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "PSB" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "BLZ" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "NGA" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "RST" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "SEI" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "TRP" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "ZEL") format = true;
                    }
                    if (!format) include[j] = false;
                }
                if (check == "legal:standard") {
                    let format = false;
                    for (let k = 0; k < cards[i].getElementsByTagName("set").length; k++) {
                        if (
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "POS" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "INF" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "PSB" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "BLZ" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "NGA" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "RST" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "SEI" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "TRP" ||
                        cards[i].getElementsByTagName("set")[k].getElementsByTagName("code")[0].textContent == "ZEL") format = true;
                    }
                    if (!format) include[j] = false;
                }
                if (check == "legal:commander") {
                    let format = true;
                    if (cards[i].getElementsByTagName("name")[0].textContent.toLowerCase() == "wheel of woe") format = false;
                    if (!format) include[j] = false;
                }
                if (negate) {
                    if (include[j]) {include[j] = false;}
                    else {include[j] = true;}
                }
                if (include[j] == false) break;
            }
            let inclusion = true;
            for (let j = 0; j < terms.length; j++) {
                if (include[j] == false) inclusion = false;
            }
            if (inclusion) newCards.push(cards[i]);
        }
        if (random) {
            let index = Math.floor(Math.random() * newCards.length);
            let newCard = newCards[index];
            newCards = [];
            newCards.push(newCard);
        }
        LoadCards(newCards);
    }
}

function GetCardBack(card) {
    cardURL = "assets/card-parts/card";
    if (card.getElementsByTagName("frameoverride").length > 0) {
        cardURL = "assets/card-parts/" + card.getElementsByTagName("frameoverride")[0].textContent + ".svg";
    }
    else {
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Legendary")) cardURL = cardURL + "-legend";
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent.includes("hybrid")) cardURL = cardURL + "-hybrid";
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent.includes("prepared")) cardURL = cardURL + "-prepared";
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Basic")) cardURL = cardURL + "-basic";
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Snow")) cardURL = cardURL + "-snow";
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Fiery")) cardURL = cardURL + "-fiery";
        if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Land")) cardURL = cardURL + "-land";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Artifact")) cardURL = cardURL + "-artifact";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Saga")) cardURL = cardURL + "-saga";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Class")) cardURL = cardURL + "-class";

        if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Basic")) {
            if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "W") cardURL = cardURL + "-plains.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "U") cardURL = cardURL + "-island.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "B") cardURL = cardURL + "-swamp.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "R") cardURL = cardURL + "-mountain.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "G") cardURL = cardURL + "-forest.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "") cardURL = cardURL + "-wastes.svg";
        }
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Land")) {
            if (card.getElementsByTagName("text")[0].textContent.includes("any")
                && card.getElementsByTagName("text")[0].textContent.includes("color")) cardURL = cardURL + "-gold.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "W") cardURL = cardURL + "-white.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "U") cardURL = cardURL + "-blue.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "B") cardURL = cardURL + "-black.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "R") cardURL = cardURL + "-red.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "G") cardURL = cardURL + "-green.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "") cardURL = cardURL + "-colorless.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "WU") cardURL = cardURL + "-azorius.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "UB") cardURL = cardURL + "-dimir.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "BR") cardURL = cardURL + "-rakdos.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "RG") cardURL = cardURL + "-gruul.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "WG") cardURL = cardURL + "-selesnya.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "WB") cardURL = cardURL + "-orzhov.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "UR") cardURL = cardURL + "-izzet.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "BG") cardURL = cardURL + "-golgari.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "WR") cardURL = cardURL + "-boros.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("coloridentity")[0].textContent == "UG") cardURL = cardURL + "-simic.svg";
            else cardURL = cardURL + "-gold.svg";
            return cardURL;
        }
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Planeswalker")) {
            cardURL = cardURL + "-planeswalker";
            if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "tall") cardURL = cardURL + "-tall";
            if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "W") cardURL = cardURL + "-white.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "U") cardURL = cardURL + "-blue.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "B") cardURL = cardURL + "-black.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "R") cardURL = cardURL + "-red.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "G") cardURL = cardURL + "-green.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WU") cardURL = cardURL + "-azorius.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UB") cardURL = cardURL + "-dimir.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "BR") cardURL = cardURL + "-rakdos.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "RG") cardURL = cardURL + "-gruul.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WG") cardURL = cardURL + "-selesnya.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WB") cardURL = cardURL + "-orzhov.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UR") cardURL = cardURL + "-izzet.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "BG") cardURL = cardURL + "-golgari.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WR") cardURL = cardURL + "-boros.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UG") cardURL = cardURL + "-simic.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "") cardURL = cardURL + "-colorless.svg";
            else cardURL = cardURL + "-gold.svg";
        }
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "split") {
            if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WU") cardURL = cardURL + "-split-azorius.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UB") cardURL = cardURL + "-split-dimir.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "BR") cardURL = cardURL + "-split-rakdos.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "RG") cardURL = cardURL + "-split-gruul.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WG") cardURL = cardURL + "-split-selesnya.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WB") cardURL = cardURL + "-split-orzhov.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UR") cardURL = cardURL + "-split-izzet.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "BG") cardURL = cardURL + "-split-golgari.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WR") cardURL = cardURL + "-split-boros.svg";
            else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UG") cardURL = cardURL + "-split-simic.svg";
        }

        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "W") cardURL = cardURL + "-white.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "U") cardURL = cardURL + "-blue.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "B") cardURL = cardURL + "-black.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "R") cardURL = cardURL + "-red.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "G") cardURL = cardURL + "-green.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "") cardURL = cardURL + "-colorless.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WU") cardURL = cardURL + "-azorius.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UB") cardURL = cardURL + "-dimir.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "BR") cardURL = cardURL + "-rakdos.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "RG") cardURL = cardURL + "-gruul.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WG") cardURL = cardURL + "-selesnya.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WB") cardURL = cardURL + "-orzhov.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UR") cardURL = cardURL + "-izzet.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "BG") cardURL = cardURL + "-golgari.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "WR") cardURL = cardURL + "-boros.svg";
        else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "UG") cardURL = cardURL + "-simic.svg";
        else cardURL = cardURL + "-gold.svg";

        if (card.getElementsByTagName("prop")[0].getElementsByTagName("manacost")[0].textContent.includes("V")
            && !card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Planeswalker")
            && !card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Artifact")) cardURL = cardURL.substring(0, cardURL.length - 4) + "-void.svg";
    }
    return cardURL;
}

function GetCardPT(card) {
    if (card.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Artifact")) cardURL = "assets/card-parts/pt-colorless.svg";
    else if (card.getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent.includes("hybrid")) cardURL = "assets/card-parts/pt-colorless.svg";
    else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "W") cardURL = "assets/card-parts/pt-white.svg";
    else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "U") cardURL = "assets/card-parts/pt-blue.svg";
    else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "B") cardURL = "assets/card-parts/pt-black.svg";
    else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "R") cardURL = "assets/card-parts/pt-red.svg";
    else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "G") cardURL = "assets/card-parts/pt-green.svg";
    else if (card.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "") cardURL = "assets/card-parts/pt-colorless.svg";
    else cardURL = "assets/card-parts/pt-gold.svg";
    return cardURL;
}

function GetSetSymbol(set, rarity) {
    return "assets/card-parts/" + set.toLowerCase() + "-" + rarity.substring(0,1).toLowerCase() + ".svg";
}

function GetSetName(code) {
    setName = "";
    var rawSets = xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set");
    for (let i = 0; i < rawSets.length; i++) {
        if (rawSets[i].getElementsByTagName("code")[0].textContent == code) setName = rawSets[i].getElementsByTagName("name")[0].textContent;
    }
    return setName;
}