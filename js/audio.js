// ======== 音效系统 - Web Audio API ========
// 无外部音频文件，全部用振荡器合成
// 背景音乐：单音儿歌旋律循环
// 音效：点击/答对/答错/星星/骰子/通关

EA.Audio = (function() {
    var ctx = null;
    var musicGain = null;
    var musicOn = false;
    var initialized = false;

    function init() {
        if (initialized) return;
        try {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
            musicGain = ctx.createGain();
            musicGain.gain.value = 0.12;
            musicGain.connect(ctx.destination);
            initialized = true;
            musicOn = EA.Storage.load("musicOn", true);
            if (musicOn) startMusic();
        } catch(e) {
            console.warn("Audio init failed:", e);
        }
    }

    // ======== 背景音乐 ========
    var melody = [262, 294, 330, 349, 392, 440, 392, 349, 330, 294, 262, 294, 330, 349, 330, 294, 262];
    var melodyTimes = [0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.5, 0.25, 0.25, 0.25, 0.25, 0.25, 0.5];
    var musicInterval = null;

    function playNote(freq, duration, gainNode) {
        if (!ctx || ctx.state === 'closed') return;
        try {
            var osc = ctx.createOscillator();
            var g = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            g.gain.value = 0;
            g.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.02);
            g.gain.linearRampToValueAtTime(0.1, ctx.currentTime + duration * 0.7);
            g.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);
            osc.connect(g);
            g.connect(gainNode);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);
        } catch(e) {}
    }

    function startMusic() {
        if (!initialized || !musicOn) return;
        stopMusic();
        if (ctx.state === 'suspended') ctx.resume();
        var totalTime = 0;
        for (var i = 0; i < melodyTimes.length; i++) totalTime += melodyTimes[i] * 1000;
        totalTime += 600;
        musicInterval = setInterval(function() {
            playMelodyStep();
        }, totalTime);
        playMelodyStep();
    }

    function playMelodyStep() {
        var time = ctx.currentTime;
        var t = 0;
        for (var i = 0; i < melody.length; i++) {
            var dur = melodyTimes[i] || 0.25;
            (function(freq, duration, offset) {
                setTimeout(function() { playNote(freq, duration, musicGain); }, offset * 1000);
            })(melody[i], dur, t);
            t += dur;
        }
    }

    function stopMusic() {
        if (musicInterval) { clearInterval(musicInterval); musicInterval = null; }
    }

    function toggleMusic() {
        musicOn = !musicOn;
        EA.Storage.save("musicOn", musicOn);
        if (musicOn) {
            if (ctx && ctx.state === 'suspended') ctx.resume();
            startMusic();
        } else {
            stopMusic();
        }
        document.getElementById("musicToggle").textContent = musicOn ? "🔊" : "🔇";
        return musicOn;
    }

    function isMusicOn() { return musicOn; }

    // ======== 音效 ========
    function playTone(freq, duration, type, vol) {
        if (!ctx || ctx.state === 'closed') return;
        try {
            if (ctx.state === 'suspended') ctx.resume();
            var osc = ctx.createOscillator();
            var g = ctx.createGain();
            osc.type = type || 'sine';
            osc.frequency.value = freq;
            g.gain.value = vol || 0.3;
            g.gain.linearRampToValueAtTime(0.001, ctx.currentTime + duration);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);
        } catch(e) {}
    }

    function sfxClick() { playTone(800, 0.06, 'square', 0.08); }
    function sfxCorrect() { playTone(523, 0.12, 'sine', 0.2); setTimeout(function() { playTone(659, 0.12, 'sine', 0.2); }, 80); setTimeout(function() { playTone(784, 0.18, 'sine', 0.25); }, 160); }
    function sfxWrong() { playTone(200, 0.2, 'sawtooth', 0.12); setTimeout(function() { playTone(150, 0.25, 'sawtooth', 0.1); }, 120); }
    function sfxStar() { playTone(880, 0.08, 'sine', 0.18); setTimeout(function() { playTone(1100, 0.12, 'sine', 0.2); }, 70); setTimeout(function() { playTone(1320, 0.18, 'sine', 0.2); }, 140); }
    function sfxDice() { for (var i = 0; i < 4; i++) { (function(d) { setTimeout(function() { playTone(400 + Math.random()*300, 0.05, 'square', 0.06); }, d * 50); })(i); } }
    function sfxComplete() { var notes = [523, 659, 784, 1047]; for (var i = 0; i < 4; i++) { (function(idx) { setTimeout(function() { playTone(notes[idx], 0.25, 'sine', 0.25); }, idx * 150); })(i); } }
    function sfxBoost() { playTone(600, 0.08, 'square', 0.12); setTimeout(function() { playTone(800, 0.12, 'square', 0.15); }, 80); }
    function sfxTrap() { playTone(300, 0.12, 'sawtooth', 0.1); setTimeout(function() { playTone(200, 0.18, 'sawtooth', 0.08); }, 100); }

    return {
        init: init,
        toggleMusic: toggleMusic,
        isMusicOn: isMusicOn,
        sfx: {
            click: sfxClick,
            correct: sfxCorrect,
            wrong: sfxWrong,
            star: sfxStar,
            dice: sfxDice,
            complete: sfxComplete,
            boost: sfxBoost,
            trap: sfxTrap
        }
    };
})();
