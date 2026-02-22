// data.js：專屬小朋友的常見字資料庫
const database = {
    // --- 部首與形聲字練習 ---
    "qing": {
        menuTitle: "部首練習：青", // 這個會自動變成下拉選單的名字
        baseChar: "青", basePinyin: "ㄑㄧㄥ", baseWord: "青草",
        instruction: "點擊部首，看看會變成什麼字：",
        options: [
            { label: "氵", char: "清", pinyin: "ㄑㄧㄥ", word: "清潔" },
            { label: "日", char: "晴", pinyin: "ㄑㄧㄥˊ", word: "晴天" },
            { label: "目", char: "睛", pinyin: "ㄐㄧㄥ", word: "眼睛" },
            { label: "心", char: "情", pinyin: "ㄑㄧㄥˊ", word: "心情" },
            { label: "言", char: "請", pinyin: "ㄑㄧㄥˇ", word: "請問" }
        ]
    },
    "bao": {
        menuTitle: "部首練習：包",
        baseChar: "包", basePinyin: "ㄅㄠ", baseWord: "書包",
        instruction: "點擊部首，看看會變成什麼字：",
        options: [
            { label: "氵", char: "泡", pinyin: "ㄆㄠˋ", word: "泡泡" },
            { label: "手", char: "抱", pinyin: "ㄅㄠˋ", word: "擁抱" },
            { label: "足", char: "跑", pinyin: "ㄆㄠˇ", word: "跑步" },
            { label: "食", char: "飽", pinyin: "ㄅㄠˇ", word: "吃飽" }
        ]
    },
    "ba": {
        menuTitle: "形聲字：巴",
        baseChar: "巴", basePinyin: "ㄅㄚ", baseWord: "尾巴",
        instruction: "點擊部首，看看會變成什麼字：",
        options: [
            { label: "口", char: "吧", pinyin: "ㄅㄚ˙", word: "好吧" },
            { label: "手", char: "把", pinyin: "ㄅㄚˇ", word: "把握" },
            { label: "父", char: "爸", pinyin: "ㄅㄚˋ", word: "爸爸" },
            { label: "艸", char: "芭", pinyin: "ㄅㄚ", word: "芭樂" }
        ]
    },

    // --- 破音字練習 ---
    "chang_zhang": {
        menuTitle: "破音字：長",
        baseChar: "長", basePinyin: "兩種讀音", baseWord: "破音字",
        instruction: "點擊讀音，看看有哪些造詞：",
        options: [
            { label: "ㄔㄤˊ", char: "長", pinyin: "ㄔㄤˊ", word: "長度" },
            { label: "ㄓㄤˇ", char: "長", pinyin: "ㄓㄤˇ", word: "長大" }
        ]
    },
    "jue_jiao": {
        menuTitle: "破音字：覺",
        baseChar: "覺", basePinyin: "兩種讀音", baseWord: "破音字",
        instruction: "點擊讀音，看看有哪些造詞：",
        options: [
            { label: "ㄐㄩㄝˊ", char: "覺", pinyin: "ㄐㄩㄝˊ", word: "覺得" },
            { label: "ㄐㄧㄠˋ", char: "覺", pinyin: "ㄐㄧㄠˋ", word: "睡覺" }
        ]
    },

    // --- 相似字練習 ---
    "niu_wu": {
        menuTitle: "相似字：牛 / 午",
        baseChar: "牛午", basePinyin: "長得很像", baseWord: "相似字",
        instruction: "點擊特徵，認清這兩個字：",
        options: [
            { label: "出頭", char: "牛", pinyin: "ㄋㄧㄡˊ", word: "牛奶" },
            { label: "不出頭", char: "午", pinyin: "ㄨˇ", word: "中午" }
        ]
    },
    "da_tai": {
        menuTitle: "相似字：大 / 太",
        baseChar: "大太", basePinyin: "長得很像", baseWord: "相似字",
        instruction: "點擊特徵，認清這兩個字：",
        options: [
            { label: "沒有點", char: "大", pinyin: "ㄉㄚˋ", word: "大小" },
            { label: "有一點", char: "太", pinyin: "ㄊㄞˋ", word: "太陽" }
        ]
    }
};
