
const columns = 28;
const rows = 17;

const mosaic = document.getElementById("mosaic");

let testing = false;
let currentSeason = "";

const palettes = {
    winter: {
        sky: ["#A8B9D0", "#CCD9E7", "#D8D4E5", "#E8E6F0"],
        leaves: ["#A8B9D0", "#CCD9E7", "#D8D4E5", "#E8E6F0"],
        ground: ["#E8E7E2", "#CCD3DF", "#B8B9CC", "#F2EFE6"]
    },

    spring: {
        sky: ["#B9D9E5", "#D6E4E6", "#E7E9C7", "#C5D8D2"],
        leaves: ["#A6C77C", "#CADF9B", "#83B69A", "#E7B8BD", "#F3E7B2"],
        ground: ["#A9C76B", "#C5D68C", "#86AA6D", "#D6D9A0"]
    },

    summer: {
        sky: ["#7AB8C4", "#A5D6DF", "#508DAD", "#C8E1E5"],
        leaves: ["#234F40", "#376C48", "#518C52", "#719D45", "#A9BE62"],
        ground: ["#719D45", "#A9BE62", "#D8D78A", "#518C52"]
    },

    autumn: {
        sky: ["#B8A0B0", "#D8B6B5", "#EBC8AF", "#E5D5BD"],
        leaves: ["#E2B54C", "#D79537", "#C77339", "#AB4935", "#E9CF8C"],
        ground: ["#C69A6B", "#D79537", "#E9CF8C", "#B87A46"]
    }
};

const bark = [
    "#78583E",
    "#936B4A",
    "#59483F"
];

// Create the mosaic grid
for (let i = 0; i < columns * rows; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    mosaic.appendChild(tile);
}

const tiles = document.querySelectorAll(".tile");

// Determine the season
function getSeason(hour) {
    if (hour < 7) {
        return "winter";
    } else if (hour < 13) {
        return "spring";
    } else if (hour < 19) {
        return "summer";
    } else {
        return "autumn";
    }
}

// Choose a consistent color for each tile
function pickColor(colors, i) {
    return colors[(i * 73 + 19) % colors.length];
}

// Change mosaic colors
function drawTree(season) {

    const palette = palettes[season];

    tiles.forEach(function(tile, i) {

        const x = i % columns;
        const y = Math.floor(i / columns);

        const trunk =
            x >= 13 && x <= 14 &&
            y >= 7 && y <= 14;

        const branches =
            y >= 3 && y <= 9 &&
            (
                x === 13 - (9 - y) ||
                x === 14 + (9 - y)
            );

        const crown =
            ((x - 13.5) ** 2) / 110 +
            ((y - 5.5) ** 2) / 26 < 1;

        if (trunk || branches) {
            tile.style.backgroundColor =
                pickColor(bark, i);

        } else if (y >= 14) {
            tile.style.backgroundColor =
                pickColor(palette.ground, i);

        } else if (crown && season !== "winter") {
            tile.style.backgroundColor =
                pickColor(palette.leaves, i);

        } else {
            tile.style.backgroundColor =
                pickColor(palette.sky, i);
        }
    });

    document.getElementById("season").textContent = season;
}

// Read real time
function updateTime() {

    if (testing) return;

    const now = new Date();
    const hour = now.getHours();
    const season = getSeason(hour);

    document.getElementById("time").textContent =
        now.toLocaleTimeString();

    if (season !== currentSeason) {
        drawTree(season);
        currentSeason = season;
    }
}

// Test different hours
function testTime(hour) {

    testing = true;

    drawTree(getSeason(hour));

    document.getElementById("time").textContent =
        String(hour).padStart(2, "0") + ":00 — Test Mode";
}

// Return to real time
function liveTime() {
    testing = false;
    currentSeason = "";
    updateTime();
}

updateTime();

setInterval(updateTime, 1000);
