
canvas = [];

var parser = new DOMParser();
var xmlDoc;
var xmlSet;
var page = 0;
var maxPage = 0;
var commanderDeckText = []

async function OnLoad() {
    
    var xml = await fetch("assets/cards.xml");
    var text = await xml.text();
    xmlDoc = parser.parseFromString(text, "text/xml");
    var xml2 = await fetch("assets/sets.xml");
    var set = await xml2.text();
    xmlSet = parser.parseFromString(set, "text/xml");

    for (let i = 0; i < commanderDecks.length; i++) {
        let temp = await fetch("assets/commander-decks/" + commanderDecks[i]);
        commanderDeckText.push(await temp.text());
    }
    urlParams = new URLSearchParams(window.location.search)
    document.getElementById("search").value = urlParams.get('search');
    if (urlParams.get('sort') != null) document.getElementById("sort").value = urlParams.get('sort');
    Search();

    var input = document.getElementById("search")?.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            ResetSearch();
        }
    });
}

function Prev() {
    if (page > 0) {
        page--;
        Search();
    }
}

function Next() {
    if (page < maxPage - 1) {
        page++;
        Search();
    }
}

async function LoadCards(cards) {
    var sortOption = document.getElementById("sort").value;
    cards = SortCards(cards, sortOption);
    var cardTable = document.getElementById("card_table");
    cardTable.innerHTML = '';
    var row;
    maxPage = Math.ceil(cards.length / 60);
    let size = 1;
    if (cards.length == 1) size = 1.5;
    if (cards.length > 0) {
        for (let i = page * 60; i < cards.length && i < (page + 1) * 60; i++) {
            if (i % Math.max(1, Math.floor(innerWidth / 300)) == 0) {
                row = cardTable.insertRow();
            }
            var newCell = row.insertCell(-1);
            canvas[i] = document.createElement('canvas');
            canvas[i].classList.add("card");
            newCell.appendChild(canvas[i]);
            canvas[i].style.width = 252 * size + 'px';
            canvas[i].style.height = 352 * size + 'px';
            canvas[i].width = 504 * size;
            canvas[i].height = 704 * size;
            if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "transform") {
                let button = document.createElement('button');
                newCell.appendChild(button);
                button.style.paddingLeft = 10;
                button.style.paddingRight = 10;
                button.style.paddingTop = 5;
                button.style.paddingBottom = 5;
                button.textContent = "Transform";
                button.style.border = 0;
                button.style.display = "flex"
                button.style.justifySelf = "center";
                let transformed = false;
                button.addEventListener("click", function(){
                    let newCard;
                    let rawCards = xmlDoc.getElementsByTagName("carddex")[0].getElementsByTagName("cards")[0].getElementsByTagName("card");
                    for (let j = 0; j < rawCards.length; j++) {
                        if (rawCards[j].getElementsByTagName("name")[0].textContent == cards[i].getElementsByTagName('backface')[0].textContent) {
                            newCard = rawCards[j];
                        }
                    }
                    if (!transformed) {
                        DrawCard(canvas[i], newCard, size);
                        transformed = true;
                    }
                    else {
                        DrawCard(canvas[i], cards[i], size);
                        transformed = false;
                    }
                });
            }
            if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("layout")[0].textContent == "restore") {
                let div = document.createElement('div');
                div.style.justifySelf = "center";
                newCell.appendChild(div);
                for (let j = 0; j < 6; j++) {
                    let button = document.createElement('button');
                    div.appendChild(button);
                    button.style.paddingLeft = 5;
                    button.style.paddingRight = 5;
                    button.style.paddingTop = 5;
                    button.style.paddingBottom = 5;
                    if (j == 0) {button.innerHTML = "<img src='assets/card-parts/colorless-mana-symbol.svg' width='25'>";}
                    if (j == 1) {button.innerHTML = "<img src='assets/card-parts/white-mana-symbol.svg' width='25'>";}
                    if (j == 2) {button.innerHTML = "<img src='assets/card-parts/blue-mana-symbol.svg' width='25'>";}
                    if (j == 3) {button.innerHTML = "<img src='assets/card-parts/black-mana-symbol.svg' width='25'>";}
                    if (j == 4) {button.innerHTML = "<img src='assets/card-parts/red-mana-symbol.svg' width='25'>";}
                    if (j == 5) {button.innerHTML = "<img src='assets/card-parts/green-mana-symbol.svg' width='25'>";}
                    button.style.border = 0;
                    button.style.display = "flex"
                    button.style.justifySelf = "center";
                    button.style.float = "left";
                    button.addEventListener("click", function(){
                        let newCard;
                        let rawCards = xmlDoc.getElementsByTagName("carddex")[0].getElementsByTagName("cards")[0].getElementsByTagName("card");
                        if (j == 0) {
                            newCard = cards[i];
                        }
                        else {
                            for (let k = 0; k < rawCards.length; k++) {
                                if (rawCards[k].getElementsByTagName("name")[0].textContent == cards[i].getElementsByTagName('backface')[j-1].textContent) {
                                    newCard = rawCards[k];
                                }
                            }
                        }
                        DrawCard(canvas[i], newCard, size);
                    });
                }
            }
            canvas[i].addEventListener("click", function() {
                window.location.href = 'carddex.html?search=name="' + encodeURIComponent(cards[i].getElementsByTagName("name")[0].textContent) + '"';
            });
        }

        for (let i = page * 60; i < cards.length && i < (page + 1) * 60; i++) {
            DrawCard(canvas[i], cards[i], size);
        }
    }
    if (cards.length == 1) {
        var newCell = row.insertCell(-1);
        let div = document.createElement('div');
        div.style.width = 300;
        div.style.marginLeft = 50;
        div.style.textAlign = "justify";
        div.style.whiteSpace = "pre-wrap";
        newCell.appendChild(div);
        div.innerHTML = "<b>" + cards[0].getElementsByTagName("name")[0].textContent + "</b><br><br>";
        div.innerHTML += cards[0].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent + "<br><br>";
        for (let i = 0; i < cards[0].getElementsByTagName("text").length; i++) {
            div.innerHTML += cards[0].getElementsByTagName("text")[i].textContent + "<br><br>";
        }
        if (cards[0].getElementsByTagName("flavor").length > 0) {div.innerHTML += "<i>" + cards[0].getElementsByTagName("flavor")[0].textContent + "</i><br><br>"};
        if (cards[0].getElementsByTagName("pt").length > 0) {if (cards[0].getElementsByTagName("pt")[0] != "") {
            div.innerHTML += cards[0].getElementsByTagName("pt")[0].textContent + "<br><br>";
        }}
        let setTable = document.createElement('table');
        setTable.classList.add("alt-table");
        setTable.style.width = 400;
        newCell.appendChild(setTable);
        let setRow = setTable.insertRow(-1);
        let setCell1 = setRow.insertCell(-1);
        setCell1.style.width = 300;
        setCell1.innerHTML = "<b>Sets</b>";
        for (let i = 0; i < cards[0].getElementsByTagName("set").length; i++) {
            let setRow2 = setTable.insertRow(-1);
            let setCell2 = setRow2.insertCell(-1);
            setCell2.innerHTML = "<img align='center' src='" + GetSetSymbol(cards[0].getElementsByTagName("set")[i].getElementsByTagName("code")[0].textContent, "Common") + "' height='20px'/> " + GetSetName(cards[0].getElementsByTagName("set")[i].getElementsByTagName("code")[0].textContent);
            setCell2.style.cursor = "pointer";
            setCell2.addEventListener("click", function() {
                window.location.href = "carddex.html?search=set:" + encodeURIComponent(cards[0].getElementsByTagName("set")[i].getElementsByTagName("code")[0].textContent);
            })
        }

        if (cards[0].getElementsByTagName("related").length > 0) {
            let tokenTable = document.createElement('table');
            tokenTable.classList.add("alt-table");
            tokenTable.style.width = 400;
            tokenTable.style.marginTop = 100;
            newCell.appendChild(tokenTable);
            let tokenRow = tokenTable.insertRow(-1);
            let tokenCell = tokenRow.insertCell(-1);
            tokenCell.style.width = 300;
            tokenCell.innerHTML = "<b>Tokens</b>";
            for (let i = 0; i < cards[0].getElementsByTagName("related").length; i++) {
                let tableRow2 = tokenTable.insertRow(-1);
                let tableCell2 = tableRow2.insertCell(-1);
                if (cards[0].getElementsByTagName("related")[i].getElementsByTagName("name").length == 0) {
                    tableCell2.innerHTML = cards[0].getElementsByTagName("related")[i].textContent;
                }
                else {
                    tableCell2.innerHTML = cards[0].getElementsByTagName("related")[i].getElementsByTagName("name")[0].textContent;
                }
                tableCell2.style.cursor = "pointer";
                tableCell2.addEventListener("click", function() {
                    let set = cards[0].getElementsByTagName("set")[0].getElementsByTagName("code")[0].textContent;
                    if (cards[0].getElementsByTagName("related")[i].getElementsByTagName("name").length == 0) {
                        window.location.href = "carddex.html?search=set:" + set + "%20" + encodeURIComponent(cards[0].getElementsByTagName("related")[i].textContent);
                    }
                    else {
                        window.location.href = "carddex.html?search=set:" + set + "%20" + encodeURIComponent(cards[0].getElementsByTagName("related")[i].getElementsByTagName("name")[0].textContent + "%20p:" + cards[0].getElementsByTagName("related")[i].getElementsByTagName("id")[0].textContent);
                    }
            })
            }
        }
    }
    var cardCountText = document.getElementById("card-count");
    cardCountText.textContent = "Showing " + ((page * 60) + 1) + "-" + Math.min((page + 1) * 60, cards.length) + " of " + cards.length + " cards.";
}

