// ======== 错题库页面 ========
EA.WrongBank = {
    render() {
        const container = document.getElementById("wrongList");
        container.innerHTML = "";
        const wrongs = EA.State.getAllWrongQuestions();

        if (wrongs.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🎉</div>
                    <h2>暂无错题！</h2>
                    <p>你已经全部掌握了，继续闯关吧！</p>
                </div>
            `;
            return;
        }

        // Group by unit
        const unitNames = ["At the Farm", "My Town", "Our Clothes", "Our Hobbies", "My Birthday", "On Holiday"];
        const unitIcons = ["🐄", "🏘️", "👗", "⚽", "🎂", "🏖️"];
        const grouped = {};
        wrongs.forEach(w => {
            const u = w.unitId || 1;
            if (!grouped[u]) grouped[u] = [];
            grouped[u].push(w);
        });

        Object.keys(grouped).sort().forEach(unitId => {
            const group = document.createElement("div");
            group.className = "wrong-group";

            const title = document.createElement("div");
            title.className = "wrong-group-title";
            title.textContent = unitIcons[unitId - 1] + " " + unitNames[unitId - 1] + "（" + grouped[unitId].length + "题）";
            group.appendChild(title);

            grouped[unitId].forEach(w => {
                const item = document.createElement("div");
                item.className = "wrong-item";

                const kp = EA.Knowledge[w.knowledgePoint];
                const videoUrl = kp ? "https://search.bilibili.com/all?keyword=" + encodeURIComponent(kp.videoSearch) : "";

                item.innerHTML = `
                    <div class="q-text">${w.questionText}</div>
                    <div class="q-meta">
                        你的答案：<span class="q-your-answer">${w.wrongAnswer}</span>
                        &nbsp;|&nbsp;正确答案：<span class="q-answer">${w.correctAnswer}</span>
                        &nbsp;|&nbsp;答错次数：${w.wrongCount}次
                    </div>
                    <div class="q-analysis">
                        <strong>📖 知识点：${kp ? kp.label : w.knowledgePoint}</strong><br>
                        ${kp ? kp.explanation : "认真复习一下吧！"}
                    </div>
                    ${videoUrl ? `<a class="q-video-link" href="${videoUrl}" target="_blank">📺 看视频讲解</a>` : ""}
                    <button class="retry-btn" onclick="EA.WrongBank.retryQuestion('${w.questionId}')">🔄 重做此题</button>
                    <button class="retry-btn" style="background:#dfe6e9;color:#636e72;margin-left:8px;" onclick="EA.WrongBank.removeQuestion('${w.questionId}')">🗑️ 已掌握</button>
                `;

                group.appendChild(item);
            });

            container.appendChild(group);
        });
    },

    retryQuestion(questionId) {
        const q = EA.getQuestionById(questionId);
        if (!q) return;

        EA.QuestionEngine.showQuestion(q, (correct) => {
            if (correct) {
                EA.State.removeWrongQuestion(questionId);
                this.render();
            } else {
                // Wrong again - already recorded by question engine
                this.render();
            }
        });
    },

    removeQuestion(questionId) {
        if (confirm("确定要将此题从错题库移除吗？")) {
            EA.State.removeWrongQuestion(questionId);
            this.render();
        }
    }
};
