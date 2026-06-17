// ======== 题库 - 剑桥KB2 Units 1-6 ========
// 基于教材 Unit 1–6 关键句型汇总 + 每单元核心单词
// 重点句型/语法为主（choice/fillin/reorder），连线/分类精简
// 每单元43题：10 choice + 5 TF + 8 fillin + 8 dict + 8 reorder + 1 match + 1 sort + 2 reading
EA.Questions = [];

// ---------- 辅助函数 ----------
function _addQ(u, t, q, o, a, k, extra) {
    var item = { id: "u" + u + "_" + EA.Questions.length, unitId: u, type: t, questionText: q, correctAnswer: a, knowledgePoint: k };
    if (o) item.options = o;
    if (extra) Object.assign(item, extra);
    EA.Questions.push(item);
}
function addChoice(u, q, o, a, k) { _addQ(u, "choice", q, o, a, k); }
function addTF(u, q, a, k) { _addQ(u, "truefalse", q, ["T", "F"], a, k); }
function addFill(u, q, a, k) { _addQ(u, "fillin", q, null, a, k); }
function addDict(u, ch, a, k) { _addQ(u, "dictation", "请默写单词：「" + ch + "」", null, a, k); }
function addReorder(u, words, a, k) { _addQ(u, "reorder", "请把单词排列成正确的句子：", words, a, k); }
function addMatch(u, q, left, right, pairs, k) {
    _addQ(u, "match", q, null, pairs, k, { leftItems: left, rightItems: right });
}
function addSort(u, q, items, cats, answers, k) {
    _addQ(u, "sort", q, null, answers, k, { sortItems: items, categories: cats });
}
function addReading(u, passage, q, o, a, k) {
    _addQ(u, "reading", q, o, a, k, { readingPassage: passage });
}

// ##################################################################
//  Unit 1: At the Farm — 农场动物 / 现在进行时 / have got / So do I
// ##################################################################

// --- choice 选择题 (10题，重点语法) ---
addChoice(1, "I love horses. _____", ["So do I.", "I don't.", "Me too.", "Yes, I am."], "So do I.", "so_do_i");
addChoice(1, "He ______ sleeping in the bedroom.", ["am", "is", "are", "be"], "is", "present_continuous");
addChoice(1, "What ______ you doing? I'm reading.", ["am", "is", "are", "do"], "are", "present_continuous");
addChoice(1, "I ______ eating a watermelon now.", ["am", "is", "are", "be"], "am", "present_continuous");
addChoice(1, "Have you got a car? Yes, ______.", ["I have.", "I am.", "I do.", "I got."], "I have.", "have_got");
addChoice(1, "Has Maskman got a bike? No, ______.", ["he hasn't.", "he doesn't.", "he isn't.", "he haven't."], "he hasn't.", "have_got");
addChoice(1, "Where's the spider? It's ______ the cupboard.", ["on", "in", "at", "under"], "in", "preposition_in_on");
addChoice(1, "______ you got a big garden?", ["Have", "Has", "Do", "Are"], "Have", "have_got");
addChoice(1, "I like spiders. ______", ["So do I.", "I know.", "It's in the box.", "I don't."], "So do I.", "so_do_i");
addChoice(1, "The horse is ______ the garden.", ["on", "in", "at", "under"], "in", "preposition_in_on");

// --- truefalse 判断题 (5题) ---
addTF(1, "sheep 的复数形式还是 sheep，不加 s。", "T", "plurals");
addTF(1, "现在进行时结构：主语 + be + 动词ing。", "T", "present_continuous");
addTF(1, "in 表示「在……里面」，on 表示「在……上面」。", "T", "preposition_in_on");
addTF(1, "I love ducks. 同意的话回答 So do I.", "T", "so_do_i");
addTF(1, "I've got 是 I have got 的缩写，表示「我有」。", "T", "have_got");

// --- fillin 填空题 (8题，重点语法应用) ---
addFill(1, "写出 sheep 的复数形式：", "sheep", "plurals");
addFill(1, "用所给词填空：The cat ______ (sleep) under the chair now.", "is sleeping", "present_continuous");
addFill(1, "用所给词填空：The children ______ (run) in the garden.", "are running", "present_continuous");
addFill(1, "用所给词填空：______ you got a pencil?（Have / Has）", "Have", "have_got");
addFill(1, "用所给词填空：He ______ got a horse.（has / have）", "has", "have_got");
addFill(1, "用所给词填空：I ______ got a big garden.（have / has）", "have", "have_got");
addFill(1, "写出驴的英文单词：", "donkey", "animals");
addFill(1, "用所给词填空：The frog is ______ the box.（在……里面）", "in", "preposition_in_on");

