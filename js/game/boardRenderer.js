// ======== 棋盘渲染器（大富翁风格）========
EA.BoardRenderer = {
    render(level, boardState) {
        const grid = document.getElementById("boardGrid");
        grid.innerHTML = "";

        const tiles = level.tiles;

        tiles.forEach((tile, idx) => {
            const div = document.createElement("div");
            div.className = "board-tile " + tile.type;
            div.dataset.index = idx;

            // Icon mapping
            const icons = {
                start: "🏁", end: "🎯", question: "❓",
                bonus: "⭐", boost: "🏃", trap: "👎", rest: "🌸"
            };
            div.textContent = icons[tile.type] || "❓";

            // Step number label (Monopoly style)
            const label = document.createElement("div");
            label.className = "tile-label";
            label.textContent = tile.label || "";
            div.appendChild(label);

            // Step number in corner
            const stepNum = document.createElement("div");
            stepNum.className = "tile-step";
            stepNum.textContent = idx + 1;
            div.appendChild(stepNum);

            // Player marker
            if (idx === boardState.position) {
                const marker = document.createElement("div");
                marker.className = "player-marker";
                div.appendChild(marker);
                div.classList.add("player-here");
            }

            // Dim answered question tiles
            if (tile.type === "question") {
                const qIdx = tiles.slice(0, idx).filter(t => t.type === "question").length;
                const answered = boardState.answeredQuestions;
                if (answered.includes(qIdx)) {
                    div.classList.add("answered");
                }
            }

            // Zone coloring (Monopoly style: group tiles by zone)
            const zone = Math.floor(idx / 7);
            if (zone < 5) {
                div.style.setProperty("--zone-color", ["#ffeaa7","#74b9ff","#a29bfe","#fd79a8","#55efc4"][zone]);
            }

            grid.appendChild(div);
        });
    }
};