function SortCards(cards, sort) {
    if (cards.length > 1) {
        let pivot = Math.floor(cards.length / 2);
        let partition1 = [];
        let partition2 = [];
        for (let i = 0; i < cards.length; i++) {
            if (Compare(cards[i], cards[pivot], sort) == -1) partition1.push(cards[i]);
            else if (i != pivot) partition2.push(cards[i]);
        }
        partition1 = SortCards(partition1, sort);
        partition2 = SortCards(partition2, sort);
        let newCards = [];
        if (partition1.length > 0) newCards = newCards.concat(partition1);
        newCards.push(cards[pivot]);
        if (partition2.length > 0) newCards = newCards.concat(partition2);
        return newCards;
    }
    else return cards;
}

function Compare(card1, card2, sort) {
    if (sort == "color") {
        let color1 = 6;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "W") color1 = 0;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "U") color1 = 1;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "B") color1 = 2;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "R") color1 = 3;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "G") color1 = 4;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent.length > 1) color1 = 5;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Land")) color1 = 7;
        
        let color2 = 6;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "W") color2 = 0;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "U") color2 = 1;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "B") color2 = 2;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "R") color2 = 3;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent == "G") color2 = 4;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent.length > 1) color2 = 5;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes("Land")) color2 = 7;

        if (color1 > color2) return 1;
        if (color1 < color2) return -1;
    }
    if (sort == "mv") {
        if (parseInt(card1.getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent) > parseInt(card2.getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent)) return 1;
        if (parseInt(card1.getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent) < parseInt(card2.getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent)) return -1;
    }
    if (sort == "rarity") {
        let rarity1 = 0;
        if (card1.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "common") rarity1 = 0;
        if (card1.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "uncommon") rarity1 = 1;
        if (card1.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "rare") rarity1 = 2;
        if (card1.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "mythic") rarity1 = 3;
        
        let rarity2 = 0;
        if (card2.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "common") rarity2 = 0;
        if (card2.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "uncommon") rarity2 = 1;
        if (card2.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "rare") rarity2 = 2;
        if (card2.getElementsByTagName("set")[0].getElementsByTagName("rarity")[0].textContent.toLowerCase() == "mythic") rarity2 = 3;

        if (rarity1 > rarity2) return 1;
        if (rarity1 < rarity2) return -1;
    }
    if (sort == "power") {
        let pow1 = 0;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("pt").length > 0) pow1 = parseInt(card1.getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[0]);
        
        let pow2 = 0;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("pt").length > 0) pow2 = parseInt(card2.getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[0]);

        if (pow1 > pow2) return 1;
        if (pow1 < pow2) return -1;
    }
    if (sort == "toughness") {
        let pow1 = 0;
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("pt").length > 0) pow1 = parseInt(card1.getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[1]);
        
        let pow2 = 0;
        if (card2.getElementsByTagName("prop")[0].getElementsByTagName("pt").length > 0) pow2 = parseInt(card2.getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[1]);

        if (pow1 > pow2) return 1;
        if (pow1 < pow2) return -1;
    }
    if (sort == "type") {
        if (card1.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent != card2.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent)
        return card1.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.localeCompare(card2.getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent);
    }
    if (sort == "release") {
        let years1 = [];
        let years2 = [];
        for (let k = 0; k < card1.getElementsByTagName("set").length; k++) {
            let finalI = -1;
            for (let l = 0; l < xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set").length; l++) {
                if (card1.getElementsByTagName("set")[0].getElementsByTagName("code")[0].textContent.toLowerCase() == xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set")[l].getElementsByTagName("code")[0].textContent.toLowerCase())
                    years1.push(xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set")[l].getElementsByTagName("release")[0].textContent);
            }
        }
        for (let k = 0; k < card2.getElementsByTagName("set").length; k++) {
            let finalI = -1;
            for (let l = 0; l < xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set").length; l++) {
                if (card2.getElementsByTagName("set")[0].getElementsByTagName("code")[0].textContent.toLowerCase() == xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set")[l].getElementsByTagName("code")[0].textContent.toLowerCase())
                    years2.push(xmlSet.getElementsByTagName("sets")[0].getElementsByTagName("set")[l].getElementsByTagName("release")[0].textContent);
            }
        }
        if (years1.length > 0 && years2.length > 0) {
            years1early = years1[0];
            for (let k = 0; k < years1[1]; k++) {
                if (parseInt(years1[k].split("/")[1]) < parseInt(years1early.split("/")[1])) years1early = years1[k];
                else if (parseInt(years1[k].split("/")[1]) == parseInt(years1early.split("/")[1]) && parseInt(years1[k].split("/")[0]) < parseInt(years1early.split("/")[0])) years1early = years1[k];
            }
            years2early = years2[0];
            for (let k = 0; k < years2[1]; k++) {
                if (parseInt(years2[k].split("/")[1]) < parseInt(years2early.split("/")[1])) years2early = years2[k];
                else if (parseInt(years2[k].split("/")[1]) == parseInt(years2early.split("/")[1]) && parseInt(years2[k].split("/")[0]) < parseInt(years2early.split("/")[0])) years2early = years2[k];
            }
            if (parseInt(years1early.split("/")[1]) < parseInt(years2early.split("/")[1])) return -1;
            if (parseInt(years1early.split("/")[1]) > parseInt(years2early.split("/")[1])) return 1;
            if (parseInt(years1early.split("/")[1]) == parseInt(years2early.split("/")[1]) && parseInt(years1early.split("/")[0]) < parseInt(years2early.split("/")[0])) return -1;
            if (parseInt(years1early.split("/")[1]) == parseInt(years2early.split("/")[1]) && parseInt(years1early.split("/")[0]) > parseInt(years2early.split("/")[0])) return 1;
        }
    }
    return card1.getElementsByTagName("name")[0].textContent.localeCompare(card2.getElementsByTagName("name")[0].textContent);
}

function ResetSearch() {
    window.location.href = "carddex.html?search=" + document.getElementById("search").value + "&sort=" + document.getElementById("sort").value;
}