// --- dictation 默写题 (8题，核心难记单词) ---
addDict(1, "厨房", "kitchen", "animals");
addDict(1, "蜘蛛", "spider", "animals");
addDict(1, "橱柜", "cupboard", "preposition_in_on");
addDict(1, "花园", "garden", "preposition_in_on");
addDict(1, "马", "horse", "animals");
addDict(1, "动物们", "animals", "animals");
addDict(1, "农场", "farm", "animals");
addDict(1, "绵羊", "sheep", "animals");

// --- reorder 连词成句 (8题，重点句型) ---
addReorder(1, ["this", "what", "is", "?"], "What is this?", "animals");
addReorder(1, ["do", "so", "I", "."], "So do I.", "so_do_i");
addReorder(1, ["he", "is", "sleeping", "."], "He is sleeping.", "present_continuous");
addReorder(1, ["are", "the", "where", "cows", "?"], "Where are the cows?", "animals");
addReorder(1, ["got", "have", "you", "a car", "?"], "Have you got a car?", "have_got");
addReorder(1, ["is", "it", "in", "the", "garden", "."], "It is in the garden.", "preposition_in_on");
addReorder(1, ["am", "I", "reading", "a book", "."], "I am reading a book.", "present_continuous");
addReorder(1, ["got", "I've", "a horse", "."], "I've got a horse.", "have_got");

// --- match 连线匹配 (1题，句型配对) ---
addMatch(1, "把问句和答句连起来", ["What's this?", "Where's the spider?", "Have you got a car?", "Do you like horses?"], ["It's a cow.", "It's in the cupboard.", "Yes, I have.", "So do I."], [["What's this?","It's a cow."],["Where's the spider?","It's in the cupboard."],["Have you got a car?","Yes, I have."],["Do you like horses?","So do I."]], "have_got");

// --- sort 分类题 (1题，语法分类) ---
addSort(1, "现在进行时 vs 一般现在时", ["He is sleeping.", "He likes cows.", "The cat is running.", "It is a duck.", "I am eating.", "She has a horse."], ["现在进行时", "一般现在时"], [["He is sleeping.","现在进行时"],["He likes cows.","一般现在时"],["The cat is running.","现在进行时"],["It is a duck.","一般现在时"],["I am eating.","现在进行时"],["She has a horse.","一般现在时"]], "present_continuous");

// --- reading 阅读理解 (2题) ---
addReading(1, "Tom lives on a farm. He has got a horse in the garden. He says hello to the cows and ducks every morning. He likes the sheep best. They are white and soft. Today he is feeding the chickens. The spider is in the cupboard and the cat is in the kitchen.", "Where does Tom live?", ["In a town.", "On a farm.", "In a flat.", "In a shop."], "On a farm.", "animals");
addReading(1, "Tom lives on a farm. He has got a horse in the garden. He says hello to the cows and ducks every morning. He likes the sheep best. They are white and soft. Today he is feeding the chickens. The spider is in the cupboard and the cat is in the kitchen.", "Where is the cat?", ["In the garden.", "In the cupboard.", "In the kitchen.", "On the farm."], "In the kitchen.", "preposition_in_on");


// ##################################################################
//  Unit 2: My Town — 地点 / 方位介词 behind/between/in front of/next to
// ##################################################################

// --- choice 选择题 (10题) ---
addChoice(2, "The park is ______ the hospital.", ["in front of", "in", "on", "under"], "in front of", "prepositions_place");
addChoice(2, "My flat is ______ the shop and the café.", ["behind", "between", "next to", "in"], "between", "prepositions_place");
addChoice(2, "The cat is hiding ______ the door.", ["in front of", "next to", "behind", "on"], "behind", "prepositions_place");
addChoice(2, "The hospital is ______ the park.", ["between", "behind", "next to", "in"], "next to", "prepositions_place");
addChoice(2, "Where is the ______? It's on Green Street.", ["flat", "cow", "shirt", "burger"], "flat", "town_places");
addChoice(2, "There is a ______ near my flat. Sick people go there.", ["shop", "park", "hospital", "café"], "hospital", "town_places");
addChoice(2, "I live in a ______ on Park Street.", ["farm", "flat", "beach", "garden"], "flat", "town_places");
addChoice(2, "Many cars and buses are on the ______.", ["park", "street", "hospital", "shop"], "street", "town_places");
addChoice(2, "The shop is ______ to the café.", ["next", "behind", "between", "in front"], "next", "prepositions_place");
addChoice(2, "Be responsible ______ your town.", ["on", "at", "in", "for"], "in", "town_places");

// --- truefalse 判断题 (5题) ---
addTF(2, "behind 表示「在……前面」。", "F", "prepositions_place");
addTF(2, "between 表示「在……之间」（两个东西中间）。", "T", "prepositions_place");
addTF(2, "in front of 和 behind 是反义词。", "T", "prepositions_place");
addTF(2, "next to 表示「在……旁边」。", "T", "prepositions_place");
addTF(2, "hospital 的意思是「公园」。", "F", "town_places");

