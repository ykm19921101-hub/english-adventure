// ======== 骰子逻辑 ========
EA.Dice = {
    value: 1,
    isRolling: false,

    async roll() {
        if (this.isRolling) return 0;
        this.isRolling = true;
        this.value = Math.floor(Math.random() * 3) + 1;

        const display = document.getElementById("diceDisplay");
        if (!display) { this.isRolling = false; return this.value; }

        display.classList.add("rolling");
        EA.Audio.sfx.dice();
        const faces = ["●", "●●", "●●●"];
        const rollInterval = setInterval(() => {
            display.textContent = faces[Math.floor(Math.random() * 3)];
        }, 80);

        return new Promise((resolve) => {
            setTimeout(() => {
                clearInterval(rollInterval);
                display.textContent = faces[this.value - 1];
                display.classList.remove("rolling");
                this.isRolling = false;
                resolve(this.value);
            }, 600);
        });
    }
};