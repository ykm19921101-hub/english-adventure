"use strict";
var EA = window.EA || {};

// ======== LocalStorage 封装 ========
EA.Storage = {
    _prefix: "ea_",
    save(key, data) {
        try {
            localStorage.setItem(this._prefix + key, JSON.stringify(data));
            return true;
        } catch(e) {
            console.warn("LocalStorage save failed:", e);
            return false;
        }
    },
    load(key, fallback = null) {
        try {
            const raw = localStorage.getItem(this._prefix + key);
            return raw ? JSON.parse(raw) : fallback;
        } catch(e) {
            console.warn("LocalStorage load failed:", e);
            return fallback;
        }
    },
    remove(key) {
        localStorage.removeItem(this._prefix + key);
    },
    clearAll() {
        const keys = Object.keys(localStorage).filter(k => k.startsWith(this._prefix));
        keys.forEach(k => localStorage.removeItem(k));
    }
};

// ======== 游戏状态管理 ========
EA.State = {
    getStars() { return EA.Storage.load("stars", 0); },
    addStars(n) {
        const s = this.getStars() + n;
        EA.Storage.save("stars", s);
        EA.UI.updateStars();
        return s;
    },
    getCompleted() { return EA.Storage.load("completed", []); },
    isCompleted(unitId) { return this.getCompleted().includes(unitId); },
    markCompleted(unitId) {
        const c = this.getCompleted();
        if (!c.includes(unitId)) { c.push(unitId); EA.Storage.save("completed", c); }
    },
    getBoardState(unitId) {
        return EA.Storage.load("board_" + unitId, {
            position: 0,
            answeredQuestions: [],
            diceHistory: []
        });
    },
    saveBoardState(unitId, state) {
        EA.Storage.save("board_" + unitId, state);
    },
    resetBoard(unitId) {
        EA.Storage.remove("board_" + unitId);
    },
    resetAll() {
        EA.Storage.clearAll();
        if (EA.UI) EA.UI.updateStars();
    },
    // ======== 闯关记录 ========
    getCompletionRecords() {
        return EA.Storage.load("completionRecords", []);
    },
    addCompletionRecord(unitId, levelName, icon) {
        const records = this.getCompletionRecords();
        records.push({
            unitId: unitId,
            levelName: levelName,
            icon: icon,
            completedAt: new Date().toLocaleString("zh-CN")
        });
        // 只保留最近30条
        if (records.length > 30) records.splice(0, records.length - 30);
        EA.Storage.save("completionRecords", records);
    },
    getAllWrongQuestions() {
        return EA.Storage.load("wrongQuestions", []);
    },
    addWrongQuestion(q) {
        const list = this.getAllWrongQuestions();
        const existing = list.find(w => w.questionId === q.questionId);
        if (existing) {
            existing.wrongCount++;
        } else {
            q.wrongCount = 1;
            list.push(q);
        }
        EA.Storage.save("wrongQuestions", list);
    },
    removeWrongQuestion(questionId) {
        const list = this.getAllWrongQuestions().filter(w => w.questionId !== questionId);
        EA.Storage.save("wrongQuestions", list);
    },
    removeAllWrongForUnit(unitId) {
        const list = this.getAllWrongQuestions().filter(w => w.unitId !== unitId);
        EA.Storage.save("wrongQuestions", list);
    }
};

// ======== UI 工具函数 ========
EA.UI = {
    updateStars() {
        const el = document.getElementById("navStarCount");
        if (el) el.textContent = EA.State.getStars();
    },
    showPage(pageId) {
        document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
        const page = document.getElementById(pageId);
        if (page) page.classList.add("active");
    },
    showMessage(text, icon, duration = 2000) {
        const el = document.createElement("div");
        el.style.cssText = "position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);z-index:250;background:rgba(44,62,80,0.92);color:#fff;padding:16px 28px;border-radius:20px;font-size:1.1rem;font-weight:600;text-align:center;pointer-events:none;animation:toastIn 0.3s ease,toastOut 0.3s ease " + (duration - 300) + "ms forwards;white-space:nowrap;";
        el.textContent = (icon || "") + " " + text;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), duration);
    },
    showStarBurst() {
        const el = document.createElement("div");
        el.className = "star-burst";
        el.textContent = "⭐";
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1000);
    },
    shake(element) {
        element.style.animation = "none";
        void element.offsetHeight;
        element.style.animation = "shake 0.4s ease";
    }
};

// ======== 导航 ========
EA.nav = {
    goHome() {
        EA.UI.showPage("pageLevelSelect");
        if (EA.LevelSelect) EA.LevelSelect.render();
    },
    goWrong() {
        EA.UI.showPage("pageWrongBank");
        if (EA.WrongBank) EA.WrongBank.render();
    }
};

// ======== 重置 ========
EA.reset = function() {
    EA.State.resetAll();
    EA.UI.showPage("pageLevelSelect");
    if (EA.LevelSelect) EA.LevelSelect.render();
};