// --- fillin 填空题 (8题) ---
addFill(2, "填空：The shop is ______ (在……旁边) the café.", "next to", "prepositions_place");
addFill(2, "填空：The park is ______ (在……前面) the hospital.", "in front of", "prepositions_place");
addFill(2, "填空：The cat is ______ (在……后面) the sofa.", "behind", "prepositions_place");
addFill(2, "填空：My flat is ______ (在……之间) the park and the shop.", "between", "prepositions_place");
addFill(2, "写出「街道」的英文单词：", "street", "town_places");
addFill(2, "写出「医院」的英文单词：", "hospital", "town_places");
addFill(2, "填空：I live in a ______ on Green Street.（公寓）", "flat", "town_places");
addFill(2, "填空：The café is ______ to the shop.（旁边）", "next", "prepositions_place");

// --- dictation 默写题 (8题) ---
addDict(2, "在……后面", "behind", "prepositions_place");
addDict(2, "在……之间", "between", "prepositions_place");
addDict(2, "在……前面", "in front of", "prepositions_place");
addDict(2, "在……旁边", "next to", "prepositions_place");
addDict(2, "医院", "hospital", "town_places");
addDict(2, "街道", "street", "town_places");
addDict(2, "公寓", "flat", "town_places");
addDict(2, "地方", "place", "town_places");

// --- reorder 连词成句 (8题) ---
addReorder(2, ["the", "where", "is", "hospital", "?"], "Where is the hospital?", "prepositions_place");
addReorder(2, ["park", "the", "is", "in front of", "the", "hospital", "."], "The park is in front of the hospital.", "prepositions_place");
addReorder(2, ["flat", "my", "is", "next to", "the", "shop", "."], "My flat is next to the shop.", "prepositions_place");
addReorder(2, ["the", "cat", "is", "behind", "the", "door", "."], "The cat is behind the door.", "prepositions_place");
addReorder(2, ["shop", "the", "is", "between", "the café", "and", "the park", "."], "The shop is between the café and the park.", "prepositions_place");
addReorder(2, ["live", "I", "in", "a", "flat", "."], "I live in a flat.", "town_places");
addReorder(2, ["is", "there", "a", "park", "near", "your", "flat", "?"], "Is there a park near your flat?", "town_places");
addReorder(2, ["do", "where", "you", "live", "?"], "Where do you live?", "town_places");

// --- match 连线匹配 (1题，介词填空配对) ---
addMatch(2, "介词填空：把句子和正确的词连起来", ["The cat is ___ the door.", "The park is ___ the hospital.", "My flat is ___ the shop.", "The shop is ___ the café."], ["behind", "in front of", "next to", "behind"], [["The cat is ___ the door.","behind"],["The park is ___ the hospital.","in front of"],["My flat is ___ the shop.","next to"],["The shop is ___ the café.","behind"]], "prepositions_place");

// --- sort 分类题 (1题) ---
addSort(2, "地点词 vs 方位词", ["hospital", "behind", "park", "between", "flat", "in front of"], ["地点", "方位词"], [["hospital","地点"],["behind","方位词"],["park","地点"],["between","方位词"],["flat","地点"],["in front of","方位词"]], "prepositions_place");

// --- reading 阅读理解 (2题) ---
addReading(2, "My name is Anna. I live in a small town. My flat is on Green Street. There is a shop next to my flat. Behind the shop there is a park. The hospital is between the park and the café. I like my town very much.", "Where is Anna's flat?", ["On Green Street.", "Behind the park.", "Near the hospital.", "In the café."], "On Green Street.", "town_places");
addReading(2, "My name is Anna. I live in a small town. My flat is on Green Street. There is a shop next to my flat. Behind the shop there is a park. The hospital is between the park and the café. I like my town very much.", "What is between the park and the café?", ["Anna's flat.", "A shop.", "The hospital.", "Green Street."], "The hospital.", "prepositions_place");


// ##################################################################
//  Unit 3: Our Clothes — 衣物 / wearing / have got
// ##################################################################

// --- choice 选择题 (10题) ---
addChoice(3, "He's ______ a blue T-shirt.", ["wearing", "wear", "wears", "to wear"], "wearing", "wearing");
addChoice(3, "They're ______ sunglasses.", ["wear", "wearing", "wears", "to wear"], "wearing", "wearing");
addChoice(3, "______ you got a jacket? Yes, I have.", ["Have", "Has", "Do", "Are"], "Have", "have_got");
addChoice(3, "I've ______ a big garden.", ["got", "get", "gets", "getting"], "got", "have_got");
addChoice(3, "She hasn't ______ a dress.", ["got", "get", "gets", "getting"], "got", "have_got");
addChoice(3, "Put ______ your shoes, please.", ["on", "in", "at", "up"], "on", "wearing");
addChoice(3, "She's wearing a white ______ today.", ["handbag", "dress", "hat", "all ok"], "dress", "clothes_vocab");
addChoice(3, "I wear ______ on my feet.", ["hat", "shirt", "socks", "handbag"], "socks", "clothes_vocab");
addChoice(3, "______ she got a hat? No, she hasn't.", ["Has", "Have", "Do", "Is"], "Has", "have_got");
addChoice(3, "选出不同类的单词：shirt, jeans, hat, ______", ["table", "dress", "socks", "shoes"], "table", "clothes_vocab");

