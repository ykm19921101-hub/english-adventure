// ======== 关卡选择页 ========
EA.LevelSelect = {
    render() {
        const grid = document.getElementById("levelGrid");
        grid.innerHTML = "";

        const levelNames = ["At the Farm", "My Town", "Our Clothes", "Our Hobbies", "My Birthday", "On Holiday"];
        const levelIcons = ["🐄", "🏘️", "👗", "⚽", "🎂", "🏖️"];

        for (let i = 0; i < 6; i++) {
            const unitId = i + 1;
            const completed = EA.State.isCompleted(unitId);
            const prevCompleted = unitId === 1 || EA.State.isCompleted(unitId - 1);
            const locked = !prevCompleted;

            const card = document.createElement("div");
            card.className = "level-card theme-" + unitId;
            if (locked) card.classList.add("locked");
            if (completed) card.classList.add("completed");

            const num = document.createElement("div");
            num.className = "level-number";
            num.textContent = unitId;
            card.appendChild(num);

            if (locked) {
                const lock = document.createElement("div");
                lock.className = "level-lock";
                lock.textContent = "🔒";
                card.appendChild(lock);
            } else if (completed) {
                const status = document.createElement("div");
                status.className = "level-status";
                status.textContent = "★";
                card.appendChild(status);
            }

            const icon = document.createElement("div");
            icon.className = "level-icon";
            icon.textContent = levelIcons[i];
            card.appendChild(icon);

            const name = document.createElement("div");
            name.className = "level-name";
            name.textContent = levelNames[i];
            card.appendChild(name);

            const sub = document.createElement("div");
            sub.className = "level-sub";
            sub.textContent = completed ? "✅ 已通关" : (locked ? "🔒 通关前一关解锁" : "👆 点击挑战");
            card.appendChild(sub);

            if (!locked) {
                card.onclick = () => {
                    document.getElementById("boardLevelTitle").textContent =
                        "关卡 " + unitId + "：" + levelIcons[i] + " " + levelNames[i];
                    EA.UI.showPage("pageGameBoard");
                    if (EA.Board) EA.Board.startLevel(unitId);
                };
            }

            grid.appendChild(card);
        }

        // 渲染闯关记录
        this.renderRecords(grid);
    },

    renderRecords(grid) {
        const records = EA.State.getCompletionRecords();
        if (records.length === 0) return;

        const section = document.createElement("div");
        section.style.cssText = "grid-column:1/-1;margin-top:16px;";

        const title = document.createElement("h3");
        title.style.cssText = "font-size:1rem;color:#2d3436;margin-bottom:8px;";
        title.textContent = "📋 闯关记录";
        section.appendChild(title);

        const list = document.createElement("div");
        list.style.cssText = "background:#fff;border-radius:16px;padding:12px 16px;box-shadow:0 2px 8px rgba(0,0,0,0.06);max-height:200px;overflow-y:auto;";

        // 显示最近5条
        const recent = records.slice(-5).reverse();
        recent.forEach(r => {
            const item = document.createElement("div");
            item.style.cssText = "padding:8px 0;border-bottom:1px solid #f0f0f0;font-size:0.85rem;color:#636e72;display:flex;justify-content:space-between;";
            item.innerHTML = '<span>' + r.icon + ' ' + r.levelName + '</span><span>' + r.completedAt + '</span>';
            list.appendChild(item);
        });

        section.appendChild(list);
        grid.appendChild(section);
    }
};
