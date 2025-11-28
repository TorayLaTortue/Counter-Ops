function goTo(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

/* ============================================
   SETUP PAGE
   ============================================ */
let players = [];

function generateNameInputs() {
    const count = parseInt(document.getElementById("playerCount").value);
    let html = "";

    for (let i = 1; i <= count; i++) {
        html += `<input id="p${i}" placeholder="Player ${i} name">`;
    }
    document.getElementById("nameInputs").innerHTML = html;
}
generateNameInputs();


function startGame() {
    players = [];

    const count = parseInt(document.getElementById("playerCount").value);
    const startPoints = parseInt(document.getElementById("startPoints").value);

    for (let i = 1; i <= count; i++) {
        const name = document.getElementById("p" + i).value.trim() || "Player " + i;
        players.push({ name, points: startPoints });
    }

    renderPlayers();
    goTo('gameScreen');
}

/* ============================================
   RENDER PLAYERS
   ============================================ */
function renderPlayers() {
    let html = "";

    players.forEach((player, i) => {
        html += `
<div class="player-card" id="card${i}">
    <div class="player-card-top">${player.name}</div>

    <div class="player-card-middle">
        <div class="points" id="pts${i}">${player.points}</div>
    </div>

    <div class="player-card-bottom">
        <button class="point-btn" onclick="changePoints(${i},1)">+1</button>
        <button class="point-btn" onclick="changePoints(${i},-1)">-1</button>
    </div>
</div>`;
    });

    document.getElementById("players").innerHTML = html;
}

/* ============================================
   POINT SYSTEM + HIT + ELIMINATION
   ============================================ */
function changePoints(i, value) {
    players[i].points += value;
    if (players[i].points < 0) players[i].points = 0;

    const card = document.getElementById("card" + i);
    const pts = document.getElementById("pts" + i);

    pts.textContent = players[i].points;

    // Hit animation
    if (value < 0 && players[i].points > 0) {
        card.classList.add("hit");
        setTimeout(() => card.classList.remove("hit"), 250);
    }

    // Elimination
    if (players[i].points === 0) {
        card.classList.add("eliminated");
    }

    checkWinner();
}

/* ============================================
   WINNER CHECK + RANKING
   ============================================ */
function checkWinner() {
    const alive = players.filter(p => p.points > 0);

    if (alive.length === 1) {
        const winner = alive[0];

        // Winner card
        document.getElementById("winnerCard").innerHTML = `
            <div class="player-card" style="width:220px;height:320px;margin:auto;">
                <div class="player-card-top">${winner.name}</div>
                <div class="player-card-middle"><div class="points">${winner.points}</div></div>
            </div>
        `;

        // Ranking
        const rankingHTML = players
            .sort((a, b) => b.points - a.points)
            .map((p, index) =>
                `<p><b>${index + 1}.</b> ${p.name} — ${p.points} pts</p>`
            )
            .join("");

        document.getElementById("ranking").innerHTML = rankingHTML;

        goTo('endScreen');
    }
}

/* ============================================
   GLOSSARY
   ============================================ */
const attacks = [
    ["Keylogger", "Records keystrokes", ["Antivirus","OS Updates"]],
    ["Brute Force Attack", "Password guessing", ["Passkey","Password Manager"]],
    ["Malware", "Malicious software", ["Antivirus","Firewall"]],
    ["Phishing", "Fake messages", ["MFA","User Training"]],
    ["Worm", "Self-spreading attack", ["Network Segmentation","Firewall"]],
    ["Ransomware", "Locks your files", ["OS Updates","Input Validation"]],
    ["SQL Injection", "Database breach", ["User Training","Input Validation"]],
    ["Fake Wi-Fi Hotspot", "Steals traffic", ["VPN","Network Segmentation"]],
    ["DDoS Attack", "Overloads servers", ["VPN","MFA"]],
    ["Man-in-the-Middle", "Intercepts communication", ["Passkey","Password Manager"]],
];

const defenses = [
    ["Antivirus","Removes malware", ["Keylogger","Malware"]],
    ["OS Security Updates","Fix vulnerabilities", ["Keylogger","Ransomware"]],
    ["Password Manager","Stores passwords", ["Brute Force","MITM"]],
    ["Passkey","Identity verification", ["Brute Force","MITM"]],
    ["Firewall","Blocks traffic", ["Malware","Worm"]],
    ["Network Segmentation","Divides network", ["Worm","Fake Hotspot"]],
    ["User Training","Teaches awareness", ["Phishing","SQL Injection"]],
    ["MFA","Extra login step", ["Phishing","DDoS"]],
    ["VPN","Encrypts traffic", ["Fake Hotspot","DDoS"]],
    ["Input Validation","Sanitises input", ["SQL Injection","Ransomware"]],
];

const specials = [
    ["Packet Sniffer","Look at a hand"],
    ["System Reboot","New hand of 5"],
    ["System Scan","Draw 2 cards"],
    ["Data Heist","Steal 2 cards"],
    ["Clone Payload","Duplicate attack"],
    ["Honeypot Shield","+1 instead of -1"],
    ["Master Technician","Immune 1 turn"],
    ["Reverse Protocol","Reflect attack"],
];

function renderGlossary() {
    const atkHTML = attacks.map(a => `
        <div class="glossary-card">
            <div class="glossary-card-title">${a[0]}</div>
            <div>${a[1]}</div>
            <div>${a[2].map(d => `<span class="badge">${d}</span>`).join("")}</div>
        </div>`).join("");

    const defHTML = defenses.map(a => `
        <div class="glossary-card">
            <div class="glossary-card-title">${a[0]}</div>
            <div>${a[1]}</div>
            <div>${a[2].map(d => `<span class="badge">${d}</span>`).join("")}</div>
        </div>`).join("");

    const spHTML = specials.map(a => `
        <div class="glossary-card">
            <div class="glossary-card-title">${a[0]}</div>
            <div>${a[1]}</div>
        </div>`).join("");

    document.getElementById("glossaryAttacks").innerHTML = atkHTML;
    document.getElementById("glossaryDefenses").innerHTML = defHTML;
    document.getElementById("glossarySpecials").innerHTML = spHTML;
}

renderGlossary();