// --- truefalse 判断题 (5题) ---
addTF(3, "He's wearing a hat. 意思是「他正戴着一顶帽子」。", "T", "wearing");
addTF(3, "Have you got a pen? 肯定回答是 Yes, I do.", "F", "have_got");
addTF(3, "I haven't got 是 I have not got 的缩写。", "T", "have_got");
addTF(3, "put on 表示「穿上」，反义词是 take off「脱下」。", "T", "wearing");
addTF(3, "dress 的意思是「鞋子」。", "F", "clothes_vocab");

// --- fillin 填空题 (8题) ---
addFill(3, "用所给词填空：She ______ (wear) a red dress now.", "is wearing", "wearing");
addFill(3, "用所给词填空：They ______ (wear) sunglasses.", "are wearing", "wearing");
addFill(3, "用所给词填空：______ you got a hat?（Have / Has）", "Have", "have_got");
addFill(3, "用所给词填空：______ she got a jacket?（Has / Have）", "Has", "have_got");
addFill(3, "用所给词填空：I ______ (have) got a new T-shirt.", "have", "have_got");
addFill(3, "写出「牛仔裤」的英文：", "jeans", "clothes_vocab");
addFill(3, "写出「太阳镜」的英文：", "sunglasses", "clothes_vocab");
addFill(3, "用所给词填空：Put ______ your shoes.（on / in）", "on", "wearing");

// --- dictation 默写题 (8题，核心难记单词) ---
addDict(3, "裤子", "trousers", "clothes_vocab");
addDict(3, "裙子", "skirt", "clothes_vocab");
addDict(3, "穿着（现在分词）", "wearing", "wearing");
addDict(3, "鞋子", "shoes", "clothes_vocab");
addDict(3, "袜子", "socks", "clothes_vocab");
addDict(3, "衣服", "clothes", "clothes_vocab");
addDict(3, "有（第三人称）", "has got", "have_got");
addDict(3, "有（第一人称）", "have got", "have_got");

// --- reorder 连词成句 (8题) ---
addReorder(3, ["is", "he", "wearing", "a", "blue", "T-shirt", "."], "He is wearing a blue T-shirt.", "wearing");
addReorder(3, ["are", "they", "wearing", "sunglasses", "."], "They are wearing sunglasses.", "wearing");
addReorder(3, ["you", "got", "have", "a jacket", "?"], "Have you got a jacket?", "have_got");
addReorder(3, ["got", "I've", "a", "big", "garden", "."], "I've got a big garden.", "have_got");
addReorder(3, ["on", "put", "your", "shoes", "."], "Put on your shoes.", "wearing");
addReorder(3, ["has", "she", "got", "a dress", "?"], "Has she got a dress?", "have_got");
addReorder(3, ["is", "what", "she", "wearing", "?"], "What is she wearing?", "wearing");
addReorder(3, ["got", "she hasn't", "a hat", "."], "She hasn't got a hat.", "have_got");

// --- match 连线匹配 (1题，问句答句配对) ---
addMatch(3, "把问句和答句连起来", ["Have you got a pen?", "Has she got a hat?", "What is he wearing?", "Are they wearing jeans?"], ["Yes, I have.", "No, she hasn't.", "He's wearing a T-shirt.", "Yes, they are."], [["Have you got a pen?","Yes, I have."],["Has she got a hat?","No, she hasn't."],["What is he wearing?","He's wearing a T-shirt."],["Are they wearing jeans?","Yes, they are."]], "have_got");

// --- sort 分类题 (1题，语法分类) ---
addSort(3, "wearing（正穿着）vs have got（拥有）", ["He's wearing a hat.", "I've got a car.", "She's wearing a dress.", "Have you got a pen?", "They're wearing shoes.", "He has got a bike."], ["wearing（穿着）", "have got（拥有）"], [["He's wearing a hat.","wearing（穿着）"],["I've got a car.","have got（拥有）"],["She's wearing a dress.","wearing（穿着）"],["Have you got a pen?","have got（拥有）"],["They're wearing shoes.","wearing（穿着）"],["He has got a bike.","have got（拥有）"]], "wearing");

