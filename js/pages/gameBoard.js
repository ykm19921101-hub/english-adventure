// ======== 棋盘游戏主逻辑 ========
EA.Board = {
    currentUnit: 0,
    boardState: null,

    startLevel(unitId) {
        this.currentUnit = unitId;
        const level = EA.getLevel(unitId);
        if (!level) return;

        this.boardState = EA.State.getBoardState(unitId);
        const tiles = level.tiles;

        if (this.boardState.position >= tiles.length) {
            this.boardState.position = 0;
        }

        EA.BoardRenderer.render(level, this.boardState);
        document.getElementById("diceBtn").disabled = false;
        document.getElementById("diceBtn").textContent = "🎲 掷骰子";
        document.getElementById("diceDisplay").textContent = "🎲";

        // 显示关卡进入语
        if (level.stageEnterMsg) {
            EA.UI.showMessage(level.stageEnterMsg, "👋", 2500);
        }
    },

    async rollDice() {
        if (!this.currentUnit || EA.Dice.isRolling) return;
        const level = EA.getLevel(this.currentUnit);
        if (!level) return;

        const diceBtn = document.getElementById("diceBtn");
        diceBtn.disabled = true;

        const value = await EA.Dice.roll();
        if (!value) { diceBtn.disabled = false; return; }

        let newPos = this.boardState.position + value;
        const maxPos = level.tiles.length - 1;
        if (newPos >= maxPos) newPos = maxPos;

        const boardState = this.boardState;

        // Animate step by step
        const animate = (from, to) => {
            return new Promise(resolve => {
                if (from > to) { resolve(); return; }
                (function step(cur) {
                    if (cur > to) { resolve(); return; }
                    boardState.position = cur;
                    EA.BoardRenderer.render(level, boardState);
                    setTimeout(() => step(cur + 1), 250);
                })(from + 1);
            });
        };
        await animate(this.boardState.position, newPos);

        EA.State.saveBoardState(this.currentUnit, this.boardState);

        // Trigger tile event
        const tile = level.tiles[newPos];
        await this.handleTile(tile, newPos);

        // Re-render and re-enable dice if not at end
        EA.BoardRenderer.render(level, this.boardState);
        if (this.boardState.position < maxPos) {
            diceBtn.disabled = false;
        }
    },

    async handleTile(tile, pos) {
        const level = EA.getLevel(this.currentUnit);
        if (!level) return;

        switch (tile.type) {
            case "question": {
                const questions = EA.getQuestionsForUnit(this.currentUnit);
                const answered = this.boardState.answeredQuestions;
                const usedIds = answered.map(idx => questions[idx] ? questions[idx].id : null).filter(Boolean);
                const available = questions.filter(q => !usedIds.includes(q.id));

                if (available.length === 0) {
                    EA.UI.showMessage("这个单元的问题你都掌握了！继续前进吧~", "🎓", 2000);
                    return;
                }

                var question = available[Math.floor(Math.random() * available.length)];
                const questionIdx = questions.indexOf(question);

                try {
                    await new Promise(resolve => {
                        EA.QuestionEngine.showQuestion(question, (correct) => {
                            if (correct && !answered.includes(questionIdx)) {
                                answered.push(questionIdx);
                                EA.State.saveBoardState(this.currentUnit, this.boardState);
                            }
                            resolve();
                        });
                    });
                } catch (e) {
                    console.error("Question engine error:", e);
                }
                EA.BoardRenderer.render(level, this.boardState);
                break;
            }

            case "bonus":
                EA.Audio.sfx.star();
                EA.State.addStars(1);
                EA.UI.showStarBurst();
                EA.UI.showMessage("袁沐辰太棒了！获得一颗额外星星！", "⭐", 2000);
                break;

            case "boost":
                EA.Audio.sfx.boost(); {
                // 前进2步
                const newPos = Math.min(pos + 2, level.tiles.length - 1);
                if (newPos !== pos) {
                    EA.UI.showMessage("袁沐辰加速前进2步！冲啊！", "🏃", 2000);
                    this.boardState.position = newPos;
                    EA.State.saveBoardState(this.currentUnit, this.boardState);
                    EA.BoardRenderer.render(level, this.boardState);
                    await this.handleTile(level.tiles[newPos], newPos);
                }
                break;
            }

            case "trap":
                EA.Audio.sfx.trap(); {
                // 后退3步，但不能退到起点之前
                const newPos = Math.max(0, pos - 3);
                if (newPos !== pos) {
                    EA.UI.showMessage("哎呀！袁沐辰踩到陷阱后退3步！加油追回来！", "👎", 2500);
                    this.boardState.position = newPos;
                    EA.State.saveBoardState(this.currentUnit, this.boardState);
                    EA.BoardRenderer.render(level, this.boardState);
                    await this.handleTile(level.tiles[newPos], newPos);
                }
                break;
            }

            case "rest": {
                const msgs = [
                    "袁沐辰，休息一下，养精蓄锐！",
                    "袁沐辰，深呼吸，马上就能继续了！",
                    "袁沐辰，小憩片刻，继续闯关！",
                    "袁沐辰，你已经很棒了，歇一歇再走！",
                    "袁沐辰，坚持就是胜利，休息是为了走更远的路！",
                    "袁沐辰，前方还有精彩挑战，先放松一下！"
                ];
                EA.UI.showMessage(msgs[Math.floor(Math.random() * msgs.length)], "🌸", 2000);
                break;
            }

            case "end":
                EA.Audio.sfx.complete();
                await this.completeLevel();
                break;
        }

        EA.State.saveBoardState(this.currentUnit, this.boardState);
    },

    completeLevel() {
        return new Promise(resolve => {
            const level = EA.getLevel(this.currentUnit);
            if (!level) { resolve(); return; }

            const overlay = document.getElementById("completeOverlay");
            document.getElementById("completeLevelName").textContent =
                "关卡 " + this.currentUnit + "：" + level.icon + " " + level.name;
            document.getElementById("completeStars").textContent = "通关奖励：+3 ⭐";
            document.getElementById("completeMessage").textContent =
                this.currentUnit === 6
                    ? "🎄 恭喜袁沐辰通关了全部关卡！你太棒了！"
                    : "袁沐辰下一关等你挑战！继续加油！";

            EA.State.addStars(3);
            EA.State.markCompleted(this.currentUnit);

            // 记录闯关记录
            EA.State.addCompletionRecord(this.currentUnit, level.name, level.icon);

            EA.State.resetBoard(this.currentUnit);

            overlay.classList.add("active");
            resolve();
        });
    },

    // 再玩一次：重置当前棋盘，重新开始
    replayLevel() {
        document.getElementById("completeOverlay").classList.remove("active");
        EA.State.resetBoard(this.currentUnit);
        this.boardState = EA.State.getBoardState(this.currentUnit);
        this.startLevel(this.currentUnit);
    },

    goBackToLevelSelect() {
        document.getElementById("completeOverlay").classList.remove("active");
        EA.UI.showPage("pageLevelSelect");
        EA.LevelSelect.render();
    }
};
