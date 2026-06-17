// ======== App 初始化 ========
EA.init = function() {
    // 初始化音效系统
    EA.Audio.init();

    // 更新星星显示
    EA.UI.updateStars();

    // 渲染关卡选择
    if (EA.LevelSelect) EA.LevelSelect.render();

    // 如果从关卡选择页进入棋盘，board 会被点击事件触发
    console.log("🌟 英语大冒险 KB2 期末闯关 已启动！");
};

// 页面加载完成后初始化
document.addEventListener("DOMContentLoaded", function() {
    EA.init();
});