// --- reading 阅读理解 (2题) ---
addReading(3, "Lucy is getting ready for school. She puts on her white shirt and blue jeans. She has got a new red hat. Her brother Tom is wearing a yellow T-shirt and black trousers. They are wearing their shoes. 'Have you got your bag?' Mum asks. 'Yes, I have!' says Lucy.", "What color is Lucy's hat?", ["White.", "Blue.", "Red.", "Yellow."], "Red.", "clothes_vocab");
addReading(3, "Lucy is getting ready for school. She puts on her white shirt and blue jeans. She has got a new red hat. Her brother Tom is wearing a yellow T-shirt and black trousers. They are wearing their shoes. 'Have you got your bag?' Mum asks. 'Yes, I have!' says Lucy.", "What is Tom wearing?", ["A white shirt.", "A yellow T-shirt.", "A red hat.", "Blue jeans."], "A yellow T-shirt.", "wearing");


// ##################################################################
//  Unit 4: Our Hobbies — 爱好 / like + V-ing / Does...like? / V-ing拼写
// ##################################################################

// --- choice 选择题 (10题) ---
addChoice(4, "I like ______ in the sea.", ["swimming", "swim", "swims", "to swimming"], "swimming", "like_love_dont");
addChoice(4, "She ______ cooking.", ["like", "likes", "don't like", "liking"], "likes", "like_love_dont");
addChoice(4, "I ______ like running. It's boring.", ["don't", "doesn't", "am not", "isn't"], "don't", "like_love_dont");
addChoice(4, "He ______ like painting.", ["don't", "doesn't", "isn't", "aren't"], "doesn't", "like_love_dont");
addChoice(4, "Does Grandpa like taking photos? Yes, ______.", ["he does", "he likes", "he is", "he do"], "he does", "does_like");
addChoice(4, "Does she like reading? No, ______.", ["she doesn't", "she don't", "she isn't", "she can't"], "she doesn't", "does_like");
addChoice(4, "I love ______ badminton with my friends.", ["playing", "play", "plays", "to playing"], "playing", "hobbies");
addChoice(4, "swim 的 -ing 形式是：", ["swimming", "swiming", "swim", "to swim"], "swimming", "v_ing_spelling");
addChoice(4, "drive 的 -ing 形式是：", ["driving", "driveing", "drivving", "drives"], "driving", "v_ing_spelling");
addChoice(4, "run 的 -ing 形式是：", ["running", "runing", "runs", "to run"], "running", "v_ing_spelling");

// --- truefalse 判断题 (5题) ---
addTF(4, "like 后面可以加动词 -ing 形式，比如 I like swimming.", "T", "like_love_dont");
addTF(4, "Does he like football? 肯定回答是 Yes, he likes.", "F", "does_like");
addTF(4, "swim → swimming 要双写 m，这是重读闭音节规则。", "T", "v_ing_spelling");
addTF(4, "drive → driving 要去掉 e 再加 -ing。", "T", "v_ing_spelling");
addTF(4, "I don't like driving. 意思是「我不喜欢开车」。", "T", "like_love_dont");

// --- fillin 填空题 (8题) ---
addFill(4, "用所给词填空：I love ______ (read) books.", "reading", "like_love_dont");
addFill(4, "用所给词填空：He ______ (like) basketball.", "likes", "like_love_dont");
addFill(4, "用所给词填空：______ (do) she like painting?", "Does", "does_like");
addFill(4, "用所给词填空：They ______ (not like) running.", "don't like", "like_love_dont");
addFill(4, "写出 swim 的 -ing 形式：", "swimming", "v_ing_spelling");
addFill(4, "写出 drive 的 -ing 形式：", "driving", "v_ing_spelling");
addFill(4, "写出 run 的 -ing 形式：", "running", "v_ing_spelling");
addFill(4, "写出 sit 的 -ing 形式：", "sitting", "v_ing_spelling");

// --- dictation 默写题 (8题，核心难记单词) ---
addDict(4, "游泳（-ing形式）", "swimming", "v_ing_spelling");
addDict(4, "跑步（-ing形式）", "running", "v_ing_spelling");
addDict(4, "坐着（-ing形式）", "sitting", "v_ing_spelling");
addDict(4, "开车（-ing形式）", "driving", "v_ing_spelling");
addDict(4, "骑马（-ing形式）", "riding", "v_ing_spelling");
addDict(4, "钓鱼（-ing形式）", "fishing", "v_ing_spelling");
addDict(4, "篮球", "basketball", "hobbies");
addDict(4, "羽毛球", "badminton", "hobbies");

// --- reorder 连词成句 (8题) ---
addReorder(4, ["like", "I", "swimming", "."], "I like swimming.", "like_love_dont");
addReorder(4, ["does", "she", "like", "painting", "?"], "Does she like painting?", "does_like");
addReorder(4, ["don't", "I", "like", "running", "."], "I don't like running.", "like_love_dont");
addReorder(4, ["likes", "he", "playing", "football", "."], "He likes playing football.", "like_love_dont");
addReorder(4, ["love", "I", "reading", "books", "."], "I love reading books.", "like_love_dont");
addReorder(4, ["does", "Grandpa", "like", "taking", "photos", "?"], "Does Grandpa like taking photos?", "does_like");
addReorder(4, ["doesn't", "she", "like", "cooking", "."], "She doesn't like cooking.", "like_love_dont");
addReorder(4, ["what", "do", "you", "like", "doing", "?"], "What do you like doing?", "hobbies");

