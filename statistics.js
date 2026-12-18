
var parser = new DOMParser();
var xmlDoc;
var xmlSet;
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
    Search();

    var input = document.getElementById("search")?.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            ResetSearch();
        }
    });
}

function ResetSearch() {
    window.location.href = "statistics.html?search=" + document.getElementById("search").value;
}

function LoadCards(cards) {
    let cardCount = cards.length;
    let manaCount = 0;
    let whiteCount = 0;
    let blueCount = 0;
    let blackCount = 0;
    let redCount = 0;
    let greenCount = 0;
    let colorlessCount = 0;
    let creatureCount = 0;
    let artifactCount = 0;
    let enchantmentCount = 0;
    let landCount = 0;
    let instantCount = 0;
    let sorceryCount = 0;
    let planeswalkerCount = 0;
    let battleCount = 0;
    let powerCount = 0;
    let toughnessCount = 0;
    let mysticalCount = 0;
    let potencyCount = 0;
    let typelineCount = 0;
    let types = ["Artifact", "Battle", "Condition", "Creature", "Emblem", "Enchantment", "Instant", "Land", "Planeswalker", "Sorcery"];
    let typeCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    let subtypes = [];
    let subtypeCount = [];
    let barColors = [];
    let chartMV = [];
    let chartPow = [];
    let chartTou = [];
    let chartName = [];

    for (let i = 0; i < cards.length; i++) {
        manaCount += Number(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent);
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent.toLowerCase().includes("w")) whiteCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent.toLowerCase().includes("u")) blueCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent.toLowerCase().includes("b")) blackCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent.toLowerCase().includes("r")) redCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent.toLowerCase().includes("g")) greenCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("colors")[0].textContent.toLowerCase() == "") colorlessCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("creature")) {
            creatureCount++;
            if (!isNaN(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[0]))
            powerCount += Number(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[0]);
            if (!isNaN(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[1]))
            toughnessCount += Number(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[1]);
            chartMV.push(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("cmc")[0].textContent);
            chartPow.push(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[0]);
            chartTou.push(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("pt")[0].textContent.split("/")[1]);
            chartName.push(cards[i].getElementsByTagName("name")[0].textContent);
        }
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("mystical")) {
            mysticalCount++;
            if (!isNaN(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("potency")[0].textContent))
            potencyCount += Number(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("potency")[0].textContent);
        }
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("artifact")) artifactCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("enchantment")) enchantmentCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("land")) landCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("instant")) instantCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("sorcery")) sorceryCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("planeswalker")) planeswalkerCount++;
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.toLowerCase().includes("battle")) battleCount++;
        typelineCount += cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(" ").length;

        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes(String.fromCharCode(8212))) {
            for (let type in cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(String.fromCharCode(8212).concat(" "))[1].split(" ")) {
                if (!subtypes.includes(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(String.fromCharCode(8212).concat(" "))[1].split(" ")[type])) {
                    subtypes.push(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(String.fromCharCode(8212).concat(" "))[1].split(" ")[type]);
                }
            }
        }
        for (let type in cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(" ")) {
            if (types.includes(cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(" ")[type])) {
                for (let j = 0; j < types.length; j++) {
                    if (types[j] == cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(" ")[type]) typeCount[j]++;
                }
            }
        }
        subtypes.sort();
    }

    for (let j = 0; j < Math.max(subtypes.length, types.length); j++) {
        subtypeCount.push(0);
        if (j % 5 == 0) barColors.push("#FFFFA0");
        if (j % 5 == 1) barColors.push("blue");
        if (j % 5 == 2) barColors.push("#202020");
        if (j % 5 == 3) barColors.push("red");
        if (j % 5 == 4) barColors.push("green");
    }
    for (let i = 0; i < cards.length; i++) {
        if (cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.includes(String.fromCharCode(8212))) {
            for (let k = 0; k < subtypes.length; k++) {
                for (let type in cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(String.fromCharCode(8212).concat(" "))[1].split(" ")) {
                    if (subtypes[k] == cards[i].getElementsByTagName("prop")[0].getElementsByTagName("type")[0].textContent.split(String.fromCharCode(8212).concat(" "))[1].split(" ")[type]) {
                        subtypeCount[k]++;
                    }
                }
            }
        }
    }

    document.getElementById("no-cards").innerHTML = cardCount;
    document.getElementById("cards-w").innerHTML = ((whiteCount / cardCount) * 100).toFixed(1) + "%";
    document.getElementById("cards-u").innerHTML = ((blueCount / cardCount) * 100).toFixed(1) + "%";
    document.getElementById("cards-b").innerHTML = ((blackCount / cardCount) * 100).toFixed(1) + "%";
    document.getElementById("cards-r").innerHTML = ((redCount / cardCount) * 100).toFixed(1) + "%";
    document.getElementById("cards-g").innerHTML = ((greenCount / cardCount) * 100).toFixed(1) + "%";
    document.getElementById("cards-c").innerHTML = ((colorlessCount / cardCount) * 100).toFixed(1) + "%";
    document.getElementById("mv").innerHTML = (manaCount / cardCount).toFixed(2);
    document.getElementById("pow").innerHTML = (powerCount / creatureCount).toFixed(2);
    document.getElementById("tou").innerHTML = (toughnessCount / creatureCount).toFixed(2);
    document.getElementById("pot").innerHTML = (potencyCount / mysticalCount).toFixed(2);
    document.getElementById("no-types").innerHTML = (typelineCount / cardCount).toFixed(2);

    let sorted = false;
    while (!sorted) {
        sorted = true;
        for (let i = 0; i < chartMV.length - 1; i++) {
            if (Number(chartMV[i]) > Number(chartMV[i + 1])) {
                [chartMV[i], chartMV[i + 1]] = [chartMV[i + 1], chartMV[i]];
                [chartPow[i], chartPow[i + 1]] = [chartPow[i + 1], chartPow[i]];
                [chartTou[i], chartTou[i + 1]] = [chartTou[i + 1], chartTou[i]];
                sorted = false;
            }
        }
    }
    
    new Chart("pt-mana", {
        type: "line",
        data: {
            labels: chartMV,
            datasets: [{
                backgroundColor: "red",
                borderColor: "rgba(0,0,0,0)",
                data: chartPow,
                fill: false,
                label: "Power"
            },
            {
                backgroundColor: "blue",
                borderColor: "rgba(0,0,0,0)",
                data: chartTou,
                fill: false,
                label: "Toughness"
            }]
        },
        options: {
            title: {
                display: true,
                text: "Mana value vs pt"
            },
            legend: {
                display: false
            },
            scales: {
                yAxes: [{
                    ticks: {
                        fontColor: "black",
                        fontSize: 14,
                        stepSize: 1,
                        beginAtZero: true
                    }
                }],
                xAxes: [{
                    ticks: {
                        fontColor: "black",
                        fontSize: 14
                    }
                }]
            }
        }
    });

    new Chart("type-breakdown", {
        type: "pie",
        data: {
            labels: types,
            datasets: [{
                backgroundColor: barColors,
                data: typeCount
            }]
        },
        options: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: "Type Distribution"
            }
        }
    });

    new Chart("subtype-breakdown", {
        type: "pie",
        data: {
            labels: subtypes,
            datasets: [{
                backgroundColor: barColors,
                data: subtypeCount
            }]
        },
        options: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: "Subtype Distribution"
            }
        }
    });
}