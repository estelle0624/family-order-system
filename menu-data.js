// 菜品数据库
const menuData = {
    // 川菜 (40道)
    sichuan: [
        { id: 1, name: '麻婆豆腐', description: '经典川菜，麻辣鲜香，豆腐嫩滑', tags: ['麻辣', '经典'], price: 28 },
        { id: 2, name: '宫保鸡丁', description: '酸甜微辣，鸡肉嫩滑，花生酥脆', tags: ['酸甜', '经典'], price: 38 },
        { id: 3, name: '回锅肉', description: '四川家常菜之王，肥瘦相间，香辣下饭', tags: ['香辣', '下饭'], price: 45 },
        { id: 4, name: '水煮鱼', description: '鲜嫩鱼肉，麻辣过瘾，汤汁浓郁', tags: ['麻辣', '鲜香'], price: 68 },
        { id: 5, name: '鱼香肉丝', description: '酸甜微辣，色泽红亮，口感丰富', tags: ['酸甜', '经典'], price: 35 },
        { id: 6, name: '夫妻肺片', description: '麻辣爽口，牛肉牛杂层次丰富', tags: ['麻辣', '凉菜'], price: 48 },
        { id: 7, name: '毛血旺', description: '重庆特色，麻辣鲜香，食材丰富', tags: ['麻辣', '重口味'], price: 58 },
        { id: 8, name: '辣子鸡', description: '香辣干爽，鸡肉外酥里嫩', tags: ['香辣', '干爽'], price: 42 },
        { id: 9, name: '口水鸡', description: '麻辣嫩滑，汁香浓郁', tags: ['麻辣', '凉菜'], price: 38 },
        { id: 10, name: '担担面', description: '经典川式面条，麻辣鲜香', tags: ['面食', '经典'], price: 22 },
        { id: 11, name: '火锅', description: '四川火锅底料，麻辣鲜香', tags: ['火锅', '麻辣'], price: 88 },
        { id: 12, name: '酸菜鱼', description: '酸辣开胃，鱼肉鲜嫩', tags: ['酸辣', '鲜美'], price: 58 },
        { id: 13, name: '蒜泥白肉', description: '蒜香浓郁，肉片嫩滑', tags: ['蒜香', '凉菜'], price: 38 },
        { id: 14, name: '麻婆豆腐', description: '经典川菜，麻辣鲜香', tags: ['麻辣', '经典'], price: 28 },
        { id: 15, name: '糖醋排骨', description: '酸甜可口，排骨酥香', tags: ['酸甜', '经典'], price: 48 },
        { id: 16, name: '蚂蚁上树', description: '粉丝爽滑，肉末香辣', tags: ['香辣', '下饭'], price: 32 },
        { id: 17, name: '干煸四季豆', description: '干香爽脆，麻辣开胃', tags: ['麻辣', '素食'], price: 25 },
        { id: 18, name: '钵钵鸡', description: '四川特色凉菜，麻辣鲜香', tags: ['麻辣', '凉菜'], price: 45 },
        { id: 19, name: '水煮肉片', description: '麻辣鲜嫩，汤汁浓郁', tags: ['麻辣', '重口味'], price: 52 },
        { id: 20, name: '鱼香茄子', description: '酸甜微辣，茄子软糯', tags: ['酸甜', '素食'], price: 28 },
        { id: 21, name: '东坡肘子', description: '软烂入味，肥而不腻', tags: ['红烧', '硬菜'], price: 68 },
        { id: 22, name: '怪味鸡', description: '麻辣酸甜咸鲜，口感层次丰富', tags: ['复合味', '特色'], price: 42 },
        { id: 23, name: '赖汤圆', description: '四川传统小吃，软糯香甜', tags: ['甜食', '小吃'], price: 18 },
        { id: 24, name: '钟水饺', description: '红油抄手，皮薄馅大', tags: ['小吃', '麻辣'], price: 16 },
        { id: 25, name: '麻婆豆腐', description: '经典川菜，麻辣鲜香', tags: ['麻辣', '经典'], price: 28 },
        { id: 26, name: '粉蒸肉', description: '粉蒸入味，肉质软糯', tags: ['蒸菜', '经典'], price: 48 },
        { id: 27, name: '干锅花菜', description: '香辣干爽，花菜爽脆', tags: ['香辣', '干锅'], price: 32 },
        { id: 28, name: '水煮牛肉', description: '麻辣鲜嫩，牛肉片薄嫩', tags: ['麻辣', '重口味'], price: 55 },
        { id: 29, name: '麻婆豆腐', description: '经典川菜，麻辣鲜香', tags: ['麻辣', '经典'], price: 28 },
        { id: 30, name: '红油耳片', description: '麻辣爽脆，口感丰富', tags: ['麻辣', '凉菜'], price: 35 },
        { id: 31, name: '夫妻肺片', description: '麻辣爽口，层次丰富', tags: ['麻辣', '凉菜'], price: 48 },
        { id: 32, name: '麻婆豆腐', description: '经典川菜，麻辣鲜香', tags: ['麻辣', '经典'], price: 28 },
        { id: 33, name: '干煸豆角', description: '香辣干爽，豆角酥脆', tags: ['香辣', '素食'], price: 26 },
        { id: 34, name: '水煮鱼', description: '鲜嫩鱼肉，麻辣过瘾', tags: ['麻辣', '鲜香'], price: 68 },
        { id: 35, name: '宫保腰花', description: '鲜嫩爽脆，麻辣鲜香', tags: ['麻辣', '经典'], price: 45 },
        { id: 36, name: '麻辣烫', description: '麻辣鲜香，食材丰富', tags: ['麻辣', '小吃'], price: 38 },
        { id: 37, name: '锅巴肉片', description: '酸甜开胃，锅巴酥脆', tags: ['酸甜', '特色'], price: 42 },
        { id: 38, name: '水煮虾', description: '麻辣鲜嫩，虾肉Q弹', tags: ['麻辣', '海鲜'], price: 58 },
        { id: 39, name: '干煸鳝丝', description: '香辣干爽，鳝鱼鲜美', tags: ['香辣', '河鲜'], price: 68 },
        { id: 40, name: '怪味凉粉', description: '麻辣酸甜咸鲜，口感独特', tags: ['复合味', '凉菜'], price: 18 }
    ],

    // 江西菜 (30道)
    jiangxi: [
        { id: 41, name: '赣南小炒鱼', description: '鲜香微辣，鱼肉嫩滑', tags: ['鲜香', '河鲜'], price: 52 },
        { id: 42, name: '粉蒸肉', description: '江西特色，粉蒸入味，肉质软糯', tags: ['蒸菜', '经典'], price: 48 },
        { id: 43, name: '三杯鸡', description: '江西名菜，酒香浓郁，鸡肉鲜嫩', tags: ['酒香', '经典'], price: 58 },
        { id: 44, name: '藜蒿炒腊肉', description: '清香爽脆，腊肉香浓', tags: ['清香', '特色'], price: 45 },
        { id: 45, name: '南昌炒粉', description: '江西特色炒粉，爽滑入味', tags: ['面食', '特色'], price: 28 },
        { id: 46, name: '瓦罐汤', description: '南昌特色，汤鲜味美', tags: ['汤品', '经典'], price: 25 },
        { id: 47, name: '鄱阳湖胖鱼头', description: '鲜嫩可口，汤汁浓郁', tags: ['鲜美', '河鲜'], price: 68 },
        { id: 48, name: '莲花血鸭', description: '江西名菜，鸭血鲜嫩，风味独特', tags: ['特色', '鸭肉'], price: 52 },
        { id: 49, name: '兴国鱼丝', description: '江西特色小吃，爽滑可口', tags: ['小吃', '特色'], price: 22 },
        { id: 50, name: '丰城子龙', description: '江西名菜，肉质鲜嫩', tags: ['特色', '肉类'], price: 58 },
        { id: 51, name: '余干辣椒炒肉', description: '香辣开胃，肉嫩椒香', tags: ['香辣', '下饭'], price: 38 },
        { id: 52, name: '炒粉干', description: '江西特色炒粉，爽滑入味', tags: ['面食', '特色'], price: 26 },
        { id: 53, name: '南昌拌粉', description: '清爽开胃，调料丰富', tags: ['面食', '凉菜'], price: 18 },
        { id: 54, name: '腊肉炒藜蒿', description: '清香爽脆，腊肉香浓', tags: ['清香', '特色'], price: 42 },
        { id: 55, name: '萍乡小炒肉', description: '香辣爽脆，肉质鲜嫩', tags: ['香辣', '下饭'], price: 35 },
        { id: 56, name: '上饶鸡腿', description: '江西特色，香辣入味', tags: ['香辣', '特色'], price: 22 },
        { id: 57, name: '炒螺蛳', description: '香辣鲜美，江西夜宵', tags: ['香辣', '河鲜'], price: 35 },
        { id: 58, name: '赣南酿豆腐', description: '客家风味，豆腐嫩滑，馅料丰富', tags: ['客家', '特色'], price: 32 },
        { id: 59, name: '宁都三杯鸡', description: '酒香浓郁，鸡肉鲜嫩', tags: ['酒香', '经典'], price: 55 },
        { id: 60, name: '炒米果', description: '江西特色小吃，香脆可口', tags: ['小吃', '特色'], price: 15 },
        { id: 61, name: '炒年糕', description: '软糯香甜，江西风味', tags: ['甜食', '特色'], price: 20 },
        { id: 62, name: '炒米粉', description: '江西特色炒粉，爽滑入味', tags: ['面食', '特色'], price: 24 },
        { id: 63, name: '炒河粉', description: '爽滑Q弹，江西风味', tags: ['面食', '特色'], price: 22 },
        { id: 64, name: '炒鸡蛋', description: '家常小炒，简单美味', tags: ['家常', '素食'], price: 18 },
        { id: 65, name: '炒豆芽', description: '清爽开胃，简单健康', tags: ['素食', '清淡'], price: 15 },
        { id: 66, name: '炒青菜', description: '清爽健康，江西做法', tags: ['素食', '清淡'], price: 16 },
        { id: 67, name: '炒豆角', description: '香嫩爽脆，江西风味', tags: ['家常', '素食'], price: 18 },
        { id: 68, name: '炒土豆丝', description: '爽脆可口，家常必备', tags: ['家常', '素食'], price: 16 },
        { id: 69, name: '炒茄子', description: '软糯入味，江西风味', tags: ['家常', '素食'], price: 20 },
        { id: 70, name: '炒萝卜', description: '清甜爽脆，健康美味', tags: ['家常', '素食'], price: 16 }
    ],

    // 贵州菜 (30道)
    guizhou: [
        { id: 71, name: '酸汤鱼', description: '贵州特色，酸辣开胃，鱼肉鲜嫩', tags: ['酸辣', '特色'], price: 68 },
        { id: 72, name: '辣子鸡', description: '贵州风味，香辣干爽，鸡肉酥脆', tags: ['香辣', '特色'], price: 48 },
        { id: 73, name: '肠旺面', description: '贵阳特色，面条爽滑，汤汁浓郁', tags: ['面食', '特色'], price: 28 },
        { id: 74, name: '花溪牛肉粉', description: '贵州名粉，牛肉鲜嫩，粉条爽滑', tags: ['面食', '特色'], price: 32 },
        { id: 75, name: '丝娃娃', description: '贵州特色小吃，清爽开胃', tags: ['小吃', '特色'], price: 25 },
        { id: 76, name: '凯里酸汤鱼', description: '酸辣鲜香，鱼肉嫩滑', tags: ['酸辣', '特色'], price: 72 },
        { id: 77, name: '青岩卤猪脚', description: '贵阳特色，卤香浓郁', tags: ['卤味', '特色'], price: 45 },
        { id: 78, name: '恋爱豆腐果', description: '贵阳特色小吃，外酥里嫩', tags: ['小吃', '特色'], price: 18 },
        { id: 79, name: '羊肉粉', description: '遵义特色，羊肉鲜嫩，粉条爽滑', tags: ['面食', '特色'], price: 35 },
        { id: 80, name: '红油米豆腐', description: '贵州特色，红油香辣，豆腐爽滑', tags: ['麻辣', '小吃'], price: 22 },
        { id: 81, name: '折耳根炒腊肉', description: '贵州特色，香味独特', tags: ['特色', '野菜'], price: 42 },
        { id: 82, name: '盐酸菜蒸肉', description: '贵州风味，酸香开胃', tags: ['酸香', '蒸菜'], price: 45 },
        { id: 83, name: '豆花火锅', description: '贵州特色，豆花嫩滑', tags: ['火锅', '清淡'], price: 55 },
        { id: 84, name: '糟辣鱼', description: '贵州特色，糟香浓郁', tags: ['糟香', '河鲜'], price: 58 },
        { id: 85, name: '宫保魔芋豆腐', description: '贵州风味，魔芋爽滑', tags: ['素食', '特色'], price: 28 },
        { id: 86, name: '泡椒鸡杂', description: '酸辣开胃，鸡杂爽脆', tags: ['酸辣', '特色'], price: 42 },
        { id: 87, name: '米豆腐', description: '贵州特色，爽滑可口', tags: ['小吃', '特色'], price: 18 },
        { id: 88, name: '烤鱼', description: '贵州风味烤鱼，香辣入味', tags: ['香辣', '特色'], price: 68 },
        { id: 89, name: '辣子鸡火锅', description: '香辣浓郁，鸡肉酥香', tags: ['火锅', '香辣'], price: 78 },
        { id: 90, name: '泡椒凤爪', description: '酸辣爽口，凤爪Q弹', tags: ['酸辣', '凉菜'], price: 28 },
        { id: 91, name: '折耳根蘸水', description: '贵州特色蘸料，香味独特', tags: ['蘸料', '特色'], price: 15 },
        { id: 92, name: '盐酸菜', description: '贵州特色酸菜，酸香开胃', tags: ['酸菜', '特色'], price: 18 },
        { id: 93, name: '糟辣椒炒肉', description: '糟香浓郁，肉质鲜嫩', tags: ['糟香', '下饭'], price: 38 },
        { id: 94, name: '糯米饭', description: '贵州特色，软糯香甜', tags: ['小吃', '甜食'], price: 12 },
        { id: 95, name: '烤洋芋', description: '贵州特色小吃，外焦里嫩', tags: ['小吃', '特色'], price: 10 },
        { id: 96, name: '豆腐圆子', description: '贵阳特色，外酥里嫩', tags: ['小吃', '特色'], price: 20 },
        { id: 97, name: '红油粉条', description: '红油香辣，粉条爽滑', tags: ['麻辣', '面食'], price: 22 },
        { id: 98, name: '丝娃娃', description: '清爽开胃，蘸料丰富', tags: ['小吃', '特色'], price: 28 },
        { id: 99, name: '酸汤牛肉', description: '酸辣开胃，牛肉鲜嫩', tags: ['酸辣', '特色'], price: 62 },
        { id: 100, name: '糟辣排骨', description: '糟香浓郁，排骨酥香', tags: ['糟香', '特色'], price: 52 }
    ]
};

// 获取所有菜品
function getAllDishes() {
    return [
        ...menuData.sichuan,
        ...menuData.jiangxi,
        ...menuData.guizhou
    ];
}

// 根据分类获取菜品
function getDishesByCategory(category) {
    if (category === 'all') {
        return getAllDishes();
    }
    return menuData[category] || [];
}

// 搜索菜品
function searchDishes(keyword) {
    const allDishes = getAllDishes();
    if (!keyword) return allDishes;
    return allDishes.filter(dish => 
        dish.name.includes(keyword) || 
        dish.description.includes(keyword)
    );
}