// --- match 连线匹配 (1题，规则配对) ---
addMatch(4, "动词原形和 -ing 形式配对", ["swim", "drive", "run", "ride"], ["swimming", "driving", "running", "riding"], [["swim","swimming"],["drive","driving"],["run","running"],["ride","riding"]], "v_ing_spelling");

// --- sort 分类题 (1题，语法规则分类) ---
addSort(4, "动词 -ing 变化规则分类", ["walk→walking", "swim→swimming", "drive→driving", "run→running", "play→playing", "ride→riding", "sit→sitting", "take→taking"], ["直接+ing", "去e+ing", "双写+ing"], [["walk→walking","直接+ing"],["play→playing","直接+ing"],["drive→driving","去e+ing"],["ride→riding","去e+ing"],["take→taking","去e+ing"],["swim→swimming","双写+ing"],["run→running","双写+ing"],["sit→sitting","双写+ing"]], "v_ing_spelling");

// --- reading 阅读理解 (2题) ---
addReading(4, "Alex and his friends love sports. Alex likes playing football. He can run very fast. His friend Ben likes swimming. He goes to the pool every weekend. Lucy doesn't like sports. She likes reading and painting. She likes taking photos too. 'Does Lucy like swimming?' asks Ben. 'No, she doesn't,' says Alex.", "What does Alex like?", ["Swimming.", "Playing football.", "Reading.", "Painting."], "Playing football.", "hobbies");
addReading(4, "Alex and his friends love sports. Alex likes playing football. He can run very fast. His friend Ben likes swimming. He goes to the pool every weekend. Lucy doesn't like sports. She likes reading and painting. She likes taking photos too. 'Does Lucy like swimming?' asks Ben. 'No, she doesn't,' says Alex.", "Does Lucy like swimming?", ["Yes, she does.", "No, she doesn't.", "Yes, she likes.", "No, she don't."], "No, she doesn't.", "does_like");


// ##################################################################
//  Unit 5: My Birthday — 食物 / Would you like? / 宾格代词 / a/an
// ##################################################################

// --- choice 选择题 (10题) ---
addChoice(5, "Would you like a burger? ______", ["Yes, please.", "Yes, I am.", "No, I don't.", "Yes, I have."], "Yes, please.", "would_you_like");
addChoice(5, "Would you like some fries? No, ______.", ["thank you.", "please.", "I don't.", "I'm not."], "thank you.", "would_you_like");
addChoice(5, "I'd like ______ apple, please.", ["an", "a", "some", "the"], "an", "articles_a_an");
addChoice(5, "Look at ______! I can ride a bike!", ["me", "I", "my", "mine"], "me", "object_pronouns");
addChoice(5, "Give the cake to ______. He loves cake!", ["him", "he", "his", "he's"], "him", "object_pronouns");
addChoice(5, "This present is for ______. She is very happy.", ["her", "she", "hers", "she's"], "her", "object_pronouns");
addChoice(5, "Can you see ______? We are over here!", ["us", "we", "our", "ours"], "us", "object_pronouns");
addChoice(5, "I'd like ______ burger, please.", ["a", "an", "some", "the"], "a", "articles_a_an");
addChoice(5, "选出不同类：burger, cake, salad, ______", ["table", "pie", "fries", "sausage"], "table", "food_birthday");
addChoice(5, "Would you like ______ lemonade?", ["some", "a", "an", "the"], "some", "would_you_like");

// --- truefalse 判断题 (5题) ---
addTF(5, "Would you like...? 是礼貌地询问「你想要……吗？」", "T", "would_you_like");
addTF(5, "宾格代词 him 可以当主语用，比如 Him is tall.", "F", "object_pronouns");
addTF(5, "a 用在辅音音素开头的词前，an 用在元音音素开头。", "T", "articles_a_an");
addTF(5, "I'd like = I would like，意思是「我想要」。", "T", "would_you_like");
addTF(5, "Look at them. 中的 them 是宾格代词，代替「他们」。", "T", "object_pronouns");

// --- fillin 填空题 (8题) ---
addFill(5, "用宾格代词：Look at ____ (he).", "him", "object_pronouns");
addFill(5, "用宾格代词：This cake is for ____ (she).", "her", "object_pronouns");
addFill(5, "用宾格代词：Can you help ____ (we)?", "us", "object_pronouns");
addFill(5, "用宾格代词：I can see ____ (they).", "them", "object_pronouns");
addFill(5, "填空：I'd like ______ orange.（一个）", "an", "articles_a_an");
addFill(5, "填空：I'd like ______ burger.（一个）", "a", "articles_a_an");
addFill(5, "填空：Would you like ______ fries?（一些）", "some", "would_you_like");
addFill(5, "填空：I'd like a cake, ______.（请）", "please", "would_you_like");

