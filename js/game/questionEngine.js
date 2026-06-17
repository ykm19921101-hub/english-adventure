// ======== 答题引擎 ========
// 支持8种题型：choice / truefalse / fillin / dictation / reorder / match / sort / reading
EA.QuestionEngine = {
    _currentCallback: null,
    _currentQuestion: null,
    _userAnswer: null,

    showQuestion(question, callback) {
        this._currentCallback = callback;
        this._currentQuestion = question;
        this._userAnswer = null;

        var overlay = document.getElementById("questionOverlay");
        var modal = document.getElementById("questionModal");
        var progress = document.getElementById("questionProgress");
        var text = document.getElementById("questionText");
        var options = document.getElementById("questionOptions");
        var feedback = document.getElementById("questionFeedback");

        overlay.classList.add("active");
        progress.textContent = "";
        options.innerHTML = "";
        feedback.className = "question-feedback";
        feedback.style.display = "none";
        feedback.innerHTML = "";

        // Render question text
        if (question.type === "reorder") {
            text.textContent = "请把单词排列成正确的句子：";
        } else if (question.type === "match") {
            text.textContent = question.questionText;
        } else if (question.type === "sort") {
            text.textContent = question.questionText;
        } else if (question.type === "reading") {
            text.textContent = question.questionText;
            // Passage will be rendered in options area first
        } else {
            text.textContent = question.questionText;
        }

        // Dispatch to type-specific renderer
        switch (question.type) {
            case "choice":
                this._renderChoice(question, options);
                break;
            case "truefalse":
                this._renderTrueFalse(question, options);
                break;
            case "fillin":
                this._renderFillIn(question, options);
                break;
            case "dictation":
                this._renderDictation(question, options);
                break;
            case "reorder":
                this._renderReorder(question, options);
                break;
            case "match":
                this._renderMatch(question, options);
                break;
            case "sort":
                this._renderSort(question, options);
                break;
            case "reading":
                this._renderReading(question, options);
                break;
            default:
                this._renderChoice(question, options);
        }
    },

    // ======== 选择题 ========
    _renderChoice(q, container) {
        var self = this;
        var opts = q.options || [];
        opts.forEach(function(opt) {
            var btn = document.createElement("button");
            btn.className = "question-option";
            btn.textContent = opt;
            btn.onclick = function() {
                if (self._userAnswer !== null) return; // already answered
                self._userAnswer = opt;
                container.querySelectorAll(".question-option").forEach(function(b) { b.disabled = true; });
                btn.classList.add("selected");
                self._checkAndShow(opt);
            };
            container.appendChild(btn);
        });
    },

    // ======== 判断题 ========
    _renderTrueFalse(q, container) {
        var self = this;
        var labels = { "T": "✅ 对（True）", "F": "❌ 错（False）" };
        ["T", "F"].forEach(function(val) {
            var btn = document.createElement("button");
            btn.className = "question-option";
            btn.textContent = labels[val];
            btn.onclick = function() {
                if (self._userAnswer !== null) return;
                self._userAnswer = val;
                container.querySelectorAll(".question-option").forEach(function(b) { b.disabled = true; });
                btn.classList.add("selected");
                self._checkAndShow(val);
            };
            container.appendChild(btn);
        });
    },

    // ======== 填空题 ========
    _renderFillIn(q, container) {
        var self = this;
        var wrapper = document.createElement("div");
        wrapper.style.cssText = "display:flex;flex-direction:column;gap:10px;";

        var input = document.createElement("input");
        input.type = "text";
        input.className = "question-option";
        input.placeholder = "在这里输入答案...";
        input.style.cssText = "padding:14px 18px;border:2px solid #dfe6e9;border-radius:14px;font-size:1rem;text-align:center;width:100%;outline:none;";
        wrapper.appendChild(input);

        var btn = document.createElement("button");
        btn.className = "question-option";
        btn.textContent = "✅ 确认提交";
        btn.style.cssText = "background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;font-weight:700;";
        btn.onclick = function() {
            if (self._userAnswer !== null) return;
            var val = input.value.trim();
            if (!val) { EA.UI.shake(input); return; }
            self._userAnswer = val;
            input.disabled = true;
            btn.disabled = true;
            self._checkAndShow(val);
        };
        wrapper.appendChild(btn);

        // Enter key support
        input.onkeydown = function(e) {
            if (e.key === "Enter") btn.onclick();
        };

        container.appendChild(wrapper);
        setTimeout(function() { input.focus(); }, 300);
    },

    // ======== 默写题 ========
    _renderDictation(q, container) {
        // Same UI as fillin but different prompt
        this._renderFillIn(q, container);
    },

    // ======== 连词成句 ========
    _renderReorder(q, container) {
        var self = this;
        var words = q.options ? q.options.slice() : [];
        // Shuffle words
        var shuffled = words.slice().sort(function() { return Math.random() - 0.5; });

        var selectedWords = [];

        var selectedArea = document.createElement("div");
        selectedArea.className = "word-selected-area";

        var wordBank = document.createElement("div");
        wordBank.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;";

        shuffled.forEach(function(word) {
            var chip = document.createElement("span");
            chip.className = "word-chip selected";
            chip.textContent = word;
            chip.onclick = function() {
                if (self._userAnswer !== null) return;
                // Add to selected
                selectedWords.push(word);
                chip.style.display = "none";
                self._renderSelectedWords(selectedArea, selectedWords, shuffled, wordBank);
            };
            wordBank.appendChild(chip);
        });

        var submitBtn = document.createElement("button");
        submitBtn.className = "question-option";
        submitBtn.textContent = "✅ 确认提交";
        submitBtn.style.cssText = "background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;font-weight:700;margin-top:12px;width:100%;";

        submitBtn.onclick = function() {
            if (self._userAnswer !== null) return;
            if (selectedWords.length === 0) return;
            // 拼接时去掉标点前的空格
            var sentence = selectedWords.reduce(function(acc, w, i) {
                if (i === 0) return w;
                if (w === "." || w === "?" || w === "!" || w === ",") return acc + w;
                return acc + " " + w;
            }, "");
            self._userAnswer = sentence;
            // Disable all word chips
            wordBank.querySelectorAll("span").forEach(function(s) { s.style.display = "none"; });
            selectedArea.querySelectorAll("span").forEach(function(s) { s.style.pointerEvents = "none"; });
            submitBtn.disabled = true;
            self._checkAndShow(sentence);
        };

        container.appendChild(selectedArea);
        container.appendChild(wordBank);
        container.appendChild(submitBtn);
    },

    _renderSelectedWords(area, words, allWords, wordBank) {
        area.innerHTML = "";
        words.forEach(function(w, i) {
            var chip = document.createElement("span");
            chip.className = "word-chip selected";
            chip.textContent = w;
            chip.onclick = function() {
                if (EA.QuestionEngine._userAnswer !== null) return;
                words.splice(i, 1);
                wordBank.querySelectorAll("span").forEach(function(s) {
                    if (s.textContent === w && s.style.display === "none") {
                        s.style.display = "";
                    }
                });
                EA.QuestionEngine._renderSelectedWords(area, words, allWords, wordBank);
            };
            area.appendChild(chip);
        });
    },

    // ======== 连线匹配 ========
    _renderMatch(q, container) {
        var self = this;
        var leftItems = q.leftItems || [];
        var rightItems = q.rightItems || [];
        var correctPairs = q.correctAnswer || [];

        // Shuffle right items
        var shuffledRight = rightItems.slice().sort(function() { return Math.random() - 0.5; });

        var selectedLeft = null;
        var matchedLeft = {};
        var matchedRight = {};

        var wrapper = document.createElement("div");
        wrapper.style.cssText = "display:flex;gap:12px;align-items:flex-start;";

        // Left column
        var leftCol = document.createElement("div");
        leftCol.style.cssText = "flex:1;display:flex;flex-direction:column;gap:6px;";

        // Right column
        var rightCol = document.createElement("div");
        rightCol.style.cssText = "flex:1;display:flex;flex-direction:column;gap:6px;";

        function renderColumns() {
            leftCol.innerHTML = "";
            rightCol.innerHTML = "";

            leftItems.forEach(function(item) {
                var btn = document.createElement("button");
                btn.className = "match-item";
                btn.textContent = item;
                if (matchedLeft[item]) {
                    btn.classList.add("matched");
                    btn.disabled = true;
                } else if (selectedLeft === item) {
                    btn.classList.add("selected");
                }
                btn.onclick = function() {
                    if (self._userAnswer !== null) return;
                    if (matchedLeft[item]) return;
                    if (selectedLeft === item) {
                        selectedLeft = null;
                    } else {
                        selectedLeft = item;
                    }
                    renderColumns();
                };
                leftCol.appendChild(btn);
            });

            shuffledRight.forEach(function(item) {
                var btn = document.createElement("button");
                btn.className = "match-item";
                btn.textContent = item;
                if (matchedRight[item]) {
                    btn.classList.add("matched");
                    btn.disabled = true;
                }
                btn.onclick = function() {
                    if (self._userAnswer !== null) return;
                    if (!selectedLeft) return;
                    if (matchedRight[item]) return;
                    // Form pair
                    matchedLeft[selectedLeft] = item;
                    matchedRight[item] = selectedLeft;
                    selectedLeft = null;
                    renderColumns();
                };
                rightCol.appendChild(btn);
            });
        }

        var submitBtn = document.createElement("button");
        submitBtn.className = "question-option";
        submitBtn.textContent = "✅ 确认提交";
        submitBtn.style.cssText = "background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;font-weight:700;margin-top:12px;width:100%;";

        submitBtn.onclick = function() {
            if (self._userAnswer !== null) return;
            if (Object.keys(matchedLeft).length < correctPairs.length) {
                EA.UI.showMessage("请完成所有连线后再提交！", "⚠️", 1500);
                return;
            }
            // Build user's pairs
            var userPairs = [];
            for (var key in matchedLeft) {
                userPairs.push([key, matchedLeft[key]]);
            }
            self._userAnswer = userPairs;
            submitBtn.disabled = true;
            self._checkAndShow(userPairs);
        };

        renderColumns();

        wrapper.appendChild(leftCol);
        wrapper.appendChild(rightCol);
        container.appendChild(wrapper);
        container.appendChild(submitBtn);
    },

    // ======== 分类题 ========
    _renderSort(q, container) {
        var self = this;
        var items = q.sortItems ? q.sortItems.slice() : [];
        var categories = q.categories || [];
        var correctAnswers = q.correctAnswer || [];

        var assignments = {}; // item -> category
        var selectedCategory = null;

        var catRow = document.createElement("div");
        catRow.style.cssText = "display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;justify-content:center;";

        categories.forEach(function(cat) {
            var btn = document.createElement("button");
            btn.className = "sort-cat-btn";
            btn.textContent = cat;
            btn.onclick = function() {
                if (self._userAnswer !== null) return;
                if (selectedCategory === cat) {
                    selectedCategory = null;
                } else {
                    selectedCategory = cat;
                }
                renderSort();
            };
            catRow.appendChild(btn);
        });

        var itemsArea = document.createElement("div");
        itemsArea.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;";

        function renderSort() {
            catRow.querySelectorAll(".sort-cat-btn").forEach(function(b) {
                b.classList.remove("active");
                if (b.textContent === selectedCategory) b.classList.add("active");
            });

            itemsArea.innerHTML = "";
            var remaining = items.filter(function(item) { return !assignments[item]; });
            var assigned = items.filter(function(item) { return assignments[item]; });

            if (remaining.length === 0 && assigned.length > 0) {
                // Show summary of assignments
                var summary = document.createElement("div");
                summary.style.cssText = "width:100%;margin-bottom:8px;";
                categories.forEach(function(cat) {
                    var catItems = assigned.filter(function(item) { return assignments[item] === cat; });
                    if (catItems.length > 0) {
                        var line = document.createElement("div");
                        line.style.cssText = "font-size:0.85rem;padding:4px 0;color:#2d3436;";
                        line.innerHTML = "<strong>" + cat + "：</strong>" + catItems.join("、");
                        summary.appendChild(line);
                    }
                });
                itemsArea.appendChild(summary);
            }

            remaining.forEach(function(item) {
                var chip = document.createElement("span");
                chip.className = "word-chip selected";
                chip.textContent = item;
                chip.onclick = function() {
                    if (self._userAnswer !== null) return;
                    if (!selectedCategory) {
                        EA.UI.showMessage("请先选择一个分类！", "👆", 1200);
                        return;
                    }
                    assignments[item] = selectedCategory;
                    selectedCategory = null;
                    renderSort();
                };
                itemsArea.appendChild(chip);
            });
        }

        var submitBtn = document.createElement("button");
        submitBtn.className = "question-option";
        submitBtn.textContent = "✅ 确认提交";
        submitBtn.style.cssText = "background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;font-weight:700;margin-top:12px;width:100%;";

        submitBtn.onclick = function() {
            if (self._userAnswer !== null) return;
            if (Object.keys(assignments).length < items.length) {
                EA.UI.showMessage("请把所有项目都分好类！", "⚠️", 1500);
                return;
            }
            var userAssignments = [];
            for (var key in assignments) {
                userAssignments.push([key, assignments[key]]);
            }
            self._userAnswer = userAssignments;
            submitBtn.disabled = true;
            self._checkAndShow(userAssignments);
        };

        container.appendChild(catRow);
        container.appendChild(itemsArea);
        container.appendChild(submitBtn);
        renderSort();
    },

    // ======== 阅读理解 ========
    _renderReading(q, container) {
        var self = this;
        // Render passage first
        if (q.readingPassage) {
            var passage = document.createElement("div");
            passage.className = "reading-passage";
            passage.textContent = q.readingPassage;
            container.appendChild(passage);
        }
        // Then render question as choice
        var opts = q.options || [];
        opts.forEach(function(opt) {
            var btn = document.createElement("button");
            btn.className = "question-option";
            btn.textContent = opt;
            btn.onclick = function() {
                if (self._userAnswer !== null) return;
                self._userAnswer = opt;
                container.querySelectorAll(".question-option").forEach(function(b) { b.disabled = true; });
                btn.classList.add("selected");
                self._checkAndShow(opt);
            };
            container.appendChild(btn);
        });
    },

    // ======== 答案判定 ========
    _checkAnswer(q, userAnswer) {
        switch (q.type) {
            case "choice":
            case "reading":
                return userAnswer === q.correctAnswer;

            case "truefalse":
                return userAnswer === q.correctAnswer;

            case "fillin":
            case "dictation":
                // Case-insensitive, trim
                var ua = String(userAnswer).trim().toLowerCase();
                var ca = String(q.correctAnswer).trim().toLowerCase();
                return ua === ca;

            case "reorder":
                // Normalize: remove space before punctuation, then compare
                var norm = function(s) {
                    return String(s).trim().toLowerCase().replace(/\s+([.,!?])/g, "$1");
                };
                return norm(userAnswer) === norm(q.correctAnswer);

            case "match":
                // Compare all pairs
                var correctPairs = q.correctAnswer || [];
                if (!Array.isArray(userAnswer) || userAnswer.length !== correctPairs.length) {
                    return false;
                }
                return correctPairs.every(function(cp) {
                    return userAnswer.some(function(up) {
                        return up[0] === cp[0] && up[1] === cp[1];
                    });
                });

            case "sort":
                // Compare all item-category assignments
                var correctAssign = q.correctAnswer || [];
                if (!Array.isArray(userAnswer) || userAnswer.length !== correctAssign.length) {
                    return false;
                }
                return correctAssign.every(function(ca) {
                    return userAnswer.some(function(ua) {
                        return ua[0] === ca[0] && ua[1] === ca[1];
                    });
                });

            default:
                return String(userAnswer).trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();
        }
    },

    // ======== 检查并显示反馈 ========
    _checkAndShow(userAnswer) {
        var q = this._currentQuestion;
        var correct = this._checkAnswer(q, userAnswer);

        if (correct) {
            EA.Audio.sfx.correct();
            EA.State.addStars(1);
            EA.UI.showStarBurst();
            EA.UI.showMessage("太棒了，袁沐辰！+1⭐", "✅", 1500);
        } else {
            EA.Audio.sfx.wrong();
            EA.UI.showMessage("没关系，看看正确答案！", "❌", 2000);
            // Record wrong answer
            this._recordWrong(q, userAnswer);
        }

        this._showFeedback(correct, q, userAnswer);
    },

    // ======== 显示反馈面板 ========
    _showFeedback(correct, q, userAnswer) {
        var self = this;
        var feedback = document.getElementById("questionFeedback");
        feedback.style.display = "block";

        var kp = EA.Knowledge[q.knowledgePoint];
        var videoUrl = kp ? "https://search.bilibili.com/all?keyword=" + encodeURIComponent(kp.videoSearch) : "";

        var html = "";

        if (correct) {
            feedback.className = "question-feedback correct";
            html += "<div style='font-size:1.1rem;font-weight:700;'>✅ 回答正确！太厉害了！</div>";
        } else {
            feedback.className = "question-feedback wrong";
            html += "<div style='font-size:1.1rem;font-weight:700;'>❌ 回答错误，继续加油！</div>";
            html += "<div style='margin-top:8px;'>你的答案：<span style='color:#c92a2a;'>" + this._formatAnswer(userAnswer) + "</span></div>";
            html += "<div style='margin-top:4px;'>正确答案：<span style='color:#2b8a3e;font-weight:600;'>" + this._formatAnswer(q.correctAnswer) + "</span></div>";

            // Knowledge point explanation
            if (kp) {
                html += "<div class='explanation'>";
                html += "<strong>📖 " + kp.label + "</strong><br>";
                html += kp.explanation;
                html += "</div>";
            }

            // B站视频链接
            if (videoUrl) {
                html += "<a class='video-link' href='" + videoUrl + "' target='_blank' style='display:inline-block;margin-top:8px;padding:8px 16px;background:#fb7299;color:#fff;border-radius:20px;font-size:0.85rem;font-weight:600;text-decoration:none;'>📺 去B站看视频讲解</a>";
            }
        }

        // Continue button
        html += "<button class='next-btn' style='display:block;width:100%;margin-top:12px;padding:12px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border-radius:14px;font-size:1rem;font-weight:700;text-align:center;cursor:pointer;border:none;'>继续 ➡️</button>";

        feedback.innerHTML = html;

        // Continue button handler
        feedback.querySelector(".next-btn").onclick = function() {
            var overlay = document.getElementById("questionOverlay");
            overlay.classList.remove("active");
            if (self._currentCallback) {
                self._currentCallback(correct);
                self._currentCallback = null;
            }
            self._currentQuestion = null;
            self._userAnswer = null;
        };
    },

    // ======== 记录错题 ========
    _recordWrong(q, userAnswer) {
        var kp = EA.Knowledge[q.knowledgePoint];
        var wrongItem = {
            questionId: q.id,
            questionText: q.questionText,
            wrongAnswer: this._formatAnswer(userAnswer),
            correctAnswer: this._formatAnswer(q.correctAnswer),
            unitId: q.unitId,
            knowledgePoint: q.knowledgePoint,
            explanation: kp ? kp.explanation : "",
            videoSearchUrl: kp ? kp.videoSearch : ""
        };
        EA.State.addWrongQuestion(wrongItem);
    },

    // ======== 格式化答案显示 ========
    _formatAnswer(answer) {
        if (Array.isArray(answer)) {
            return answer.map(function(pair) {
                if (Array.isArray(pair)) {
                    return pair.join(" → ");
                }
                return String(pair);
            }).join("，");
        }
        return String(answer);
    }
};
