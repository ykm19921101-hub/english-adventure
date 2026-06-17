// ======== 关卡定义 ========
// 每个关卡：棋盘格子布局 + 主题信息
// 新版35格大富翁风格棋盘，含 boost（前进2步）、trap（后退3步）
// S=start, E=end, Q=question, B=bonus, U=boost, T=trap, R=rest
EA.Levels = [
    {
        unitId: 1,
        name: "At the Farm",
        subtitle: "在农场",
        icon: "🐄",
        color: "#ffeaa7",
        description: "复习农场动物、现在进行时和have got",
        tiles: mkTiles([
            "S","Q","Q","Q","B",
            "Q","R","Q","T","Q",
            "Q","U","Q","Q","B",
            "Q","R","Q","T","Q",
            "Q","Q","U","Q","Q",
            "R","Q","Q","B","Q",
            "Q","Q","Q","Q","E"
        ]),
        questionCount: 23,
        stageEnterMsg: "袁沐辰，欢迎来到农场！🐄 动物朋友们都在等着你呢！"
    },
    {
        unitId: 2,
        name: "My Town",
        subtitle: "我的小镇",
        icon: "🏘️",
        color: "#74b9ff",
        description: "复习城镇地点和方位介词",
        tiles: mkTiles([
            "S","Q","Q","B","Q",
            "Q","Q","T","Q","R",
            "Q","B","Q","Q","U",
            "Q","Q","R","Q","T",
            "Q","U","Q","B","Q",
            "Q","Q","R","Q","Q",
            "Q","Q","Q","Q","E"
        ]),
        questionCount: 23,
        stageEnterMsg: "袁沐辰，欢迎来到小镇！🏘️ 你能找到医院和公园在哪里吗？"
    },
    {
        unitId: 3,
        name: "Our Clothes",
        subtitle: "我们的衣服",
        icon: "👗",
        color: "#a29bfe",
        description: "复习衣物词汇、穿着表达和have got",
        tiles: mkTiles([
            "S","Q","Q","Q","R",
            "Q","T","Q","Q","U",
            "Q","Q","B","Q","Q",
            "R","Q","Q","T","Q",
            "Q","B","Q","Q","U",
            "Q","Q","R","Q","B",
            "Q","Q","Q","Q","E"
        ]),
        questionCount: 23,
        stageEnterMsg: "袁沐辰，今天穿什么衣服呢？👗 来聊聊衣服吧！"
    },
    {
        unitId: 4,
        name: "Our Hobbies",
        subtitle: "我们的爱好",
        icon: "⚽",
        color: "#fd79a8",
        description: "复习爱好运动词汇和like+V-ing表达",
        tiles: mkTiles([
            "S","Q","B","Q","Q",
            "Q","Q","R","Q","T",
            "Q","Q","U","Q","Q",
            "B","Q","Q","R","Q",
            "Q","T","Q","Q","U",
            "Q","Q","B","Q","R",
            "Q","Q","Q","Q","E"
        ]),
        questionCount: 23,
        stageEnterMsg: "袁沐辰，你的爱好是什么？⚽ 让我们一边玩一边聊爱好！"
    },
    {
        unitId: 5,
        name: "My Birthday",
        subtitle: "我的生日",
        icon: "🎂",
        color: "#55efc4",
        description: "复习食物词汇和Would you like...?礼貌用语",
        tiles: mkTiles([
            "S","Q","Q","Q","Q",
            "R","Q","T","Q","B",
            "Q","Q","Q","U","Q",
            "Q","R","Q","Q","T",
            "B","Q","Q","U","Q",
            "Q","Q","R","B","Q",
            "Q","Q","Q","Q","E"
        ]),
        questionCount: 23,
        stageEnterMsg: "袁沐辰，生日快乐！🎂 派对上有好多好吃的呢！"
    },
    {
        unitId: 6,
        name: "On Holiday",
        subtitle: "去度假",
        icon: "🏖️",
        color: "#fdcb6e",
        description: "复习假期词汇和want to用法",
        tiles: mkTiles([
            "S","Q","Q","B","Q",
            "Q","R","Q","Q","T",
            "Q","U","Q","Q","B",
            "Q","Q","T","R","Q",
            "Q","Q","U","Q","Q",
            "B","Q","Q","R","Q",
            "Q","Q","Q","Q","E"
        ]),
        questionCount: 23,
        stageEnterMsg: "袁沐辰，放假啦！🏖️ 这个假期你想去哪里？"
    }
];

// 辅助函数：将缩写转换成完整的 tile 定义
// S=start, E=end, Q=question, B=bonus, U=boost(前进2步), T=trap(后退3步), R=rest
function mkTiles(codes) {
    var map = {
        "S": { type: "start", label: "起点" },
        "E": { type: "end", label: "终点" },
        "Q": { type: "question", label: "?" },
        "B": { type: "bonus", label: "⭐" },
        "U": { type: "boost", label: "🏃" },
        "T": { type: "trap", label: "👎" },
        "R": { type: "rest", label: "🌸" }
    };
    var tiles = [];
    for (var i = 0; i < codes.length; i++) {
        tiles.push(map[codes[i]]);
    }
    return tiles;
}

EA.getLevel = function(unitId) {
    return EA.Levels.find(function(l) { return l.unitId === unitId; });
};