// --- dictation 默写题 (8题，核心难记单词) ---
addDict(5, "香肠", "sausage", "food_birthday");
addDict(5, "柠檬水", "lemonade", "food_birthday");
addDict(5, "西瓜", "watermelon", "food_birthday");
addDict(5, "生日", "birthday", "food_birthday");
addDict(5, "想要（礼貌形式）", "would like", "would_you_like");
addDict(5, "汉堡", "burger", "food_birthday");
addDict(5, "沙拉", "salad", "food_birthday");
addDict(5, "橙子", "orange", "food_birthday");

// --- reorder 连词成句 (8题) ---
addReorder(5, ["would", "you", "like", "a burger", "?"], "Would you like a burger?", "would_you_like");
addReorder(5, ["like", "I'd", "a", "big", "cake", "."], "I'd like a big cake.", "would_you_like");
addReorder(5, ["at", "look", "me", "."], "Look at me.", "object_pronouns");
addReorder(5, ["like", "would", "you", "some", "lemonade", "?"], "Would you like some lemonade?", "would_you_like");
addReorder(5, ["is", "this", "for", "her", "."], "This is for her.", "object_pronouns");
addReorder(5, ["like", "I'd", "a", "sausage", "please", "."], "I'd like a sausage please.", "would_you_like");
addReorder(5, ["can", "you", "see", "us", "?"], "Can you see us?", "object_pronouns");
addReorder(5, ["thank", "no", "you", "."], "No thank you.", "would_you_like");

// --- match 连线匹配 (1题，宾格配对) ---
addMatch(5, "把主格和宾格连起来", ["I", "he", "she", "we", "they"], ["me", "him", "her", "us", "them"], [["I","me"],["he","him"],["she","her"],["we","us"],["they","them"]], "object_pronouns");

// --- sort 分类题 (1题，语法分类) ---
addSort(5, "用 a 还是 an？", ["___ banana", "___ apple", "___ orange", "___ cake", "___ egg", "___ burger"], ["a", "an"], [["___ banana","a"],["___ apple","an"],["___ orange","an"],["___ cake","a"],["___ egg","an"],["___ burger","a"]], "articles_a_an");

// --- reading 阅读理解 (2题) ---
addReading(5, "Today is Tom's birthday. His mum makes a big cake for him. Tom would like some lemonade too. His friends come. 'Would you like some cake?' Tom asks. 'Yes, please!' say his friends. 'Would you like some lemonade?' 'No, thank you.' They sing a birthday song for Tom. He is very happy.", "Whose birthday is it?", ["Tom's.", "His mum's.", "His friend's.", "His dad's."], "Tom's.", "food_birthday");
addReading(5, "Today is Tom's birthday. His mum makes a big cake for him. Tom would like some lemonade too. His friends come. 'Would you like some cake?' Tom asks. 'Yes, please!' say his friends. 'Would you like some lemonade?' 'No, thank you.' They sing a birthday song for Tom. He is very happy.", "What do Tom's friends say when he offers cake?", ["No, thank you.", "Yes, please!", "Maybe later.", "We are full."], "Yes, please!", "would_you_like");


// ##################################################################
//  Unit 6: On Holiday — 假期 / want to / want + noun / which ones
// ##################################################################

// --- choice 选择题 (10题) ---
addChoice(6, "Where do you want to go ______ holiday?", ["on", "in", "at", "for"], "on", "holiday_vocab");
addChoice(6, "I want to go to the ______. I love the sea!", ["beach", "mountain", "town", "farm"], "beach", "holiday_vocab");
addChoice(6, "She ______ to go to the mountains.", ["want", "wants", "wanting", "to want"], "wants", "want_to");
addChoice(6, "I ______ want to go to a big city.", ["don't", "doesn't", "am not", "isn't"], "don't", "want_to");
addChoice(6, "Do you want to go to the beach? Yes, ______.", ["I do.", "I am.", "I want.", "I go."], "I do.", "want_to");
addChoice(6, "Which shoes do you want? The blue ______.", ["ones", "one", "shoe", "on"], "ones", "which_ones");
addChoice(6, "Which dress? The red ______.", ["one", "ones", "dress", "it"], "one", "which_ones");
addChoice(6, "I can see the ______ in the sky. It's very hot today.", ["sun", "sea", "sand", "shell"], "sun", "holiday_vocab");
addChoice(6, "There is a beautiful ______ on the beach.", ["shell", "mountain", "street", "flat"], "shell", "holiday_vocab");
addChoice(6, "He wants ______ a lorry.", ["to drive", "drive", "drives", "driving"], "to drive", "want_to");

// --- truefalse 判断题 (5题) ---
addTF(6, "want to 后面跟动词原形，如 I want to go.", "T", "want_to");
addTF(6, "I'm on holiday. 意思是「我在度假」。", "T", "holiday_vocab");
addTF(6, "ones 可以代替前面提到的复数名词。", "T", "which_ones");
addTF(6, "don't want to 后面跟动词 -ing 形式。", "F", "want_to");
addTF(6, "She wants a lorry. 中 wants 是第三人称单数。", "T", "want_to");

// --- fillin 填空题 (8题) ---
addFill(6, "用所给词填空：I want ______ (go) to the beach.", "to go", "want_to");
addFill(6, "用所给词填空：She ______ (want) a big cake.", "wants", "want_to");
addFill(6, "用所给词填空：He ______ (not want) to swim.", "doesn't want", "want_to");
addFill(6, "用所给词填空：Do you ______ (want) to take photos?", "want", "want_to");
addFill(6, "写出「山脉」的英文：", "mountain", "holiday_vocab");
addFill(6, "写出「大海」的英文：", "sea", "holiday_vocab");
addFill(6, "用所给词填空：Which dress? The red ______ (one).", "one", "which_ones");
addFill(6, "用所给词填空：Which shoes? The blue ______ (ones).", "ones", "which_ones");

// --- dictation 默写题 (8题，核心难记单词) ---
addDict(6, "假期", "holiday", "holiday_vocab");
addDict(6, "山脉", "mountain", "holiday_vocab");
addDict(6, "贝壳", "shell", "holiday_vocab");
addDict(6, "海滩", "beach", "holiday_vocab");
addDict(6, "想要", "want", "want_to");
addDict(6, "太阳", "sun", "holiday_vocab");
addDict(6, "大海", "sea", "holiday_vocab");
addDict(6, "沙子", "sand", "holiday_vocab");

// --- reorder 连词成句 (8题) ---
addReorder(6, ["want", "I", "to", "go", "to", "the", "beach", "."], "I want to go to the beach.", "want_to");
addReorder(6, ["do", "you", "want", "to", "go", "to", "the", "mountains", "?"], "Do you want to go to the mountains?", "want_to");
addReorder(6, ["on", "I'm", "holiday", "."], "I'm on holiday.", "holiday_vocab");
addReorder(6, ["don't", "I", "want", "to", "go", "to", "a", "big", "city", "."], "I don't want to go to a big city.", "want_to");
addReorder(6, ["which", "ones", "do", "you", "want", "?"], "Which ones do you want?", "which_ones");
addReorder(6, ["wants", "she", "a", "lorry", "."], "She wants a lorry.", "want_to");
addReorder(6, ["where", "do", "you", "want", "to", "go", "?"], "Where do you want to go?", "want_to");
addReorder(6, ["he", "wants", "to", "take", "photos", "."], "He wants to take photos.", "want_to");

// --- match 连线匹配 (1题，句型配对) ---
addMatch(6, "问句和答句配对", ["Do you want to go to the beach?", "Does she want to swim?", "Which shoes?", "What do you want?"], ["Yes, I do.", "No, she doesn't.", "The blue ones.", "I want a lorry."], [["Do you want to go to the beach?","Yes, I do."],["Does she want to swim?","No, she doesn't."],["Which shoes?","The blue ones."],["What do you want?","I want a lorry."]], "want_to");

// --- sort 分类题 (1题，语法分类) ---
addSort(6, "want to + 动词 vs want + 名词", ["I want to swim.", "She wants a cake.", "He wants to go.", "I want an apple.", "They want to play.", "We want pizza."], ["want to + 动词", "want + 名词"], [["I want to swim.","want to + 动词"],["She wants a cake.","want + 名词"],["He wants to go.","want to + 动词"],["I want an apple.","want + 名词"],["They want to play.","want to + 动词"],["We want pizza.","want + 名词"]], "want_to");

// --- reading 阅读理解 (2题) ---
addReading(6, "Summer is here! Ben and his family are on holiday. They are at the beach. Ben wants to swim in the sea. His sister wants to take photos of the shells. His dad wants to go fishing. His mum wants to sit on the sand and look at the sun. 'Which shells do you want?' asks Ben. 'The big ones,' says his sister. They are very happy.", "Where are Ben and his family?", ["At the mountains.", "At the beach.", "In a town.", "In a shop."], "At the beach.", "holiday_vocab");
addReading(6, "Summer is here! Ben and his family are on holiday. They are at the beach. Ben wants to swim in the sea. His sister wants to take photos of the shells. His dad wants to go fishing. His mum wants to sit on the sand and look at the sun. 'Which shells do you want?' asks Ben. 'The big ones,' says his sister. They are very happy.", "What does Ben's sister want?", ["To swim.", "To take photos.", "To go fishing.", "To sit on the sand."], "To take photos.", "want_to");


// ======== 辅助函数 ========
EA.getQuestionsForUnit = function(unitId) {
    return EA.Questions.filter(function(q) { return q.unitId === unitId; });
};
EA.getQuestionById = function(id) {
    return EA.Questions.find(function(q) { return q.id === id; });
};
