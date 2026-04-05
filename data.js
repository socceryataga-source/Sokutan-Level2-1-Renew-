const QUIZ_DATA = [
  {
    "rank": 501,
    "word": "tie",
    "meaning": "つながり、同点",
    "choices": [
      "恐れ、目覚まし時計",
      "つながり、同点",
      "表現、表情",
      "商品、物品"
    ],
    "answer": 1,
    "example": "A person's happiness is strongly tied to good health.",
    "translation": "人の幸福感は健康と強く結び付いている。"
  },
  {
    "rank": 502,
    "word": "characteristic",
    "meaning": "特徴",
    "choices": [
      "機関、施設",
      "哲学、基本理念",
      "特徴",
      "変異、変化"
    ],
    "answer": 2,
    "example": "A common characteristic of a successful entrepreneur is the courage to take risks.",
    "translation": "成功する起業家に見られる特徴の一つは思い切って危険を受け入れる姿勢だ。"
  },
  {
    "rank": 503,
    "word": "edible",
    "meaning": "食べることのできる、食用の",
    "choices": [
      "親切な、役に立つ",
      "まっすぐな、まっすぐに",
      "ひどい、恐ろしい",
      "食べることのできる、食用の"
    ],
    "answer": 3,
    "example": "In the forest you may find a number of mushrooms that are safe to eat.",
    "translation": "森には食べられるキノコが多く見られる。"
  },
  {
    "rank": 504,
    "word": "birth",
    "meaning": "誕生",
    "choices": [
      "誕生",
      "不調、混乱",
      "性",
      "王国、～界"
    ],
    "answer": 0,
    "example": "Please write your birth date.",
    "translation": "生年月日を書いてください。"
  },
  {
    "rank": 505,
    "word": "meantime",
    "meaning": "その間",
    "choices": [
      "大学、研究所",
      "その間",
      "混合物、化合物",
      "薄切り、切れ端"
    ],
    "answer": 1,
    "example": "For the time being I will work on my homework.",
    "translation": "その間、私は宿題を進めます。"
  },
  {
    "rank": 506,
    "word": "guard",
    "meaning": "守る、見張る",
    "choices": [
      "取り除く、がなくなってケイ",
      "刺激する、活気づける",
      "守る、見張る",
      "焼く、炒るマメイ"
    ],
    "answer": 2,
    "example": "When they are away, their dog watches the home.",
    "translation": "彼らが家を空けるときは、犬が家を見張っている。"
  },
  {
    "rank": 507,
    "word": "secure",
    "meaning": "安全な、安定した",
    "choices": [
      "具体的な、コンクリート",
      "安全な、安定した",
      "知的な、知識人",
      "海の、海兵隊ヘイタイ"
    ],
    "answer": 1,
    "example": "I hope to save enough money to purchase a home of my own.",
    "translation": "自分の家を買えるだけの資金を確保したい。"
  },
  {
    "rank": 508,
    "word": "offend",
    "meaning": "気分を害する、罪を犯す",
    "choices": [
      "高める、向上させる",
      "延期する",
      "気分を害する、罪を犯す",
      "つかむ、押収する"
    ],
    "answer": 2,
    "example": "What you said offended her, so you ought to apologize.",
    "translation": "あなたの言葉で彼女は傷ついたので、謝るべきだ。"
  },
  {
    "rank": 509,
    "word": "healthcare",
    "meaning": "健康管理、医療",
    "choices": [
      "議会、国会",
      "健康管理、医療",
      "力学、機械工学",
      "霊長類の動物"
    ],
    "answer": 1,
    "example": "This healthcare app is helpful for recording your state of good health.",
    "translation": "この医療系アプリは体調の記録に役立つ。"
  },
  {
    "rank": 510,
    "word": "mammal",
    "meaning": "哺乳動物、哺乳類",
    "choices": [
      "その間",
      "信仰、宗教",
      "棒、酒場",
      "哺乳動物、哺乳類"
    ],
    "answer": 3,
    "example": "All mammals give milk to their young.",
    "translation": "哺乳類はみな子どもに乳を与える。"
  },
  {
    "rank": 511,
    "word": "harvest",
    "meaning": "収穫、収穫期",
    "choices": [
      "殺人",
      "収穫、収穫期",
      "絶滅",
      "好み"
    ],
    "answer": 1,
    "example": "The word harvest appeared as a key noun in today's passage.",
    "translation": "今日の英文では、harvest が重要な名詞として使われていた。"
  },
  {
    "rank": 512,
    "word": "liver",
    "meaning": "肝臓",
    "choices": [
      "肝臓",
      "症状、兆候",
      "性",
      "議会、会議"
    ],
    "answer": 0,
    "example": "The word liver appeared as a key noun in today's passage.",
    "translation": "今日の英文では、liver が重要な名詞として使われていた。"
  },
  {
    "rank": 513,
    "word": "none",
    "meaning": "どれも〔誰も〕…ない、～ of A誰も…ない",
    "choices": [
      "誕生",
      "～に反応する",
      "どれも〔誰も〕…ない、～ of A誰も…ない",
      "薄切り、切れ端"
    ],
    "answer": 2,
    "example": "The word none appeared in today's lesson.",
    "translation": "その英文では、none が「どれも〔誰も〕…ない、～ of A誰も…ない」の意味で使われていた。"
  },
  {
    "rank": 514,
    "word": "nor",
    "meaning": "nor＋助動詞〔be動詞〕＋SSもまた…ない",
    "choices": [
      "nor＋助動詞〔be動詞〕＋SSもまた…ない",
      "…する時はいつも、いつ…しようとも",
      "…するところはどこでも、どこに〔へ〕…しようとも",
      "一方で、…だけれども"
    ],
    "answer": 0,
    "example": "The word nor appeared in today's lesson.",
    "translation": "その英文では、nor が「nor＋助動詞〔be動詞〕＋SSもまた…ない」の意味で使われていた。"
  },
  {
    "rank": 515,
    "word": "elsewhere",
    "meaning": "どこか他の所で",
    "choices": [
      "注意深く",
      "どこか他の所で",
      "部分的に、一部分",
      "おおよそ、約"
    ],
    "answer": 1,
    "example": "He answered elsewhere when the interviewer asked the question.",
    "translation": "その英文では、elsewhere が「どこか他の所で」という意味の副詞として使われていた。"
  },
  {
    "rank": 516,
    "word": "victim",
    "meaning": "犠牲者、被害者",
    "choices": [
      "絶滅",
      "犠牲者、被害者",
      "株式、蓄え",
      "戦略、方策"
    ],
    "answer": 1,
    "example": "The word victim appeared as a key noun in today's passage.",
    "translation": "今日の英文では、victim が重要な名詞として使われていた。"
  },
  {
    "rank": 517,
    "word": "toll",
    "meaning": "犠牲者、死傷者数",
    "choices": [
      "奴隷、～にとりつかれた人to",
      "一生",
      "犠牲者、死傷者数",
      "王国、～界"
    ],
    "answer": 2,
    "example": "The word toll appeared as a key noun in today's passage.",
    "translation": "今日の英文では、toll が重要な名詞として使われていた。"
  },
  {
    "rank": 518,
    "word": "sacrifice",
    "meaning": "犠牲にする、犠牲",
    "choices": [
      "消化する、理解する",
      "禁止する",
      "に出くわす、に直面する",
      "犠牲にする、犠牲"
    ],
    "answer": 3,
    "example": "The sentence used sacrifice as an important verb.",
    "translation": "その英文では、sacrifice が「犠牲にする、犠牲」という意味の動詞として使われていた。"
  },
  {
    "rank": 519,
    "word": "shortage",
    "meaning": "不足",
    "choices": [
      "法廷、裁判所〔官〕",
      "リーダーシップ、リーダーの地位",
      "不足",
      "仮説、前提"
    ],
    "answer": 2,
    "example": "The word shortage appeared as a key noun in today's passage.",
    "translation": "今日の英文では、shortage が重要な名詞として使われていた。"
  },
  {
    "rank": 520,
    "word": "scarce",
    "meaning": "不足して、乏しい",
    "choices": [
      "信頼できない",
      "軍隊の、the軍隊",
      "不足して、乏しい",
      "有機の、器官の"
    ],
    "answer": 2,
    "example": "In the passage, something was described as scarce.",
    "translation": "その英文では、scarce が「不足して、乏しい」という意味の形容詞として使われていた。"
  },
  {
    "rank": 521,
    "word": "curious",
    "meaning": "好奇心の強い、奇妙な",
    "choices": [
      "空腹の、渇望〔熱望〕して",
      "好奇心の強い、奇妙な",
      "複雑な",
      "普通の、ありふれた"
    ],
    "answer": 1,
    "example": "Children are naturally curious about the world around them.",
    "translation": "子どもは身の回りの世界に自然と好奇心をもつ。"
  },
  {
    "rank": 522,
    "word": "ape",
    "meaning": "類人猿",
    "choices": [
      "規則、規制",
      "類人猿",
      "量、多量",
      "胃、腹"
    ],
    "answer": 1,
    "example": "The word ape appeared as a key noun in today's passage.",
    "translation": "今日の英文では、ape が重要な名詞として使われていた。"
  },
  {
    "rank": 523,
    "word": "primate",
    "meaning": "霊長類の動物",
    "choices": [
      "霊長類の動物",
      "目撃者、証人",
      "納屋、物置",
      "予言〔予測〕"
    ],
    "answer": 0,
    "example": "The word primate appeared as a key noun in today's passage.",
    "translation": "今日の英文では、primate が重要な名詞として使われていた。"
  },
  {
    "rank": 524,
    "word": "plenty",
    "meaning": "たくさん、十分",
    "choices": [
      "化石",
      "自信、信頼",
      "家畜",
      "たくさん、十分"
    ],
    "answer": 3,
    "example": "The word plenty appeared as a key noun in today's passage.",
    "translation": "今日の英文では、plenty が重要な名詞として使われていた。"
  },
  {
    "rank": 525,
    "word": "convenient",
    "meaning": "都合のよい、便利な",
    "choices": [
      "無作為の、手当たり次第の",
      "感謝している",
      "寛大な、気前のよい",
      "都合のよい、便利な"
    ],
    "answer": 3,
    "example": "The teacher described the situation as convenient.",
    "translation": "その英文では、convenient が「都合のよい、便利な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 526,
    "word": "helpful",
    "meaning": "親切な、役に立つ",
    "choices": [
      "親切な、役に立つ",
      "正確な、まさにその",
      "急勾配の、急激な",
      "複雑な"
    ],
    "answer": 0,
    "example": "He gave me some truly helpful advice about university.",
    "translation": "その英文では、helpful が「親切な、役に立つ」という意味の形容詞として使われていた。"
  },
  {
    "rank": 527,
    "word": "discrimination",
    "meaning": "に対する差別against、区別",
    "choices": [
      "に対する差別against、区別",
      "部族、種族",
      "物、材料",
      "外国人、よそ者"
    ],
    "answer": 0,
    "example": "The word discrimination appeared as a key noun in today's passage.",
    "translation": "今日の英文では、discrimination が重要な名詞として使われていた。"
  },
  {
    "rank": 528,
    "word": "previous",
    "meaning": "前の",
    "choices": [
      "痛い、ひりひりする",
      "前の",
      "感情的な",
      "心配してabout、切望してfor、 to do"
    ],
    "answer": 1,
    "example": "In the passage, something was described as previous.",
    "translation": "その英文では、previous が「前の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 529,
    "word": "afford",
    "meaning": "canを買う〔持つ〕余裕がある、与える",
    "choices": [
      "取り除く、がなくなってケイ",
      "canを買う〔持つ〕余裕がある、与える",
      "もたらす、提起する",
      "移植する、移動させる"
    ],
    "answer": 1,
    "example": "I have no money so I may't afford a new car.",
    "translation": "その英文では、afford が「canを買う〔持つ〕余裕がある、与える」という意味の動詞として使われていた。"
  },
  {
    "rank": 530,
    "word": "wealthy",
    "meaning": "裕福な、豊富な",
    "choices": [
      "裕福な、豊富な",
      "感情的な",
      "感謝している",
      "普通でない"
    ],
    "answer": 0,
    "example": "In the passage, something was described as wealthy.",
    "translation": "その英文では、wealthy が「裕福な、豊富な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 531,
    "word": "servant",
    "meaning": "召使い",
    "choices": [
      "召使い",
      "自信、信頼",
      "舌、言語",
      "場所、位置"
    ],
    "answer": 0,
    "example": "In the story, the servant played an important role.",
    "translation": "今日の英文では、servant が重要な名詞として使われていた。"
  },
  {
    "rank": 532,
    "word": "slave",
    "meaning": "奴隷、～にとりつかれた人",
    "choices": [
      "仕組み、装置",
      "性",
      "奴隷、～にとりつかれた人",
      "保護"
    ],
    "answer": 2,
    "example": "The word slave appeared as a key noun in today's passage.",
    "translation": "今日の英文では、slave が重要な名詞として使われていた。"
  },
  {
    "rank": 533,
    "word": "definition",
    "meaning": "定義",
    "choices": [
      "定義",
      "運命",
      "利用できること、入手可能性",
      "論文、命題"
    ],
    "answer": 0,
    "example": "I may't understand the definition of the word that is in the dictionary.",
    "translation": "今日の英文では、definition が重要な名詞として使われていた。"
  },
  {
    "rank": 534,
    "word": "define",
    "meaning": "定義する、明瞭に示す",
    "choices": [
      "備え付ける、身に付けさせるツ",
      "定義する、明瞭に示す",
      "遅らせる、遅延",
      "把握する、つかむ"
    ],
    "answer": 1,
    "example": "The sentence used define as an important verb.",
    "translation": "その英文では、define が「定義する、明瞭に示す」という意味の動詞として使われていた。"
  },
  {
    "rank": 535,
    "word": "divide",
    "meaning": "分割する、分配する",
    "choices": [
      "ささげる、＞dedicated",
      "分割する、分配する",
      "展示する、示す",
      "消化する、理解する"
    ],
    "answer": 1,
    "example": "The sentence used divide as an important verb.",
    "translation": "その英文では、divide が「分割する、分配する」という意味の動詞として使われていた。"
  },
  {
    "rank": 536,
    "word": "split",
    "meaning": "分けるin、分裂する",
    "choices": [
      "注射〔注入〕する、に～を注射するwithヒトチュウシャ",
      "検知する、見抜くケンチ",
      "分けるin、分裂する",
      "分配する、be －d分布している"
    ],
    "answer": 2,
    "example": "The sentence used split as an important verb.",
    "translation": "その英文では、split が「分けるin、分裂する」という意味の動詞として使われていた。"
  },
  {
    "rank": 537,
    "word": "poison",
    "meaning": "毒",
    "choices": [
      "免許、認可する",
      "毒",
      "大臣、牧師",
      "戦略、方策"
    ],
    "answer": 1,
    "example": "The chemical may be poison to the human body under certain conditions.",
    "translation": "今日の英文では、poison が重要な名詞として使われていた。"
  },
  {
    "rank": 538,
    "word": "carefully",
    "meaning": "注意深く",
    "choices": [
      "注意深く",
      "なんとかして、どういうわけか",
      "完全に、まったく",
      "そうでなければ、他の点では"
    ],
    "answer": 0,
    "example": "He answered carefully when the interviewer asked the question.",
    "translation": "その英文では、carefully が「注意深く」という意味の副詞として使われていた。"
  },
  {
    "rank": 539,
    "word": "alcohol",
    "meaning": "酒",
    "choices": [
      "酒",
      "風味、に風味をつける",
      "一生",
      "独占、独占企業"
    ],
    "answer": 0,
    "example": "The word alcohol appeared as a key noun in today's passage.",
    "translation": "今日の英文では、alcohol が重要な名詞として使われていた。"
  },
  {
    "rank": 540,
    "word": "addict",
    "meaning": "中毒者、be -ed中毒である",
    "choices": [
      "ことわざ",
      "目的、目指す",
      "冒険",
      "中毒者、be -ed中毒である"
    ],
    "answer": 3,
    "example": "The word addict appeared as a key noun in today's passage.",
    "translation": "今日の英文では、addict が重要な名詞として使われていた。"
  },
  {
    "rank": 541,
    "word": "independent",
    "meaning": "独立した、関係がない",
    "choices": [
      "前の",
      "独立した、関係がない",
      "全体的な、全体的に",
      "感情的な"
    ],
    "answer": 1,
    "example": "The teacher described the situation as independent.",
    "translation": "その英文では、independent が「独立した、関係がない」という意味の形容詞として使われていた。"
  },
  {
    "rank": 542,
    "word": "efficient",
    "meaning": "効率的な、有能な",
    "choices": [
      "効率的な、有能な",
      "浅い、浅はかな",
      "ストレスの多い",
      "利益になる"
    ],
    "answer": 0,
    "example": "In the passage, something was described as efficient.",
    "translation": "その英文では、efficient が「効率的な、有能な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 543,
    "word": "mask",
    "meaning": "隠す、仮面",
    "choices": [
      "予約する、蓄え",
      "扱う、論じる",
      "隠す、仮面",
      "ピンで留める、組み伏せる"
    ],
    "answer": 2,
    "example": "The sentence used mask as an important verb.",
    "translation": "その英文では、mask が「隠す、仮面」という意味の動詞として使われていた。"
  },
  {
    "rank": 544,
    "word": "false",
    "meaning": "間違っている、偽の",
    "choices": [
      "優しい、穏やかな、ゆるやかな",
      "間違っている、偽の",
      "普通の、ありふれた",
      "無作為の、手当たり次第の"
    ],
    "answer": 1,
    "example": "In the passage, something was described as false.",
    "translation": "その英文では、false が「間違っている、偽の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 545,
    "word": "fault",
    "meaning": "誤り、欠陥",
    "choices": [
      "不思議、神秘",
      "誤り、欠陥",
      "棒、酒場",
      "法律、立法"
    ],
    "answer": 1,
    "example": "The word fault appeared as a key noun in today's passage.",
    "translation": "今日の英文では、fault が重要な名詞として使われていた。"
  },
  {
    "rank": 546,
    "word": "surround",
    "meaning": "囲む、伴う",
    "choices": [
      "に出くわす、に直面する",
      "囲む、伴う",
      "ピンで留める、組み伏せる",
      "課す、押しつける"
    ],
    "answer": 1,
    "example": "The home is surrounded by a lot of rose trees.",
    "translation": "その英文では、surround が「囲む、伴う」という意味の動詞として使われていた。"
  },
  {
    "rank": 547,
    "word": "slightly",
    "meaning": "わずかに",
    "choices": [
      "自由に",
      "なんとかして、どういうわけか",
      "わずかに",
      "そうでなければ、他の点では"
    ],
    "answer": 2,
    "example": "He answered slightly when the interviewer asked the question.",
    "translation": "その英文では、slightly が「わずかに」という意味の副詞として使われていた。"
  },
  {
    "rank": 548,
    "word": "dislike",
    "meaning": "嫌う、嫌悪",
    "choices": [
      "嫌う、嫌悪",
      "克服する、に勝つ overcame > overcome",
      "延期する",
      "禁止する、禁止"
    ],
    "answer": 0,
    "example": "The sentence used dislike as an important verb.",
    "translation": "その英文では、dislike が「嫌う、嫌悪」という意味の動詞として使われていた。"
  },
  {
    "rank": 549,
    "word": "variation",
    "meaning": "変異、変化",
    "choices": [
      "可能性",
      "変異、変化",
      "かたまり、多数",
      "しっぽ、後部"
    ],
    "answer": 1,
    "example": "The reading passage explained this variation clearly.",
    "translation": "今日の英文では、variation が重要な名詞として使われていた。"
  },
  {
    "rank": 550,
    "word": "differ",
    "meaning": "～の点で/～とは異なるin/from",
    "choices": [
      "専念〔集中〕するon、集中させるon",
      "おぼれ死ぬ、溺死させる",
      "沈む、崩れ落ちる",
      "～の点で/～とは異なるin/from"
    ],
    "answer": 3,
    "example": "Osaka and Tokyo differ in a number of ways.",
    "translation": "その英文では、differ が「～の点で/～とは異なるin/from」という意味の動詞として使われていた。"
  },
  {
    "rank": 551,
    "word": "partly",
    "meaning": "部分的に、一部分",
    "choices": [
      "徹底的に、完全に",
      "まったく、まったくその通りだ",
      "いくぶん",
      "部分的に、一部分"
    ],
    "answer": 3,
    "example": "Your answer is partly correct, but one point is missing.",
    "translation": "君の答えは部分的には正しいが、一点足りない。"
  },
  {
    "rank": 552,
    "word": "partially",
    "meaning": "不完全に、部分的に",
    "choices": [
      "いくぶん",
      "この頃、最近では",
      "まったく、まったくその通りだ",
      "不完全に、部分的に"
    ],
    "answer": 3,
    "example": "Your answer is partly correct, but one point is missing.",
    "translation": "君の答えは部分的には正しいが、一点足りない。"
  },
  {
    "rank": 553,
    "word": "gender",
    "meaning": "性",
    "choices": [
      "施設、機能",
      "性",
      "崇拝、礼拝",
      "化石"
    ],
    "answer": 1,
    "example": "The word gender appeared as a key noun in today's passage.",
    "translation": "今日の英文では、gender が重要な名詞として使われていた。"
  },
  {
    "rank": 554,
    "word": "sex",
    "meaning": "性",
    "choices": [
      "性",
      "境界、国境",
      "跡、小道",
      "収穫、収穫期"
    ],
    "answer": 0,
    "example": "Either sex may use these toilets.",
    "translation": "今日の英文では、sex が重要な名詞として使われていた。"
  },
  {
    "rank": 555,
    "word": "bias",
    "meaning": "偏見、先入観against",
    "choices": [
      "機関、施設",
      "構成要素、部品",
      "干ばつ",
      "偏見、先入観against"
    ],
    "answer": 3,
    "example": "The word bias appeared as a key noun in today's passage.",
    "translation": "今日の英文では、bias が重要な名詞として使われていた。"
  },
  {
    "rank": 556,
    "word": "prejudice",
    "meaning": "偏見、先入観against",
    "choices": [
      "に対する差別against、区別",
      "取引、交流",
      "偏見、先入観against",
      "恐れ、目覚まし時計"
    ],
    "answer": 2,
    "example": "We ought to judge a person without racial prejudice.",
    "translation": "今日の英文では、prejudice が重要な名詞として使われていた。"
  },
  {
    "rank": 557,
    "word": "stereotype",
    "meaning": "固定観念",
    "choices": [
      "固定観念",
      "納屋、物置",
      "招待客、宿泊客",
      "予算、経費"
    ],
    "answer": 0,
    "example": "The word stereotype appeared as a key noun in today's passage.",
    "translation": "今日の英文では、stereotype が重要な名詞として使われていた。"
  },
  {
    "rank": 558,
    "word": "deeply",
    "meaning": "非常に、深く",
    "choices": [
      "非常に、深く",
      "前方〔先〕へ〔に〕、事前に",
      "徐々に",
      "おおよそ、約"
    ],
    "answer": 0,
    "example": "He answered deeply when the interviewer asked the question.",
    "translation": "その英文では、deeply が「非常に、深く」という意味の副詞として使われていた。"
  },
  {
    "rank": 559,
    "word": "shallow",
    "meaning": "浅い、浅はかな",
    "choices": [
      "内部の、国内の",
      "最も重要な、根本的な",
      "広範囲にわたる",
      "浅い、浅はかな"
    ],
    "answer": 3,
    "example": "In the passage, something was described as shallow.",
    "translation": "その英文では、shallow が「浅い、浅はかな」という意味の形容詞として使われていた。"
  },
  {
    "rank": 560,
    "word": "root",
    "meaning": "根、根源",
    "choices": [
      "根、根源",
      "議会、国会",
      "信仰、宗教",
      "好み"
    ],
    "answer": 0,
    "example": "The word root appeared as a key noun in today's passage.",
    "translation": "今日の英文では、root が重要な名詞として使われていた。"
  },
  {
    "rank": 561,
    "word": "pin",
    "meaning": "ピンで留める、組み伏せる",
    "choices": [
      "充てる、ささげるto",
      "焼く、炒るマメイ",
      "ピンで留める、組み伏せる",
      "強調する"
    ],
    "answer": 2,
    "example": "The sentence used pin as an important verb.",
    "translation": "その英文では、pin が「ピンで留める、組み伏せる」という意味の動詞として使われていた。"
  },
  {
    "rank": 562,
    "word": "occupy",
    "meaning": "占める、占領する",
    "choices": [
      "be －d位置する、探し出す",
      "動揺させる、ひっくり返す",
      "退ける、解雇する",
      "占める、占領する"
    ],
    "answer": 3,
    "example": "The sentence used occupy as an important verb.",
    "translation": "その英文では、occupy が「占める、占領する」という意味の動詞として使われていた。"
  },
  {
    "rank": 563,
    "word": "resemble",
    "meaning": "に似ている",
    "choices": [
      "取り除く、がなくなってケイ",
      "くみ上げる、注入する",
      "に似ている",
      "隠す、仮面"
    ],
    "answer": 2,
    "example": "He resembles his father in a number of ways.",
    "translation": "その英文では、resemble が「に似ている」という意味の動詞として使われていた。"
  },
  {
    "rank": 564,
    "word": "perception",
    "meaning": "認識、知覚",
    "choices": [
      "知らない人、未経験者",
      "認識、知覚",
      "犠牲者、被害者",
      "に対する差別against、区別"
    ],
    "answer": 1,
    "example": "The Internet has changed persons's perception of the world.",
    "translation": "今日の英文では、perception が重要な名詞として使われていた。"
  },
  {
    "rank": 565,
    "word": "ballet",
    "meaning": "",
    "choices": [
      "戦略、方策",
      "",
      "窃盗",
      "家庭教師"
    ],
    "answer": 1,
    "example": "The word ballet appeared as a key noun in today's passage.",
    "translation": "今日の英文では、ballet が重要な名詞として使われていた。"
  },
  {
    "rank": 566,
    "word": "occasion",
    "meaning": "機会、行事",
    "choices": [
      "信仰、宗教",
      "経路、チャンネル",
      "物理学",
      "機会、行事"
    ],
    "answer": 3,
    "example": "On special occasions my family goes to an Italian restaurant near our home.",
    "translation": "今日の英文では、occasion が重要な名詞として使われていた。"
  },
  {
    "rank": 567,
    "word": "reserve",
    "meaning": "予約する、蓄え",
    "choices": [
      "分類する",
      "改革〔改善〕する、改革",
      "遅らせる、遅延",
      "予約する、蓄え"
    ],
    "answer": 3,
    "example": "The sentence used reserve as an important verb.",
    "translation": "その英文では、reserve が「予約する、蓄え」という意味の動詞として使われていた。"
  },
  {
    "rank": 568,
    "word": "cancel",
    "meaning": "取り消す、中止する",
    "choices": [
      "回復〔修復〕させる〔する〕、戻す",
      "取り出す、抽出する",
      "確信〔納得〕させる",
      "取り消す、中止する"
    ],
    "answer": 3,
    "example": "The sentence used cancel as an important verb.",
    "translation": "その英文では、cancel が「取り消す、中止する」という意味の動詞として使われていた。"
  },
  {
    "rank": 569,
    "word": "excite",
    "meaning": "興奮させる",
    "choices": [
      "興奮させる",
      "分配する、be －d分布している",
      "さらす、暴露する",
      "詰める、1箱"
    ],
    "answer": 0,
    "example": "The sentence used excite as an important verb.",
    "translation": "その英文では、excite が「興奮させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 570,
    "word": "somewhat",
    "meaning": "いくぶん",
    "choices": [
      "いくぶん",
      "おおよそ、約",
      "永久に、常にツネ",
      "不完全に、部分的に"
    ],
    "answer": 0,
    "example": "He answered somewhat when the interviewer asked the question.",
    "translation": "その英文では、somewhat が「いくぶん」という意味の副詞として使われていた。"
  },
  {
    "rank": 571,
    "word": "lean",
    "meaning": "寄りかかる、やせた",
    "choices": [
      "さえぎる、中断する",
      "餓死する、飢える、be －ingお腹が空いてウ",
      "寄りかかる、やせた",
      "同意"
    ],
    "answer": 2,
    "example": "The sentence used lean as an important verb.",
    "translation": "その英文では、lean が「寄りかかる、やせた」という意味の動詞として使われていた。"
  },
  {
    "rank": 572,
    "word": "thin",
    "meaning": "薄い、細い",
    "choices": [
      "薄い、細い",
      "効率的な、有能な",
      "広範囲にわたる",
      "非常に優れた"
    ],
    "answer": 0,
    "example": "In the passage, something was described as thin.",
    "translation": "その英文では、thin が「薄い、細い」という意味の形容詞として使われていた。"
  },
  {
    "rank": 573,
    "word": "puzzle",
    "meaning": "困らせる、を戸惑わせる、難問",
    "choices": [
      "守る、見張る",
      "くみ上げる、注入する",
      "困らせる、を戸惑わせる、難問",
      "より重要である、に勝る"
    ],
    "answer": 2,
    "example": "The sentence used puzzle as an important verb.",
    "translation": "その英文では、puzzle が「困らせる、を戸惑わせる、難問」という意味の動詞として使われていた。"
  },
  {
    "rank": 574,
    "word": "gap",
    "meaning": "すき間、空白",
    "choices": [
      "種類、分類する",
      "議会、会議",
      "すき間、空白",
      "～版、意見"
    ],
    "answer": 2,
    "example": "The word gap appeared as a key noun in today's passage.",
    "translation": "今日の英文では、gap が重要な名詞として使われていた。"
  },
  {
    "rank": 575,
    "word": "otherwise",
    "meaning": "そうでなければ、他の点では",
    "choices": [
      "いくぶん",
      "ひょっとすると、一体どうして",
      "ほとんど、実質的には",
      "そうでなければ、他の点では"
    ],
    "answer": 3,
    "example": "You ought to study hard, otherwise you won't pass the test.",
    "translation": "その英文では、otherwise が「そうでなければ、他の点では」という意味の副詞として使われていた。"
  },
  {
    "rank": 576,
    "word": "mayor",
    "meaning": "市長",
    "choices": [
      "契約、契約する",
      "市長",
      "森林伐採",
      "ことわざ"
    ],
    "answer": 1,
    "example": "In the story, the mayor played an important role.",
    "translation": "今日の英文では、mayor が重要な名詞として使われていた。"
  },
  {
    "rank": 577,
    "word": "pose",
    "meaning": "もたらす、提起する",
    "choices": [
      "許可する",
      "移植する、移動させる",
      "備え付ける、身に付けさせるツ",
      "もたらす、提起する"
    ],
    "answer": 3,
    "example": "The sentence used pose as an important verb.",
    "translation": "その英文では、pose が「もたらす、提起する」という意味の動詞として使われていた。"
  },
  {
    "rank": 578,
    "word": "rank",
    "meaning": "位置づける、階級",
    "choices": [
      "位置づける、階級",
      "取り消す、中止する",
      "困らせる、を戸惑わせる、難問",
      "かき混ぜる、かき立てる"
    ],
    "answer": 0,
    "example": "The sentence used rank as an important verb.",
    "translation": "その英文では、rank が「位置づける、階級」という意味の動詞として使われていた。"
  },
  {
    "rank": 579,
    "word": "reform",
    "meaning": "改革〔改善〕する、改革",
    "choices": [
      "詰める、1箱",
      "噛む、噛むこと",
      "克服する、に勝つ overcame > overcome",
      "改革〔改善〕する、改革"
    ],
    "answer": 3,
    "example": "The sentence used reform as an important verb.",
    "translation": "その英文では、reform が「改革〔改善〕する、改革」という意味の動詞として使われていた。"
  },
  {
    "rank": 580,
    "word": "thoroughly",
    "meaning": "徹底的に、完全に",
    "choices": [
      "最近、近頃",
      "徹底的に、完全に",
      "声に出して",
      "自由に"
    ],
    "answer": 1,
    "example": "I do not altogether agree with that opinion.",
    "translation": "私はその意見に全面的に賛成というわけではない。"
  },
  {
    "rank": 581,
    "word": "altogether",
    "meaning": "完全に、まったく",
    "choices": [
      "完全に、まったく",
      "前方〔先〕へ〔に〕、事前に",
      "この頃、最近では",
      "まったく"
    ],
    "answer": 0,
    "example": "I do not altogether agree with that opinion.",
    "translation": "私はその意見に全面的に賛成というわけではない。"
  },
  {
    "rank": 582,
    "word": "compensate",
    "meaning": "～の補償をする、埋め合わせる",
    "choices": [
      "追跡",
      "競争するwith、against",
      "～の補償をする、埋め合わせる",
      "区別する"
    ],
    "answer": 2,
    "example": "The sentence used compensate as an important verb.",
    "translation": "その英文では、compensate が「～の補償をする、埋め合わせる」という意味の動詞として使われていた。"
  },
  {
    "rank": 583,
    "word": "supplement",
    "meaning": "補足、栄養補助食品",
    "choices": [
      "定義",
      "交流、相互作用",
      "風味、に風味をつける",
      "補足、栄養補助食品"
    ],
    "answer": 3,
    "example": "The word supplement appeared as a key noun in today's passage.",
    "translation": "今日の英文では、supplement が重要な名詞として使われていた。"
  },
  {
    "rank": 584,
    "word": "opposite",
    "meaning": "正反対の人〔物事〕、反対の",
    "choices": [
      "処方",
      "好み",
      "正反対の人〔物事〕、反対の",
      "青年、青年期の"
    ],
    "answer": 2,
    "example": "The word opposite appeared as a key noun in today's passage.",
    "translation": "今日の英文では、opposite が重要な名詞として使われていた。"
  },
  {
    "rank": 585,
    "word": "protest",
    "meaning": "抗議、主張",
    "choices": [
      "重力、重大さ",
      "ダース〔12個〕、10あまり",
      "戸棚、クローゼット",
      "抗議、主張"
    ],
    "answer": 3,
    "example": "The word protest appeared as a key noun in today's passage.",
    "translation": "今日の英文では、protest が重要な名詞として使われていた。"
  },
  {
    "rank": 586,
    "word": "resist",
    "meaning": "抵抗する、我慢する",
    "choices": [
      "～に由来するfrom、引き出す",
      "抵抗する、我慢する",
      "咲く、繁栄する",
      "急いで行く"
    ],
    "answer": 1,
    "example": "The sentence used resist as an important verb.",
    "translation": "その英文では、resist が「抵抗する、我慢する」という意味の動詞として使われていた。"
  },
  {
    "rank": 587,
    "word": "hostile",
    "meaning": "敵意を持った、厳しい",
    "choices": [
      "まっすぐな、まっすぐに",
      "何気ない、形式ばらない、気楽な",
      "関連があるto、適切な",
      "敵意を持った、厳しい"
    ],
    "answer": 3,
    "example": "In the passage, something was described as hostile.",
    "translation": "その英文では、hostile が「敵意を持った、厳しい」という意味の形容詞として使われていた。"
  },
  {
    "rank": 588,
    "word": "pursue",
    "meaning": "追い求める、追跡する",
    "choices": [
      "保護する、保つ",
      "追い求める、追跡する",
      "いらいらさせる",
      "取り消す、中止する"
    ],
    "answer": 1,
    "example": "The sentence used pursue as an important verb.",
    "translation": "その英文では、pursue が「追い求める、追跡する」という意味の動詞として使われていた。"
  },
  {
    "rank": 589,
    "word": "trace",
    "meaning": "追跡する、見つけ出す",
    "choices": [
      "解釈する、通訳する",
      "追跡する、見つけ出す",
      "侮辱する、侮辱to",
      "受け入れる、抱く"
    ],
    "answer": 1,
    "example": "The sentence used trace as an important verb.",
    "translation": "その英文では、trace が「追跡する、見つけ出す」という意味の動詞として使われていた。"
  },
  {
    "rank": 590,
    "word": "chase",
    "meaning": "追跡",
    "choices": [
      "笑うat",
      "追跡",
      "跳ね回る、省く",
      "退職〔引退〕するfromテイネン"
    ],
    "answer": 1,
    "example": "The sentence used chase as an important verb.",
    "translation": "その英文では、chase が「追跡」という意味の動詞として使われていた。"
  },
  {
    "rank": 591,
    "word": "trail",
    "meaning": "跡、小道",
    "choices": [
      "招待客、宿泊客",
      "通例 the ～ウェブ、クモの巣ツウレイ",
      "範疇、部類",
      "跡、小道"
    ],
    "answer": 3,
    "example": "The word trail appeared as a key noun in today's passage.",
    "translation": "今日の英文では、trail が重要な名詞として使われていた。"
  },
  {
    "rank": 592,
    "word": "freely",
    "meaning": "自由に",
    "choices": [
      "要するに、基本的には",
      "同様に、その上",
      "自由に",
      "まったく"
    ],
    "answer": 2,
    "example": "He answered freely when the interviewer asked the question.",
    "translation": "その英文では、freely が「自由に」という意味の副詞として使われていた。"
  },
  {
    "rank": 593,
    "word": "overcome",
    "meaning": "克服する、に勝つ overcame > overcome",
    "choices": [
      "克服する、に勝つ overcame > overcome",
      "くみ上げる、注入する",
      "翻訳するA into B、なる",
      "保護する、保つ"
    ],
    "answer": 0,
    "example": "You may overcome fears with practice.",
    "translation": "その英文では、overcome が「克服する、に勝つ overcame > overcome」という意味の動詞として使われていた。"
  },
  {
    "rank": 594,
    "word": "overtake",
    "meaning": "追い越す、上回る overtook > overtaken",
    "choices": [
      "消化する、理解する",
      "そらす",
      "追い越す、上回る overtook > overtaken",
      "変える、変わる"
    ],
    "answer": 2,
    "example": "The sentence used overtake as an important verb.",
    "translation": "その英文では、overtake が「追い越す、上回る overtook > overtaken」という意味の動詞として使われていた。"
  },
  {
    "rank": 595,
    "word": "exclusive",
    "meaning": "排他的な、独占的な",
    "choices": [
      "適切なトクテイヒトジョウキョウ",
      "前の",
      "全体的な、全体的に",
      "排他的な、独占的な"
    ],
    "answer": 3,
    "example": "In the passage, something was described as exclusive.",
    "translation": "その英文では、exclusive が「排他的な、独占的な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 596,
    "word": "rid",
    "meaning": "取り除く、がなくなって",
    "choices": [
      "より重要である、に勝る",
      "取り除く、がなくなって",
      "のおかげである、借りている",
      "保証する、保証"
    ],
    "answer": 1,
    "example": "The sentence used rid as an important verb.",
    "translation": "その英文では、rid が「取り除く、がなくなって」という意味の動詞として使われていた。"
  },
  {
    "rank": 597,
    "word": "expertise",
    "meaning": "専門知識、専門的意見",
    "choices": [
      "代わり、選択肢",
      "障害、防壁",
      "専門知識、専門的意見",
      "作り話、小説"
    ],
    "answer": 2,
    "example": "The word expertise appeared as a key noun in today's passage.",
    "translation": "今日の英文では、expertise が重要な名詞として使われていた。"
  },
  {
    "rank": 598,
    "word": "ordinary",
    "meaning": "普通の、ありふれた",
    "choices": [
      "好奇心の強いabout、奇妙な",
      "敏感な、神経質なto",
      "普通の、ありふれた",
      "国内の、家庭の"
    ],
    "answer": 2,
    "example": "In the passage, something was described as ordinary.",
    "translation": "その英文では、ordinary が「普通の、ありふれた」という意味の形容詞として使われていた。"
  },
  {
    "rank": 599,
    "word": "adolescent",
    "meaning": "青年、青年期の",
    "choices": [
      "棒、酒場",
      "処方",
      "情報、データ",
      "青年、青年期の"
    ],
    "answer": 3,
    "example": "The word adolescent appeared as a key noun in today's passage.",
    "translation": "今日の英文では、adolescent が重要な名詞として使われていた。"
  },
  {
    "rank": 600,
    "word": "proportion",
    "meaning": "割合、比例",
    "choices": [
      "割合、比例",
      "段階",
      "省",
      "青年、青年期の"
    ],
    "answer": 0,
    "example": "The word proportion appeared as a key noun in today's passage.",
    "translation": "今日の英文では、proportion が重要な名詞として使われていた。"
  },
  {
    "rank": 601,
    "word": "vague",
    "meaning": "あいまいな",
    "choices": [
      "まっすぐな、まっすぐに",
      "あいまいな",
      "異質な、外国の",
      "適切なトクテイヒトジョウキョウ"
    ],
    "answer": 1,
    "example": "The teacher described the situation as vague.",
    "translation": "その英文では、vague が「あいまいな」という意味の形容詞として使われていた。"
  },
  {
    "rank": 602,
    "word": "religion",
    "meaning": "信仰、宗教",
    "choices": [
      "偏見、先入観against",
      "信仰、宗教",
      "土、土地",
      "放出"
    ],
    "answer": 1,
    "example": "The word religion appeared as a key noun in today's passage.",
    "translation": "今日の英文では、religion が重要な名詞として使われていた。"
  },
  {
    "rank": 603,
    "word": "immune",
    "meaning": "～に対して免疫のある、影響を受けない",
    "choices": [
      "農業の",
      "典型的な、代表する",
      "～に対して免疫のある、影響を受けない",
      "率直な"
    ],
    "answer": 2,
    "example": "In the passage, something was described as immune.",
    "translation": "その英文では、immune が「～に対して免疫のある、影響を受けない」という意味の形容詞として使われていた。"
  },
  {
    "rank": 604,
    "word": "virus",
    "meaning": "病原体",
    "choices": [
      "組織、ティッシュペーパー",
      "胃、腹",
      "病原体",
      "中毒者、be -ed中毒である"
    ],
    "answer": 2,
    "example": "The word virus appeared as a key noun in today's passage.",
    "translation": "今日の英文では、virus が重要な名詞として使われていた。"
  },
  {
    "rank": 605,
    "word": "bacteria",
    "meaning": "細菌",
    "choices": [
      "細菌",
      "戦略、方策",
      "手順、手続き",
      "霊長類の動物"
    ],
    "answer": 0,
    "example": "The word bacteria appeared as a key noun in today's passage.",
    "translation": "今日の英文では、bacteria が重要な名詞として使われていた。"
  },
  {
    "rank": 606,
    "word": "infect",
    "meaning": "に感染〔伝染〕させる",
    "choices": [
      "分割する、分配する",
      "に感染〔伝染〕させる",
      "翻訳するA into B、なる",
      "興奮させる"
    ],
    "answer": 1,
    "example": "The sentence used infect as an important verb.",
    "translation": "その英文では、infect が「に感染〔伝染〕させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 607,
    "word": "entirely",
    "meaning": "まったく",
    "choices": [
      "かろうじて",
      "まったく",
      "まったく、まったくその通りだ",
      "静かに、落ち着いて"
    ],
    "answer": 1,
    "example": "He answered entirely when the interviewer asked the question.",
    "translation": "その英文では、entirely が「まったく」という意味の副詞として使われていた。"
  },
  {
    "rank": 608,
    "word": "popularity",
    "meaning": "人気、流行",
    "choices": [
      "量、多量",
      "人気、流行",
      "専門知識、専門的意見",
      "議会、会議"
    ],
    "answer": 1,
    "example": "The word popularity appeared as a key noun in today's passage.",
    "translation": "今日の英文では、popularity が重要な名詞として使われていた。"
  },
  {
    "rank": 609,
    "word": "organic",
    "meaning": "有機の、器官の",
    "choices": [
      "屋外のオクガイ",
      "有機の、器官の",
      "農業の",
      "具体的な、コンクリート"
    ],
    "answer": 1,
    "example": "You may purchase organic fruit in most supermarkets.",
    "translation": "その英文では、organic が「有機の、器官の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 610,
    "word": "arrange",
    "meaning": "の手はずを整える、手配する",
    "choices": [
      "追跡する、見つけ出す",
      "の手はずを整える、手配する",
      "be －d位置する、探し出す",
      "退ける、解雇する"
    ],
    "answer": 1,
    "example": "The sentence used arrange as an important verb.",
    "translation": "その英文では、arrange が「の手はずを整える、手配する」という意味の動詞として使われていた。"
  },
  {
    "rank": 611,
    "word": "pesticide",
    "meaning": "殺虫剤、農薬",
    "choices": [
      "福祉、幸福",
      "しっぽ、後部",
      "散らかっている状態",
      "殺虫剤、農薬"
    ],
    "answer": 3,
    "example": "In science class, we learned about the pesticide.",
    "translation": "今日の英文では、pesticide が重要な名詞として使われていた。"
  },
  {
    "rank": 612,
    "word": "fertilizer",
    "meaning": "肥料",
    "choices": [
      "所有",
      "取引、交流",
      "肥料",
      "抗議、主張"
    ],
    "answer": 2,
    "example": "The word fertilizer appeared as a key noun in today's passage.",
    "translation": "今日の英文では、fertilizer が重要な名詞として使われていた。"
  },
  {
    "rank": 613,
    "word": "fertile",
    "meaning": "肥沃な、繁殖力の強い",
    "choices": [
      "前の",
      "肥沃な、繁殖力の強い",
      "広範囲にわたる",
      "浅い、浅はかな"
    ],
    "answer": 1,
    "example": "Japan has very fertile soil, so it is easy to grow a number of crops.",
    "translation": "その英文では、fertile が「肥沃な、繁殖力の強い」という意味の形容詞として使われていた。"
  },
  {
    "rank": 614,
    "word": "preserve",
    "meaning": "保護する、保つ",
    "choices": [
      "変える、変わる",
      "保護する、保つ",
      "保証する、保証",
      "くみ上げる、注入する"
    ],
    "answer": 1,
    "example": "The sentence used preserve as an important verb.",
    "translation": "その英文では、preserve が「保護する、保つ」という意味の動詞として使われていた。"
  },
  {
    "rank": 615,
    "word": "agricultural",
    "meaning": "農業の",
    "choices": [
      "農業の",
      "普通でない",
      "疑わしい、疑っているof、about",
      "～に対して免疫のあるto、影響を受けない"
    ],
    "answer": 0,
    "example": "There is little agricultural land in that area as there are so a number of mountains.",
    "translation": "その英文では、agricultural が「農業の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 616,
    "word": "minister",
    "meaning": "大臣、牧師",
    "choices": [
      "表現、表情",
      "読み書きの能力、教養のあること",
      "経路、チャンネル",
      "大臣、牧師"
    ],
    "answer": 3,
    "example": "The word minister appeared as a key noun in today's passage.",
    "translation": "今日の英文では、minister が重要な名詞として使われていた。"
  },
  {
    "rank": 617,
    "word": "ministry",
    "meaning": "省",
    "choices": [
      "枠、骨組み",
      "論文、命題",
      "病気",
      "省"
    ],
    "answer": 3,
    "example": "The word ministry appeared as a key noun in today's passage.",
    "translation": "今日の英文では、ministry が重要な名詞として使われていた。"
  },
  {
    "rank": 618,
    "word": "officially",
    "meaning": "公式に、正式に",
    "choices": [
      "徹底的に、完全に",
      "完全に、まったく",
      "公式に、正式に",
      "さらに"
    ],
    "answer": 2,
    "example": "He answered officially when the interviewer asked the question.",
    "translation": "その英文では、officially が「公式に、正式に」という意味の副詞として使われていた。"
  },
  {
    "rank": 619,
    "word": "license",
    "meaning": "免許、認可する",
    "choices": [
      "戦略、方策",
      "崩壊、倒れる",
      "免許、認可する",
      "食料雑貨店、-ies食料雑貨"
    ],
    "answer": 2,
    "example": "The word license appeared as a key noun in today's passage.",
    "translation": "今日の英文では、license が重要な名詞として使われていた。"
  },
  {
    "rank": 620,
    "word": "estate",
    "meaning": "財産、地所、所有地",
    "choices": [
      "性",
      "現象、非凡な物",
      "犠牲者、被害者",
      "財産、地所、所有地"
    ],
    "answer": 3,
    "example": "The word estate appeared as a key noun in today's passage.",
    "translation": "今日の英文では、estate が重要な名詞として使われていた。"
  },
  {
    "rank": 621,
    "word": "property",
    "meaning": "特性、不動産",
    "choices": [
      "条約",
      "卒業",
      "知らない人、未経験者",
      "特性、不動産"
    ],
    "answer": 3,
    "example": "Her family bought property near the station last year.",
    "translation": "彼女の家族は昨年、駅の近くに不動産を買った。"
  },
  {
    "rank": 622,
    "word": "barn",
    "meaning": "納屋、物置",
    "choices": [
      "地震",
      "抗議、主張",
      "仕組み、装置",
      "納屋、物置"
    ],
    "answer": 3,
    "example": "The word barn appeared as a key noun in today's passage.",
    "translation": "今日の英文では、barn が重要な名詞として使われていた。"
  },
  {
    "rank": 623,
    "word": "livestock",
    "meaning": "家畜",
    "choices": [
      "家畜",
      "飛行、航空",
      "偏見、先入観against",
      "バレエ"
    ],
    "answer": 0,
    "example": "The word livestock appeared as a key noun in today's passage.",
    "translation": "今日の英文では、livestock が重要な名詞として使われていた。"
  },
  {
    "rank": 624,
    "word": "competitive",
    "meaning": "競争の、競争力がある",
    "choices": [
      "競争の、競争力がある",
      "関連があるto、適切な",
      "太りすぎの",
      "激しい、凶暴な"
    ],
    "answer": 0,
    "example": "In the passage, something was described as competitive.",
    "translation": "その英文では、competitive が「競争の、競争力がある」という意味の形容詞として使われていた。"
  },
  {
    "rank": 625,
    "word": "compete",
    "meaning": "競争するwith、against",
    "choices": [
      "現れる、明らかになる",
      "咲く、繁栄する",
      "さえぎる、中断する",
      "競争するwith、against"
    ],
    "answer": 3,
    "example": "The sentence used compete as an important verb.",
    "translation": "その英文では、compete が「競争するwith、against」という意味の動詞として使われていた。"
  },
  {
    "rank": 626,
    "word": "rival",
    "meaning": "競争相手、に匹敵する",
    "choices": [
      "家庭、家の",
      "納屋、物置",
      "競争相手、に匹敵する",
      "～版、意見"
    ],
    "answer": 2,
    "example": "The word rival appeared as a key noun in today's passage.",
    "translation": "今日の英文では、rival が重要な名詞として使われていた。"
  },
  {
    "rank": 627,
    "word": "quantity",
    "meaning": "量、多量",
    "choices": [
      "可能性",
      "量、多量",
      "収穫、収穫期",
      "力学、機械工学"
    ],
    "answer": 1,
    "example": "The word quantity appeared as a key noun in today's passage.",
    "translation": "今日の英文では、quantity が重要な名詞として使われていた。"
  },
  {
    "rank": 628,
    "word": "conservation",
    "meaning": "保護",
    "choices": [
      "保護",
      "利用できること、入手可能性",
      "変異、変化",
      "重力、重大さ"
    ],
    "answer": 0,
    "example": "The word conservation appeared as a key noun in today's passage.",
    "translation": "今日の英文では、conservation が重要な名詞として使われていた。"
  },
  {
    "rank": 629,
    "word": "budget",
    "meaning": "予算、経費",
    "choices": [
      "専門知識、専門的意見",
      "予算、経費",
      "戸棚、the C-内閣",
      "軸"
    ],
    "answer": 1,
    "example": "I was able to purchase all the items I wanted within my budget.",
    "translation": "今日の英文では、budget が重要な名詞として使われていた。"
  },
  {
    "rank": 630,
    "word": "consent",
    "meaning": "同意",
    "choices": [
      "滑る、間違い",
      "急いで行く",
      "同意",
      "飛び出る、急に浮かぶ"
    ],
    "answer": 2,
    "example": "The sentence used consent as an important verb.",
    "translation": "その英文では、consent が「同意」という意味の動詞として使われていた。"
  },
  {
    "rank": 631,
    "word": "refund",
    "meaning": "返金、払い戻し、返金する",
    "choices": [
      "境界、国境",
      "重力、重大さ",
      "返金、払い戻し、返金する",
      "卒業"
    ],
    "answer": 2,
    "example": "The word refund appeared as a key noun in today's passage.",
    "translation": "今日の英文では、refund が重要な名詞として使われていた。"
  },
  {
    "rank": 632,
    "word": "owe",
    "meaning": "のおかげである、借りている",
    "choices": [
      "興奮させる",
      "のおかげである、借りている",
      "説得するコトバ",
      "備え付ける、身に付けさせるツ"
    ],
    "answer": 1,
    "example": "The sentence used owe as an important verb.",
    "translation": "その英文では、owe が「のおかげである、借りている」という意味の動詞として使われていた。"
  },
  {
    "rank": 633,
    "word": "loan",
    "meaning": "貸し付け金、貸し付ける",
    "choices": [
      "話、物語",
      "運動、動議",
      "貸し付け金、貸し付ける",
      "病気"
    ],
    "answer": 2,
    "example": "I went to the bank for a loan to purchase a new car.",
    "translation": "今日の英文では、loan が重要な名詞として使われていた。"
  },
  {
    "rank": 634,
    "word": "debt",
    "meaning": "借金",
    "choices": [
      "議会、会議",
      "製造業者〔メーカー〕",
      "意図",
      "借金"
    ],
    "answer": 3,
    "example": "The word debt appeared as a key noun in today's passage.",
    "translation": "今日の英文では、debt が重要な名詞として使われていた。"
  },
  {
    "rank": 635,
    "word": "jump",
    "meaning": "跳ぶ、跳び越える",
    "choices": [
      "跳ぶ、跳び越える",
      "笑うat",
      "衝突〔墜落〕する〔させる〕、衝突",
      "繁栄する、よく成長する"
    ],
    "answer": 0,
    "example": "The sentence used jump as an important verb.",
    "translation": "その英文では、jump が「跳ぶ、跳び越える」という意味の動詞として使われていた。"
  },
  {
    "rank": 636,
    "word": "barrier",
    "meaning": "障害、防壁",
    "choices": [
      "器官、臓器、組織",
      "家庭教師",
      "障害、防壁",
      "快適さ、慰め"
    ],
    "answer": 2,
    "example": "The word barrier appeared as a key noun in today's passage.",
    "translation": "今日の英文では、barrier が重要な名詞として使われていた。"
  },
  {
    "rank": 637,
    "word": "obstacle",
    "meaning": "～に対する障害",
    "choices": [
      "交流、相互作用",
      "～に対する障害",
      "哺乳動物、哺乳類",
      "議会、会議"
    ],
    "answer": 1,
    "example": "The word obstacle appeared as a key noun in today's passage.",
    "translation": "今日の英文では、obstacle が重要な名詞として使われていた。"
  },
  {
    "rank": 638,
    "word": "interaction",
    "meaning": "交流、相互作用",
    "choices": [
      "犠牲者、死傷者数",
      "交流、相互作用",
      "誕生",
      "化石"
    ],
    "answer": 1,
    "example": "Social interaction is truly significant if a child is to learn and grow.",
    "translation": "今日の英文では、interaction が重要な名詞として使われていた。"
  },
  {
    "rank": 639,
    "word": "transaction",
    "meaning": "取引、交流",
    "choices": [
      "部族、種族",
      "雑誌、日誌",
      "取引、交流",
      "健康管理、医療"
    ],
    "answer": 2,
    "example": "You may pay for your items through an online banking transaction.",
    "translation": "今日の英文では、transaction が重要な名詞として使われていた。"
  },
  {
    "rank": 640,
    "word": "angry",
    "meaning": "怒って",
    "choices": [
      "怒って",
      "太りすぎの",
      "まったく異なった、明瞭な",
      "見えるto"
    ],
    "answer": 0,
    "example": "In the passage, something was described as angry.",
    "translation": "その英文では、angry が「怒って」という意味の形容詞として使われていた。"
  },
  {
    "rank": 641,
    "word": "irritate",
    "meaning": "いらいらさせる",
    "choices": [
      "解釈する、通訳する",
      "動揺させる、ひっくり返す",
      "予約する、蓄え",
      "いらいらさせる"
    ],
    "answer": 3,
    "example": "The sentence used irritate as an important verb.",
    "translation": "その英文では、irritate が「いらいらさせる」という意味の動詞として使われていた。"
  },
  {
    "rank": 642,
    "word": "disorder",
    "meaning": "不調、混乱",
    "choices": [
      "肥料",
      "不調、混乱",
      "現象、非凡な物",
      "放出"
    ],
    "answer": 1,
    "example": "Recently a number of students have had eating disorders.",
    "translation": "今日の英文では、disorder が重要な名詞として使われていた。"
  },
  {
    "rank": 643,
    "word": "gravity",
    "meaning": "重力、重大さ",
    "choices": [
      "正義、公正",
      "戸棚、クローゼット",
      "重力、重大さ",
      "10代の若者"
    ],
    "answer": 2,
    "example": "The word gravity appeared as a key noun in today's passage.",
    "translation": "今日の英文では、gravity が重要な名詞として使われていた。"
  },
  {
    "rank": 644,
    "word": "emission",
    "meaning": "放出",
    "choices": [
      "～に対する障害to",
      "財産、地所、所有地",
      "量、多量",
      "放出"
    ],
    "answer": 3,
    "example": "The word emission appeared as a key noun in today's passage.",
    "translation": "今日の英文では、emission が重要な名詞として使われていた。"
  },
  {
    "rank": 645,
    "word": "retire",
    "meaning": "退職〔引退〕するfrom",
    "choices": [
      "退職〔引退〕するfrom",
      "沈む、崩れ落ちる",
      "餓死する、飢える、be －ingお腹が空いてウ",
      "妨げとなるwith、干渉するin"
    ],
    "answer": 0,
    "example": "The sentence used retire as an important verb.",
    "translation": "その英文では、retire が「退職〔引退〕するfrom」という意味の動詞として使われていた。"
  },
  {
    "rank": 646,
    "word": "dismiss",
    "meaning": "退ける、解雇する",
    "choices": [
      "習得する、手に入れる",
      "克服する、に勝つ overcame > overcome",
      "配達する、行う",
      "退ける、解雇する"
    ],
    "answer": 3,
    "example": "The sentence used dismiss as an important verb.",
    "translation": "その英文では、dismiss が「退ける、解雇する」という意味の動詞として使われていた。"
  },
  {
    "rank": 647,
    "word": "doubtful",
    "meaning": "疑わしい、疑っているof",
    "choices": [
      "好奇心の強いabout、奇妙な",
      "具体的な、コンクリート",
      "疑わしい、疑っているof",
      "痛い、ひりひりする"
    ],
    "answer": 2,
    "example": "In the passage, something was described as doubtful.",
    "translation": "その英文では、doubtful が「疑わしい、疑っているof」という意味の形容詞として使われていた。"
  },
  {
    "rank": 648,
    "word": "anxious",
    "meaning": "心配して、切望してfor、 to do",
    "choices": [
      "最も重要な、根本的な",
      "心配して、切望してfor、 to do",
      "間違っている、偽の",
      "かなりの"
    ],
    "answer": 1,
    "example": "I am truly anxious about my test results.",
    "translation": "その英文では、anxious が「心配して、切望してfor、 to do」という意味の形容詞として使われていた。"
  },
  {
    "rank": 649,
    "word": "leadership",
    "meaning": "リーダーの地位",
    "choices": [
      "リーダーの地位",
      "機会、行事",
      "散らかっている状態",
      "割合、比例"
    ],
    "answer": 0,
    "example": "The word leadership appeared as a key noun in today's passage.",
    "translation": "今日の英文では、leadership が重要な名詞として使われていた。"
  },
  {
    "rank": 650,
    "word": "outdoor",
    "meaning": "屋外の",
    "choices": [
      "屋外の",
      "ひどい、恐ろしい",
      "礼儀正しい、丁重な",
      "信頼できない"
    ],
    "answer": 0,
    "example": "In the passage, something was described as outdoor.",
    "translation": "その英文では、outdoor が「屋外の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 651,
    "word": "suitable",
    "meaning": "適切な",
    "choices": [
      "信頼できない",
      "正確な、精密な",
      "激しい、凶暴な",
      "適切な"
    ],
    "answer": 3,
    "example": "Some computer games are not suitable for small kids.",
    "translation": "その英文では、suitable が「適切な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 652,
    "word": "proper",
    "meaning": "適切な、正しい",
    "choices": [
      "適切な、正しい",
      "優しい、穏やかな、ゆるやかな",
      "空腹の、渇望〔熱望〕して",
      "相対的な、関係のある"
    ],
    "answer": 0,
    "example": "The teacher described the situation as proper.",
    "translation": "その英文では、proper が「適切な、正しい」という意味の形容詞として使われていた。"
  },
  {
    "rank": 653,
    "word": "appropriate",
    "meaning": "適切な",
    "choices": [
      "率直な",
      "適切な",
      "不安定な",
      "異質な、外国の"
    ],
    "answer": 1,
    "example": "We may take the appropriate action if we have time for preparation.",
    "translation": "その英文では、appropriate が「適切な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 654,
    "word": "soil",
    "meaning": "土、土地",
    "choices": [
      "崇拝、礼拝",
      "土、土地",
      "大臣、牧師",
      "雑誌、日誌"
    ],
    "answer": 1,
    "example": "The word soil appeared as a key noun in today's passage.",
    "translation": "今日の英文では、soil が重要な名詞として使われていた。"
  },
  {
    "rank": 655,
    "word": "typical",
    "meaning": "典型的な、代表する",
    "choices": [
      "致命的な、取り返しのつかない",
      "典型的な、代表する",
      "寛大な、気前のよい",
      "怒って"
    ],
    "answer": 1,
    "example": "In the passage, something was described as typical.",
    "translation": "その英文では、typical が「典型的な、代表する」という意味の形容詞として使われていた。"
  },
  {
    "rank": 656,
    "word": "usual",
    "meaning": "いつもの",
    "choices": [
      "ひどい、恐ろしい",
      "最も重要な、根本的な",
      "軍隊の、the軍隊",
      "いつもの"
    ],
    "answer": 3,
    "example": "In the passage, something was described as usual.",
    "translation": "その英文では、usual が「いつもの」という意味の形容詞として使われていた。"
  },
  {
    "rank": 657,
    "word": "guarantee",
    "meaning": "保証する、保証",
    "choices": [
      "危険にさらすタ",
      "退ける、解雇する",
      "保証する、保証",
      "保護する、保つ"
    ],
    "answer": 2,
    "example": "The sentence used guarantee as an important verb.",
    "translation": "その英文では、guarantee が「保証する、保証」という意味の動詞として使われていた。"
  },
  {
    "rank": 658,
    "word": "confirm",
    "meaning": "立証する、確かめる",
    "choices": [
      "立証する、確かめる",
      "延期する",
      "のよさを認める、に感謝する",
      "失望させる"
    ],
    "answer": 0,
    "example": "The sentence used confirm as an important verb.",
    "translation": "その英文では、confirm が「立証する、確かめる」という意味の動詞として使われていた。"
  },
  {
    "rank": 659,
    "word": "convince",
    "meaning": "確信〔納得〕させる",
    "choices": [
      "保証する、保証",
      "せき立てる、主張する",
      "に従う",
      "確信〔納得〕させる"
    ],
    "answer": 3,
    "example": "The sentence used convince as an important verb.",
    "translation": "その英文では、convince が「確信〔納得〕させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 660,
    "word": "persuade",
    "meaning": "説得する",
    "choices": [
      "守る、見張る",
      "立証する、確かめる",
      "危険にさらすタ",
      "説得する"
    ],
    "answer": 3,
    "example": "The sentence used persuade as an important verb.",
    "translation": "その英文では、persuade が「説得する」という意味の動詞として使われていた。"
  },
  {
    "rank": 661,
    "word": "classify",
    "meaning": "分類する",
    "choices": [
      "宣言する、明言する",
      "動揺させる、ひっくり返す",
      "かき混ぜる、かき立てる",
      "分類する"
    ],
    "answer": 3,
    "example": "We may classify books into two types; fiction and non-fiction.",
    "translation": "その英文では、classify が「分類する」という意味の動詞として使われていた。"
  },
  {
    "rank": 662,
    "word": "phase",
    "meaning": "段階",
    "choices": [
      "段階",
      "関係",
      "～に対する障害to",
      "に対する差別against、区別"
    ],
    "answer": 0,
    "example": "The word phase appeared as a key noun in today's passage.",
    "translation": "今日の英文では、phase が重要な名詞として使われていた。"
  },
  {
    "rank": 663,
    "word": "barely",
    "meaning": "かろうじて",
    "choices": [
      "徹底的に、完全に",
      "ほとんど、主に",
      "さらに",
      "かろうじて"
    ],
    "answer": 3,
    "example": "He answered barely when the interviewer asked the question.",
    "translation": "その英文では、barely が「かろうじて」という意味の副詞として使われていた。"
  },
  {
    "rank": 664,
    "word": "oak",
    "meaning": "",
    "choices": [
      "組織、ティッシュペーパー",
      "",
      "健康管理、医療",
      "仮説、前提"
    ],
    "answer": 1,
    "example": "The word oak appeared as a key noun in today's passage.",
    "translation": "今日の英文では、oak が重要な名詞として使われていた。"
  },
  {
    "rank": 665,
    "word": "phenomenon",
    "meaning": "現象、非凡な物",
    "choices": [
      "たくさん、十分",
      "規則、規制",
      "現象、非凡な物",
      "法廷、裁判所〔官〕"
    ],
    "answer": 2,
    "example": "The word phenomenon appeared as a key noun in today's passage.",
    "translation": "今日の英文では、phenomenon が重要な名詞として使われていた。"
  },
  {
    "rank": 666,
    "word": "rare",
    "meaning": "まれな、珍しい",
    "choices": [
      "空腹の、渇望〔熱望〕して",
      "裕福な、豊富な",
      "まれな、珍しい",
      "広範囲にわたる"
    ],
    "answer": 2,
    "example": "In the passage, something was described as rare.",
    "translation": "その英文では、rare が「まれな、珍しい」という意味の形容詞として使われていた。"
  },
  {
    "rank": 667,
    "word": "kingdom",
    "meaning": "王国、～界",
    "choices": [
      "王国、～界",
      "人気、流行",
      "物理学",
      "器具デンキ"
    ],
    "answer": 0,
    "example": "In the story, the kingdom played an important role.",
    "translation": "今日の英文では、kingdom が重要な名詞として使われていた。"
  },
  {
    "rank": 668,
    "word": "largely",
    "meaning": "ほとんど、主に",
    "choices": [
      "ほとんど、主に",
      "部分的に、一部分",
      "永久に、常にツネ",
      "要するに、基本的には"
    ],
    "answer": 0,
    "example": "He answered largely when the interviewer asked the question.",
    "translation": "その英文では、largely が「ほとんど、主に」という意味の副詞として使われていた。"
  },
  {
    "rank": 669,
    "word": "mystery",
    "meaning": "不思議、神秘",
    "choices": [
      "不思議、神秘",
      "誤り、欠陥",
      "犠牲者、被害者",
      "句、言い回し"
    ],
    "answer": 0,
    "example": "The word mystery appeared as a key noun in today's passage.",
    "translation": "今日の英文では、mystery が重要な名詞として使われていた。"
  },
  {
    "rank": 670,
    "word": "exhibit",
    "meaning": "展示する、示す",
    "choices": [
      "解釈する、通訳する",
      "満足させる、満たす",
      "取り除く、がなくなってケイ",
      "展示する、示す"
    ],
    "answer": 3,
    "example": "The sentence used exhibit as an important verb.",
    "translation": "その英文では、exhibit が「展示する、示す」という意味の動詞として使われていた。"
  },
  {
    "rank": 671,
    "word": "location",
    "meaning": "場所、位置",
    "choices": [
      "場所、位置",
      "文明",
      "正反対の人〔物事〕、反対の",
      "性"
    ],
    "answer": 0,
    "example": "Our stores may be found in a lot of different locations around the country.",
    "translation": "今日の英文では、location が重要な名詞として使われていた。"
  },
  {
    "rank": 672,
    "word": "derive",
    "meaning": "～に由来するfrom、引き出す",
    "choices": [
      "～に由来するfrom、引き出す",
      "沈む、崩れ落ちる",
      "競争するwith、against",
      "滑る、間違い"
    ],
    "answer": 0,
    "example": "The sentence used derive as an important verb.",
    "translation": "その英文では、derive が「～に由来するfrom、引き出す」という意味の動詞として使われていた。"
  },
  {
    "rank": 673,
    "word": "internal",
    "meaning": "内部の、国内の",
    "choices": [
      "内部の、国内の",
      "農業の",
      "最も重要な、根本的な",
      "移動式の、流動的な"
    ],
    "answer": 0,
    "example": "In the passage, something was described as internal.",
    "translation": "その英文では、internal が「内部の、国内の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 674,
    "word": "alarm",
    "meaning": "恐れ、目覚まし時計",
    "choices": [
      "恐れ、目覚まし時計",
      "専門知識、専門的意見",
      "バレエ",
      "器具デンキ"
    ],
    "answer": 0,
    "example": "The word alarm appeared as a key noun in today's passage.",
    "translation": "今日の英文では、alarm が重要な名詞として使われていた。"
  },
  {
    "rank": 675,
    "word": "mass",
    "meaning": "かたまり、多数",
    "choices": [
      "かたまり、多数",
      "～に対する障害to",
      "しっぽ、後部",
      "肥満"
    ],
    "answer": 0,
    "example": "The word mass appeared as a key noun in today's passage.",
    "translation": "今日の英文では、mass が重要な名詞として使われていた。"
  },
  {
    "rank": 676,
    "word": "numerous",
    "meaning": "多数の",
    "choices": [
      "ばかげた",
      "奇妙な、臨時の",
      "民族の、民族的な",
      "多数の"
    ],
    "answer": 3,
    "example": "In the passage, something was described as numerous.",
    "translation": "その英文では、numerous が「多数の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 677,
    "word": "mainly",
    "meaning": "主として",
    "choices": [
      "おおよそ、乱暴に",
      "自由に",
      "部分的に、一部分",
      "主として"
    ],
    "answer": 3,
    "example": "He answered mainly when the interviewer asked the question.",
    "translation": "その英文では、mainly が「主として」という意味の副詞として使われていた。"
  },
  {
    "rank": 678,
    "word": "sudden",
    "meaning": "突然の",
    "choices": [
      "突然の",
      "前の",
      "落ち着いた、静まる",
      "寛大な、気前のよい"
    ],
    "answer": 0,
    "example": "In the passage, something was described as sudden.",
    "translation": "その英文では、sudden が「突然の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 679,
    "word": "availability",
    "meaning": "利用できること、入手可能性",
    "choices": [
      "構成要素、部品",
      "機会、行事",
      "利用できること、入手可能性",
      "オーク"
    ],
    "answer": 2,
    "example": "The word availability appeared as a key noun in today's passage.",
    "translation": "今日の英文では、availability が重要な名詞として使われていた。"
  },
  {
    "rank": 680,
    "word": "deforestation",
    "meaning": "森林伐採",
    "choices": [
      "冒険",
      "機会、行事",
      "森林伐採",
      "恐れ、目覚まし時計"
    ],
    "answer": 2,
    "example": "The word deforestation appeared as a key noun in today's passage.",
    "translation": "今日の英文では、deforestation が重要な名詞として使われていた。"
  },
  {
    "rank": 681,
    "word": "hungry",
    "meaning": "空腹の、渇望〔熱望〕して",
    "choices": [
      "主要な、最高位の",
      "空腹の、渇望〔熱望〕して",
      "典型的な、代表する",
      "食べることのできる、食用の"
    ],
    "answer": 1,
    "example": "In the passage, something was described as hungry.",
    "translation": "その英文では、hungry が「空腹の、渇望〔熱望〕して」という意味の形容詞として使われていた。"
  },
  {
    "rank": 682,
    "word": "starve",
    "meaning": "餓死する、飢える、be －ingお腹が空いてウ",
    "choices": [
      "繁栄する、よく成長する",
      "ちらりと見る",
      "餓死する、飢える、be －ingお腹が空いてウ",
      "競争するwith、against"
    ],
    "answer": 2,
    "example": "People are surprised to hear about starving kids in Japan.",
    "translation": "その英文では、starve が「餓死する、飢える、be －ingお腹が空いてウ」という意味の動詞として使われていた。"
  },
  {
    "rank": 683,
    "word": "storage",
    "meaning": "保管、貯蔵",
    "choices": [
      "交流、相互作用",
      "窃盗",
      "肝臓",
      "保管、貯蔵"
    ],
    "answer": 3,
    "example": "Our home has a lot of storage space.",
    "translation": "今日の英文では、storage が重要な名詞として使われていた。"
  },
  {
    "rank": 684,
    "word": "obey",
    "meaning": "に従う",
    "choices": [
      "割く、省く",
      "に従う",
      "取り消す、中止する",
      "祝う、行う"
    ],
    "answer": 1,
    "example": "The sentence used obey as an important verb.",
    "translation": "その英文では、obey が「に従う」という意味の動詞として使われていた。"
  },
  {
    "rank": 685,
    "word": "drought",
    "meaning": "干ばつ",
    "choices": [
      "句、言い回し",
      "干ばつ",
      "胃、腹",
      "跡、小道"
    ],
    "answer": 1,
    "example": "The word drought appeared as a key noun in today's passage.",
    "translation": "今日の英文では、drought が重要な名詞として使われていた。"
  },
  {
    "rank": 686,
    "word": "illness",
    "meaning": "病気",
    "choices": [
      "議会、会議",
      "病気",
      "快適さ、慰め",
      "殺虫剤、農薬"
    ],
    "answer": 1,
    "example": "The word illness appeared as a key noun in today's passage.",
    "translation": "今日の英文では、illness が重要な名詞として使われていた。"
  },
  {
    "rank": 687,
    "word": "terrible",
    "meaning": "ひどい、恐ろしい",
    "choices": [
      "ひどい、恐ろしい",
      "壮大な、偉大な",
      "効率的な、有能な",
      "率直な"
    ],
    "answer": 0,
    "example": "In the passage, something was described as terrible.",
    "translation": "その英文では、terrible が「ひどい、恐ろしい」という意味の形容詞として使われていた。"
  },
  {
    "rank": 688,
    "word": "frighten",
    "meaning": "怖がらせる",
    "choices": [
      "退ける、解雇する",
      "保証する、保証",
      "克服する、に勝つ overcame > overcome",
      "怖がらせる"
    ],
    "answer": 3,
    "example": "The sentence used frighten as an important verb.",
    "translation": "その英文では、frighten が「怖がらせる」という意味の動詞として使われていた。"
  },
  {
    "rank": 689,
    "word": "bloom",
    "meaning": "咲く、繁栄する",
    "choices": [
      "現れる、明らかになる",
      "追跡",
      "跳ね回る、省く",
      "咲く、繁栄する"
    ],
    "answer": 3,
    "example": "The sentence used bloom as an important verb.",
    "translation": "その英文では、bloom が「咲く、繁栄する」という意味の動詞として使われていた。"
  },
  {
    "rank": 690,
    "word": "acid",
    "meaning": "酸、酸性の",
    "choices": [
      "一生",
      "冒険",
      "酸、酸性の",
      "物理学"
    ],
    "answer": 2,
    "example": "The word acid appeared as a key noun in today's passage.",
    "translation": "今日の英文では、acid が重要な名詞として使われていた。"
  },
  {
    "rank": 691,
    "word": "upset",
    "meaning": "動揺させる、ひっくり返す",
    "choices": [
      "立証する、確かめる",
      "配達する、行う",
      "動揺させる、ひっくり返す",
      "確信〔納得〕させる"
    ],
    "answer": 2,
    "example": "The sentence used upset as an important verb.",
    "translation": "その英文では、upset が「動揺させる、ひっくり返す」という意味の動詞として使われていた。"
  },
  {
    "rank": 692,
    "word": "disturb",
    "meaning": "妨害する、動揺させる",
    "choices": [
      "延期する",
      "つかむ、すばやく摂るト",
      "焼く",
      "妨害する、動揺させる"
    ],
    "answer": 3,
    "example": "The sentence used disturb as an important verb.",
    "translation": "その英文では、disturb が「妨害する、動揺させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 693,
    "word": "interfere",
    "meaning": "妨げとなるwith、干渉するin",
    "choices": [
      "跳ぶ、跳び越える",
      "さえぎる、中断する",
      "～の補償をする、埋め合わせるfor",
      "妨げとなるwith、干渉するin"
    ],
    "answer": 3,
    "example": "The sentence used interfere as an important verb.",
    "translation": "その英文では、interfere が「妨げとなるwith、干渉するin」という意味の動詞として使われていた。"
  },
  {
    "rank": 694,
    "word": "interrupt",
    "meaning": "さえぎる、中断する",
    "choices": [
      "退職〔引退〕するfromテイネン",
      "～に反応するto",
      "抵抗する、我慢する",
      "さえぎる、中断する"
    ],
    "answer": 3,
    "example": "The sentence used interrupt as an important verb.",
    "translation": "その英文では、interrupt が「さえぎる、中断する」という意味の動詞として使われていた。"
  },
  {
    "rank": 695,
    "word": "stomach",
    "meaning": "胃、腹",
    "choices": [
      "胃、腹",
      "物理学",
      "肥料",
      "経路、チャンネル"
    ],
    "answer": 0,
    "example": "The word stomach appeared as a key noun in today's passage.",
    "translation": "今日の英文では、stomach が重要な名詞として使われていた。"
  },
  {
    "rank": 696,
    "word": "digest",
    "meaning": "消化する、理解する",
    "choices": [
      "焼く、炒るマメイ",
      "保護する、保つ",
      "消化する、理解する",
      "危険にさらすタ"
    ],
    "answer": 2,
    "example": "The sentence used digest as an important verb.",
    "translation": "その英文では、digest が「消化する、理解する」という意味の動詞として使われていた。"
  },
  {
    "rank": 697,
    "word": "appetite",
    "meaning": "食欲、欲求",
    "choices": [
      "議会、国会",
      "手順、手続き",
      "干ばつ",
      "食欲、欲求"
    ],
    "answer": 3,
    "example": "The word appetite appeared as a key noun in today's passage.",
    "translation": "今日の英文では、appetite が重要な名詞として使われていた。"
  },
  {
    "rank": 698,
    "word": "throat",
    "meaning": "喉",
    "choices": [
      "老化、老朽",
      "格子、碁盤目",
      "喉",
      "学問分野、規律"
    ],
    "answer": 2,
    "example": "The cold gave me a truly bad sore throat.",
    "translation": "今日の英文では、throat が重要な名詞として使われていた。"
  },
  {
    "rank": 699,
    "word": "sharp",
    "meaning": "鋭い、急激な",
    "choices": [
      "感情的な",
      "民族の、民族的な",
      "まれな、珍しい",
      "鋭い、急激な"
    ],
    "answer": 3,
    "example": "In the passage, something was described as sharp.",
    "translation": "その英文では、sharp が「鋭い、急激な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 700,
    "word": "painful",
    "meaning": "つらい、痛い",
    "choices": [
      "疑わしい、疑っているof、about",
      "何気ない、形式ばらない、気楽な",
      "適切な、正しい",
      "つらい、痛い"
    ],
    "answer": 3,
    "example": "My leg is so painful that I may't walk.",
    "translation": "その英文では、painful が「つらい、痛い」という意味の形容詞として使われていた。"
  },
  {
    "rank": 701,
    "word": "sore",
    "meaning": "痛い、ひりひりする",
    "choices": [
      "国内の、家庭の",
      "移動式の、流動的な",
      "前の",
      "痛い、ひりひりする"
    ],
    "answer": 3,
    "example": "After climbing the mountain, my legs felt truly sore the next day.",
    "translation": "その英文では、sore が「痛い、ひりひりする」という意味の形容詞として使われていた。"
  },
  {
    "rank": 702,
    "word": "permanently",
    "meaning": "永久に、常に",
    "choices": [
      "さらに",
      "かろうじて",
      "永久に、常に",
      "ひょっとすると、一体どうして"
    ],
    "answer": 2,
    "example": "He answered permanently when the interviewer asked the question.",
    "translation": "その英文では、permanently が「永久に、常に」という意味の副詞として使われていた。"
  },
  {
    "rank": 703,
    "word": "antibiotic",
    "meaning": "[複] 抗生物質",
    "choices": [
      "胃、腹",
      "文明",
      "法律、立法",
      "[複] 抗生物質"
    ],
    "answer": 3,
    "example": "The word antibiotic appeared as a key noun in today's passage.",
    "translation": "今日の英文では、antibiotic が重要な名詞として使われていた。"
  },
  {
    "rank": 704,
    "word": "prescription",
    "meaning": "処方",
    "choices": [
      "殺虫剤、農薬",
      "器官、臓器、組織",
      "物、材料",
      "処方"
    ],
    "answer": 3,
    "example": "The word prescription appeared as a key noun in today's passage.",
    "translation": "今日の英文では、prescription が重要な名詞として使われていた。"
  },
  {
    "rank": 705,
    "word": "widespread",
    "meaning": "広範囲にわたる",
    "choices": [
      "広範囲にわたる",
      "屋外のオクガイ",
      "非常に優れた",
      "正確な、精密な"
    ],
    "answer": 0,
    "example": "In the passage, something was described as widespread.",
    "translation": "その英文では、widespread が「広範囲にわたる」という意味の形容詞として使われていた。"
  },
  {
    "rank": 706,
    "word": "myth",
    "meaning": "神話、俗説",
    "choices": [
      "肥料",
      "きずな、債券",
      "情報、データ",
      "神話、俗説"
    ],
    "answer": 3,
    "example": "A common myth is that persons use only 10% of their brain.",
    "translation": "今日の英文では、myth が重要な名詞として使われていた。"
  },
  {
    "rank": 707,
    "word": "fiction",
    "meaning": "作り話、小説",
    "choices": [
      "細菌、バクテリア",
      "作り話、小説",
      "性",
      "読み書きの能力、教養のあること"
    ],
    "answer": 1,
    "example": "Most persons read less fiction as they get older.",
    "translation": "今日の英文では、fiction が重要な名詞として使われていた。"
  },
  {
    "rank": 708,
    "word": "tale",
    "meaning": "話、物語",
    "choices": [
      "一生",
      "話、物語",
      "化石",
      "論文、命題"
    ],
    "answer": 1,
    "example": "The word tale appeared as a key noun in today's passage.",
    "translation": "今日の英文では、tale が重要な名詞として使われていた。"
  },
  {
    "rank": 709,
    "word": "plot",
    "meaning": "筋、陰謀",
    "choices": [
      "境界、国境",
      "代わり、選択肢",
      "冷蔵庫",
      "筋、陰謀"
    ],
    "answer": 3,
    "example": "The word plot appeared as a key noun in today's passage.",
    "translation": "今日の英文では、plot が重要な名詞として使われていた。"
  },
  {
    "rank": 710,
    "word": "symptom",
    "meaning": "症状、兆候",
    "choices": [
      "補足、栄養補助食品",
      "薄切り、切れ端",
      "症状、兆候",
      "器官、臓器、組織"
    ],
    "answer": 2,
    "example": "The word symptom appeared as a key noun in today's passage.",
    "translation": "今日の英文では、symptom が重要な名詞として使われていた。"
  },
  {
    "rank": 711,
    "word": "comfort",
    "meaning": "快適さ、慰め",
    "choices": [
      "哲学、基本理念",
      "きずな、債券",
      "快適さ、慰め",
      "食欲、欲求for"
    ],
    "answer": 2,
    "example": "The word comfort appeared as a key noun in today's passage.",
    "translation": "今日の英文では、comfort が重要な名詞として使われていた。"
  },
  {
    "rank": 712,
    "word": "closet",
    "meaning": "戸棚",
    "choices": [
      "論文、命題",
      "戸棚",
      "専門知識、専門的意見",
      "性"
    ],
    "answer": 1,
    "example": "The word closet appeared as a key noun in today's passage.",
    "translation": "今日の英文では、closet が重要な名詞として使われていた。"
  },
  {
    "rank": 713,
    "word": "cabinet",
    "meaning": "戸棚、the C-内閣",
    "choices": [
      "契約、契約する",
      "戸棚、the C-内閣",
      "たくさん、十分",
      "［複］指示、使用説明書"
    ],
    "answer": 1,
    "example": "The word cabinet appeared as a key noun in today's passage.",
    "translation": "今日の英文では、cabinet が重要な名詞として使われていた。"
  },
  {
    "rank": 714,
    "word": "pack",
    "meaning": "詰める、1箱",
    "choices": [
      "翻訳するA into B、なる",
      "be －d位置する、探し出す",
      "取り消す、中止する",
      "詰める、1箱"
    ],
    "answer": 3,
    "example": "The sentence used pack as an important verb.",
    "translation": "その英文では、pack が「詰める、1箱」という意味の動詞として使われていた。"
  },
  {
    "rank": 715,
    "word": "possibly",
    "meaning": "ひょっとすると、一体どうして",
    "choices": [
      "さらに",
      "公式に、正式にコウシキ",
      "おおよそ、乱暴に",
      "ひょっとすると、一体どうして"
    ],
    "answer": 3,
    "example": "He answered possibly when the interviewer asked the question.",
    "translation": "その英文では、possibly が「ひょっとすると、一体どうして」という意味の副詞として使われていた。"
  },
  {
    "rank": 716,
    "word": "somehow",
    "meaning": "なんとかして、どういうわけか",
    "choices": [
      "徹底的に、完全に",
      "なんとかして、どういうわけか",
      "完全に、まったく",
      "おおよそ、約"
    ],
    "answer": 1,
    "example": "He answered somehow when the interviewer asked the question.",
    "translation": "その英文では、somehow が「なんとかして、どういうわけか」という意味の副詞として使われていた。"
  },
  {
    "rank": 717,
    "word": "declare",
    "meaning": "宣言する、明言する",
    "choices": [
      "分配する、be －d分布している",
      "退ける、解雇する",
      "宣言する、明言する",
      "展示する、示す"
    ],
    "answer": 2,
    "example": "The sentence used declare as an important verb.",
    "translation": "その英文では、declare が「宣言する、明言する」という意味の動詞として使われていた。"
  },
  {
    "rank": 718,
    "word": "announce",
    "meaning": "発表する",
    "choices": [
      "鎮圧する、抑える",
      "高める、向上させる",
      "発表する",
      "克服する、に勝つ overcame > overcome"
    ],
    "answer": 2,
    "example": "The sentence used announce as an important verb.",
    "translation": "その英文では、announce が「発表する」という意味の動詞として使われていた。"
  },
  {
    "rank": 719,
    "word": "talented",
    "meaning": "才能ある",
    "choices": [
      "寛大な、気前のよい",
      "具体的な、コンクリート",
      "感覚の",
      "才能ある"
    ],
    "answer": 3,
    "example": "In the passage, something was described as talented.",
    "translation": "その英文では、talented が「才能ある」という意味の形容詞として使われていた。"
  },
  {
    "rank": 720,
    "word": "superior",
    "meaning": "より優れた、上位の",
    "choices": [
      "より優れた、上位の",
      "関連があるto、適切な",
      "視覚の、目に見える",
      "前の"
    ],
    "answer": 0,
    "example": "In the passage, something was described as superior.",
    "translation": "その英文では、superior が「より優れた、上位の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 721,
    "word": "straight",
    "meaning": "まっすぐな、まっすぐに",
    "choices": [
      "有機の、器官の",
      "効率的な、有能な",
      "まっすぐな、まっすぐに",
      "知的な、知識人"
    ],
    "answer": 2,
    "example": "In the passage, something was described as straight.",
    "translation": "その英文では、straight が「まっすぐな、まっすぐに」という意味の形容詞として使われていた。"
  },
  {
    "rank": 722,
    "word": "frank",
    "meaning": "率直な",
    "choices": [
      "民族の、民族的な",
      "敵意を持った、厳しい",
      "率直な",
      "教育の"
    ],
    "answer": 2,
    "example": "In the passage, something was described as frank.",
    "translation": "その英文では、frank が「率直な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 723,
    "word": "aviation",
    "meaning": "飛行、航空",
    "choices": [
      "専門知識、専門的意見",
      "飛行、航空",
      "戸棚、the C-内閣",
      "法律、立法"
    ],
    "answer": 1,
    "example": "The word aviation appeared as a key noun in today's passage.",
    "translation": "今日の英文では、aviation が重要な名詞として使われていた。"
  },
  {
    "rank": 724,
    "word": "lab",
    "meaning": "実験室、研究所",
    "choices": [
      "に対する差別against、区別",
      "学問分野、規律",
      "実験室、研究所",
      "食欲、欲求for"
    ],
    "answer": 2,
    "example": "The word lab appeared as a key noun in today's passage.",
    "translation": "今日の英文では、lab が重要な名詞として使われていた。"
  },
  {
    "rank": 725,
    "word": "institute",
    "meaning": "大学、研究所",
    "choices": [
      "放出",
      "大学、研究所",
      "免許、認可する",
      "認識、知覚"
    ],
    "answer": 1,
    "example": "The institute was discussed in today's news report.",
    "translation": "今日の英文では、institute が重要な名詞として使われていた。"
  },
  {
    "rank": 726,
    "word": "institution",
    "meaning": "機関、施設",
    "choices": [
      "かたまり、多数",
      "インフラ、社会基盤施設",
      "機関、施設",
      "バレエ"
    ],
    "answer": 2,
    "example": "He works for an educational institution which helps kids with learning difficulties.",
    "translation": "今日の英文では、institution が重要な名詞として使われていた。"
  },
  {
    "rank": 727,
    "word": "spot",
    "meaning": "点、場所",
    "choices": [
      "骨、骨組み",
      "戸棚、クローゼット",
      "森林伐採",
      "点、場所"
    ],
    "answer": 3,
    "example": "The word spot appeared as a key noun in today's passage.",
    "translation": "今日の英文では、spot が重要な名詞として使われていた。"
  },
  {
    "rank": 728,
    "word": "dash",
    "meaning": "急いで行く",
    "choices": [
      "追跡",
      "急いで行く",
      "～の点で/～とは異なるin/from",
      "滑る、間違い"
    ],
    "answer": 1,
    "example": "The sentence used dash as an important verb.",
    "translation": "その英文では、dash が「急いで行く」という意味の動詞として使われていた。"
  },
  {
    "rank": 729,
    "word": "ethnic",
    "meaning": "民族の、民族的な",
    "choices": [
      "民族の、民族的な",
      "率直な",
      "複雑な",
      "不安定な"
    ],
    "answer": 0,
    "example": "The mountains of northern Thailand are home to a number of ethnic groups.",
    "translation": "その英文では、ethnic が「民族の、民族的な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 730,
    "word": "tribe",
    "meaning": "部族、種族",
    "choices": [
      "保管、貯蔵",
      "王国、～界",
      "骨、骨組み",
      "部族、種族"
    ],
    "answer": 3,
    "example": "The word tribe appeared as a key noun in today's passage.",
    "translation": "今日の英文では、tribe が重要な名詞として使われていた。"
  },
  {
    "rank": 731,
    "word": "precisely",
    "meaning": "正確に",
    "choices": [
      "完全に、まったく",
      "非常に、深く",
      "ひょっとすると、一体どうして",
      "正確に"
    ],
    "answer": 3,
    "example": "He answered precisely when the interviewer asked the question.",
    "translation": "その英文では、precisely が「正確に」という意味の副詞として使われていた。"
  },
  {
    "rank": 732,
    "word": "exact",
    "meaning": "正確な、まさにその",
    "choices": [
      "鋭い、急激な",
      "正確な、まさにその",
      "具体的な、コンクリート",
      "都合のよい、便利な"
    ],
    "answer": 1,
    "example": "In the passage, something was described as exact.",
    "translation": "その英文では、exact が「正確な、まさにその」という意味の形容詞として使われていた。"
  },
  {
    "rank": 733,
    "word": "accurate",
    "meaning": "正確な、精密な",
    "choices": [
      "奇妙な、臨時の",
      "寛大な、気前のよい",
      "正確な、精密な",
      "ストレスの多い"
    ],
    "answer": 2,
    "example": "In the passage, something was described as accurate.",
    "translation": "その英文では、accurate が「正確な、精密な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 734,
    "word": "military",
    "meaning": "軍隊の、the軍隊",
    "choices": [
      "原子力の、核の",
      "罪悪感を覚えて、～の罪を犯したツミオカ",
      "壮大な、偉大な",
      "軍隊の、the軍隊"
    ],
    "answer": 3,
    "example": "The United States has military bases in a number of countries.",
    "translation": "その英文では、military が「軍隊の、the軍隊」という意味の形容詞として使われていた。"
  },
  {
    "rank": 735,
    "word": "marine",
    "meaning": "海の、海兵隊",
    "choices": [
      "敏感な、神経質なto",
      "屋外のオクガイ",
      "基本的な、必須のto",
      "海の、海兵隊"
    ],
    "answer": 3,
    "example": "In the passage, something was described as marine.",
    "translation": "その英文では、marine が「海の、海兵隊」という意味の形容詞として使われていた。"
  },
  {
    "rank": 736,
    "word": "endanger",
    "meaning": "危険にさらすタ",
    "choices": [
      "定義する、明瞭に示す",
      "延期する",
      "かき混ぜる、かき立てる",
      "危険にさらすタ"
    ],
    "answer": 3,
    "example": "Man's actions have endangered a number of species of animals.",
    "translation": "その英文では、endanger が「危険にさらすタ」という意味の動詞として使われていた。"
  },
  {
    "rank": 737,
    "word": "fierce",
    "meaning": "激しい、凶暴な",
    "choices": [
      "激しい、凶暴な",
      "感覚の",
      "落ち着いた、静まる",
      "無作為の、手当たり次第の"
    ],
    "answer": 0,
    "example": "In the passage, something was described as fierce.",
    "translation": "その英文では、fierce が「激しい、凶暴な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 738,
    "word": "earthquake",
    "meaning": "地震",
    "choices": [
      "段階",
      "借金",
      "地震",
      "組織、ティッシュペーパー"
    ],
    "answer": 2,
    "example": "The word earthquake appeared as a key noun in today's passage.",
    "translation": "今日の英文では、earthquake が重要な名詞として使われていた。"
  },
  {
    "rank": 739,
    "word": "volcano",
    "meaning": "火山",
    "choices": [
      "火山",
      "不調、混乱",
      "連続、順序",
      "組織、ティッシュペーパー"
    ],
    "answer": 0,
    "example": "The word volcano appeared as a key noun in today's passage.",
    "translation": "今日の英文では、volcano が重要な名詞として使われていた。"
  },
  {
    "rank": 740,
    "word": "erupt",
    "meaning": "噴火する",
    "choices": [
      "～に由来するfrom、引き出す",
      "噴火する",
      "～の補償をする、埋め合わせるfor",
      "跳ね回る、省く"
    ],
    "answer": 1,
    "example": "The sentence used erupt as an important verb.",
    "translation": "その英文では、erupt が「噴火する」という意味の動詞として使われていた。"
  },
  {
    "rank": 741,
    "word": "collapse",
    "meaning": "崩壊、倒れる",
    "choices": [
      "処方",
      "すき間、空白",
      "補足、栄養補助食品",
      "崩壊、倒れる"
    ],
    "answer": 3,
    "example": "The word collapse appeared as a key noun in today's passage.",
    "translation": "今日の英文では、collapse が重要な名詞として使われていた。"
  },
  {
    "rank": 742,
    "word": "extinction",
    "meaning": "絶滅",
    "choices": [
      "要素、元素",
      "絶滅",
      "化粧、構造",
      "毒"
    ],
    "answer": 1,
    "example": "Climate change is causing the extinction of a number of kinds of animals.",
    "translation": "今日の英文では、extinction が重要な名詞として使われていた。"
  },
  {
    "rank": 743,
    "word": "chamber",
    "meaning": "空間、小室、部屋",
    "choices": [
      "飛行、航空",
      "家庭、家の",
      "空間、小室、部屋",
      "格子、碁盤目"
    ],
    "answer": 2,
    "example": "The word chamber appeared as a key noun in today's passage.",
    "translation": "今日の英文では、chamber が重要な名詞として使われていた。"
  },
  {
    "rank": 744,
    "word": "cabin",
    "meaning": "小屋、船室",
    "choices": [
      "資本、首都",
      "重力、重大さ",
      "議会、国会",
      "小屋、船室"
    ],
    "answer": 3,
    "example": "The word cabin appeared as a key noun in today's passage.",
    "translation": "今日の英文では、cabin が重要な名詞として使われていた。"
  },
  {
    "rank": 745,
    "word": "visual",
    "meaning": "視覚の、目に見える",
    "choices": [
      "視覚の、目に見える",
      "あいまいな",
      "より優れた、上位の",
      "～に対して免疫のあるto、影響を受けない"
    ],
    "answer": 0,
    "example": "The Internet provides us with a number of visual images of the world.",
    "translation": "その英文では、visual が「視覚の、目に見える」という意味の形容詞として使われていた。"
  },
  {
    "rank": 746,
    "word": "motion",
    "meaning": "運動、動議",
    "choices": [
      "筋、陰謀",
      "オーク",
      "運動、動議",
      "取引、交流"
    ],
    "answer": 2,
    "example": "The word motion appeared as a key noun in today's passage.",
    "translation": "今日の英文では、motion が重要な名詞として使われていた。"
  },
  {
    "rank": 747,
    "word": "frame",
    "meaning": "枠、骨組み",
    "choices": [
      "ダース〔12個〕、10あまり",
      "枠、骨組み",
      "要素、元素",
      "財産、地所、所有地"
    ],
    "answer": 1,
    "example": "The word frame appeared as a key noun in today's passage.",
    "translation": "今日の英文では、frame が重要な名詞として使われていた。"
  },
  {
    "rank": 748,
    "word": "crash",
    "meaning": "衝突〔墜落〕する〔させる〕、衝突",
    "choices": [
      "跳ぶ、跳び越える",
      "衝突〔墜落〕する〔させる〕、衝突",
      "～の補償をする、埋め合わせるfor",
      "繰り返す"
    ],
    "answer": 1,
    "example": "The car crashed into the wall of the home.",
    "translation": "その英文では、crash が「衝突〔墜落〕する〔させる〕、衝突」という意味の動詞として使われていた。"
  },
  {
    "rank": 749,
    "word": "trigger",
    "meaning": "のきっかけになる、引き金",
    "choices": [
      "捕らえる、引き付ける",
      "動揺させる、ひっくり返す",
      "のきっかけになる、引き金",
      "割く、省く"
    ],
    "answer": 2,
    "example": "The pollen from cedar trees may trigger an allergic reaction in a number of persons.",
    "translation": "その英文では、trigger が「のきっかけになる、引き金」という意味の動詞として使われていた。"
  },
  {
    "rank": 750,
    "word": "clue",
    "meaning": "手がかり",
    "choices": [
      "手がかり",
      "目的、目指す",
      "誕生",
      "偏見、先入観against"
    ],
    "answer": 0,
    "example": "By adding all the clues together you may solve the puzzle.",
    "translation": "今日の英文では、clue が重要な名詞として使われていた。"
  },
  {
    "rank": 751,
    "word": "organ",
    "meaning": "器官、臓器、組織",
    "choices": [
      "枠、骨組み",
      "病気",
      "器官、臓器、組織",
      "利用できること、入手可能性"
    ],
    "answer": 2,
    "example": "In science class, we learned about the organ.",
    "translation": "今日の英文では、organ が重要な名詞として使われていた。"
  },
  {
    "rank": 752,
    "word": "tissue",
    "meaning": "組織",
    "choices": [
      "組織",
      "目撃者、証人",
      "割合、比例",
      "根、根源"
    ],
    "answer": 0,
    "example": "The word tissue appeared as a key noun in today's passage.",
    "translation": "今日の英文では、tissue が重要な名詞として使われていた。"
  },
  {
    "rank": 753,
    "word": "transplant",
    "meaning": "移植する、移動させる",
    "choices": [
      "移植する、移動させる",
      "展示する、示す",
      "検知する、見抜くケンチ",
      "定義する、明瞭に示す"
    ],
    "answer": 0,
    "example": "The sentence used transplant as an important verb.",
    "translation": "その英文では、transplant が「移植する、移動させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 754,
    "word": "dozen",
    "meaning": "ダース〔12個〕、10あまり",
    "choices": [
      "製造業者〔メーカー〕",
      "ダース〔12個〕、10あまり",
      "老化、老朽",
      "利用できること、入手可能性"
    ],
    "answer": 1,
    "example": "The word dozen appeared as a key noun in today's passage.",
    "translation": "今日の英文では、dozen が重要な名詞として使われていた。"
  },
  {
    "rank": 755,
    "word": "load",
    "meaning": "積む、にいっぱい載せる",
    "choices": [
      "に出くわす、に直面する",
      "気分を害する、罪を犯す",
      "積む、にいっぱい載せる",
      "にあいさつをする、出迎える"
    ],
    "answer": 2,
    "example": "The sentence used load as an important verb.",
    "translation": "その英文では、load が「積む、にいっぱい載せる」という意味の動詞として使われていた。"
  },
  {
    "rank": 756,
    "word": "compound",
    "meaning": "混合物、化合物",
    "choices": [
      "インフラ、社会基盤施設",
      "殺虫剤、農薬",
      "肥満",
      "混合物、化合物"
    ],
    "answer": 3,
    "example": "The word compound appeared as a key noun in today's passage.",
    "translation": "今日の英文では、compound が重要な名詞として使われていた。"
  },
  {
    "rank": 757,
    "word": "hybrid",
    "meaning": "混成の、混成物",
    "choices": [
      "敏感な、神経質なto",
      "安全な、安定した",
      "混成の、混成物",
      "疑わしい、疑っているof、about"
    ],
    "answer": 2,
    "example": "The new government campaign encourages persons to purchase hybrid cars.",
    "translation": "その英文では、hybrid が「混成の、混成物」という意味の形容詞として使われていた。"
  },
  {
    "rank": 758,
    "word": "permit",
    "meaning": "許可する",
    "choices": [
      "許可する",
      "遅らせる、遅延",
      "取り消す、中止する",
      "鎮圧する、抑える"
    ],
    "answer": 0,
    "example": "The sentence used permit as an important verb.",
    "translation": "その英文では、permit が「許可する」という意味の動詞として使われていた。"
  },
  {
    "rank": 759,
    "word": "ban",
    "meaning": "禁止する、禁止",
    "choices": [
      "動揺させる、ひっくり返す",
      "移植する、移動させる",
      "取り除く",
      "禁止する、禁止"
    ],
    "answer": 3,
    "example": "The sentence used ban as an important verb.",
    "translation": "その英文では、ban が「禁止する、禁止」という意味の動詞として使われていた。"
  },
  {
    "rank": 760,
    "word": "prohibit",
    "meaning": "禁止する",
    "choices": [
      "禁止する",
      "のよさを認める、に感謝する",
      "扱う、論じる",
      "取り消す、中止する"
    ],
    "answer": 0,
    "example": "The sentence used prohibit as an important verb.",
    "translation": "その英文では、prohibit が「禁止する」という意味の動詞として使われていた。"
  },
  {
    "rank": 761,
    "word": "excellent",
    "meaning": "非常に優れた",
    "choices": [
      "致命的な、取り返しのつかない",
      "移動式の、流動的な",
      "非常に優れた",
      "根本的な、急進的な"
    ],
    "answer": 2,
    "example": "In the passage, something was described as excellent.",
    "translation": "その英文では、excellent が「非常に優れた」という意味の形容詞として使われていた。"
  },
  {
    "rank": 762,
    "word": "detect",
    "meaning": "検知する、見抜く",
    "choices": [
      "検知する、見抜く",
      "鎮圧する、抑える",
      "分けるinto、分裂する",
      "かき混ぜる、かき立てる"
    ],
    "answer": 0,
    "example": "The sentence used detect as an important verb.",
    "translation": "その英文では、detect が「検知する、見抜く」という意味の動詞として使われていた。"
  },
  {
    "rank": 763,
    "word": "expose",
    "meaning": "さらす、暴露する",
    "choices": [
      "検知する、見抜くケンチ",
      "鎮圧する、抑える",
      "延長する、広げる",
      "さらす、暴露する"
    ],
    "answer": 3,
    "example": "The sentence used expose as an important verb.",
    "translation": "その英文では、expose が「さらす、暴露する」という意味の動詞として使われていた。"
  },
  {
    "rank": 764,
    "word": "sensitive",
    "meaning": "敏感な、神経質な",
    "choices": [
      "より優れた、上位の",
      "教育の",
      "海の、海兵隊ヘイタイ",
      "敏感な、神経質な"
    ],
    "answer": 3,
    "example": "In the passage, something was described as sensitive.",
    "translation": "その英文では、sensitive が「敏感な、神経質な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 765,
    "word": "roughly",
    "meaning": "おおよそ、乱暴に",
    "choices": [
      "主として",
      "徹底的に、完全に",
      "ほとんど、実質的には",
      "おおよそ、乱暴に"
    ],
    "answer": 3,
    "example": "He answered roughly when the interviewer asked the question.",
    "translation": "その英文では、roughly が「おおよそ、乱暴に」という意味の副詞として使われていた。"
  },
  {
    "rank": 766,
    "word": "approximately",
    "meaning": "おおよそ、約",
    "choices": [
      "同様に、その上",
      "本当に",
      "主として",
      "おおよそ、約"
    ],
    "answer": 3,
    "example": "There were approximately 25 persons at the meeting.",
    "translation": "その英文では、approximately が「おおよそ、約」という意味の副詞として使われていた。"
  },
  {
    "rank": 767,
    "word": "nervous",
    "meaning": "神経の、神経質な",
    "choices": [
      "神経の、神経質な",
      "鋭い、急激な",
      "太りすぎの",
      "感謝している"
    ],
    "answer": 0,
    "example": "He was feeling nervous before the significant job interview.",
    "translation": "その英文では、nervous が「神経の、神経質な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 768,
    "word": "devote",
    "meaning": "充てる、ささげる",
    "choices": [
      "充てる、ささげる",
      "に値する",
      "備え付ける、身に付けさせるツ",
      "取り出す、抽出する"
    ],
    "answer": 0,
    "example": "The sentence used devote as an important verb.",
    "translation": "その英文では、devote が「充てる、ささげる」という意味の動詞として使われていた。"
  },
  {
    "rank": 769,
    "word": "procedure",
    "meaning": "手順、手続き",
    "choices": [
      "中毒者、be -ed中毒である",
      "細菌、バクテリア",
      "手順、手続き",
      "手がかりto"
    ],
    "answer": 2,
    "example": "The word procedure appeared as a key noun in today's passage.",
    "translation": "今日の英文では、procedure が重要な名詞として使われていた。"
  },
  {
    "rank": 770,
    "word": "sensory",
    "meaning": "感覚の",
    "choices": [
      "間違っている、偽の",
      "感覚の",
      "競争の、競争力がある",
      "壮大な、偉大な"
    ],
    "answer": 1,
    "example": "In the passage, something was described as sensory.",
    "translation": "その英文では、sensory が「感覚の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 771,
    "word": "data",
    "meaning": "情報",
    "choices": [
      "物理学",
      "特性、不動産",
      "酸、酸性の",
      "情報"
    ],
    "answer": 3,
    "example": "The word data appeared as a key noun in today's passage.",
    "translation": "今日の英文では、data が重要な名詞として使われていた。"
  },
  {
    "rank": 772,
    "word": "command",
    "meaning": "命令、運用力",
    "choices": [
      "仮説、前提",
      "正義、公正",
      "保管、貯蔵",
      "命令、運用力"
    ],
    "answer": 3,
    "example": "The word command appeared as a key noun in today's passage.",
    "translation": "今日の英文では、command が重要な名詞として使われていた。"
  },
  {
    "rank": 773,
    "word": "ideal",
    "meaning": "理想的な、非現実的な",
    "choices": [
      "理想的な、非現実的な",
      "薄い、細い",
      "敵意を持った、厳しい",
      "感謝している"
    ],
    "answer": 0,
    "example": "The park is an ideal place for families with small kids to visit.",
    "translation": "その英文では、ideal が「理想的な、非現実的な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 774,
    "word": "reproduce",
    "meaning": "再生する、繁殖させる",
    "choices": [
      "分けるinto、分裂する",
      "鎮圧する、抑える",
      "もたらす、提起する",
      "再生する、繁殖させる"
    ],
    "answer": 3,
    "example": "The sentence used reproduce as an important verb.",
    "translation": "その英文では、reproduce が「再生する、繁殖させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 775,
    "word": "impose",
    "meaning": "課す、押しつける",
    "choices": [
      "捕らえる、引き付ける",
      "課す、押しつける",
      "興奮させる",
      "に値する"
    ],
    "answer": 1,
    "example": "The sentence used impose as an important verb.",
    "translation": "その英文では、impose が「課す、押しつける」という意味の動詞として使われていた。"
  },
  {
    "rank": 776,
    "word": "violence",
    "meaning": "暴力、激しさ",
    "choices": [
      "～版、意見",
      "家庭、家の",
      "暴力、激しさ",
      "崇拝、礼拝"
    ],
    "answer": 2,
    "example": "The word violence appeared as a key noun in today's passage.",
    "translation": "今日の英文では、violence が重要な名詞として使われていた。"
  },
  {
    "rank": 777,
    "word": "mobile",
    "meaning": "移動式の、流動的な",
    "choices": [
      "前の",
      "移動式の、流動的な",
      "適切なトクテイヒトジョウキョウ",
      "全体的な、全体的に"
    ],
    "answer": 1,
    "example": "In the passage, something was described as mobile.",
    "translation": "その英文では、mobile が「移動式の、流動的な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 778,
    "word": "chip",
    "meaning": "薄切り、切れ端",
    "choices": [
      "独占、独占企業",
      "障害物、かたまり",
      "オーク",
      "薄切り、切れ端"
    ],
    "answer": 3,
    "example": "I truly love chocolate chip cookies.",
    "translation": "今日の英文では、chip が重要な名詞として使われていた。"
  },
  {
    "rank": 779,
    "word": "portion",
    "meaning": "部分、分け前",
    "choices": [
      "大学、研究所",
      "部分、分け前",
      "現象、非凡な物",
      "哺乳動物、哺乳類"
    ],
    "answer": 1,
    "example": "The word portion appeared as a key noun in today's passage.",
    "translation": "今日の英文では、portion が重要な名詞として使われていた。"
  },
  {
    "rank": 780,
    "word": "alter",
    "meaning": "変える、変わる",
    "choices": [
      "変える、変わる",
      "祝う、行う",
      "分割する、分配する",
      "落胆させる、妨害する"
    ],
    "answer": 0,
    "example": "The sentence used alter as an important verb.",
    "translation": "その英文では、alter が「変える、変わる」という意味の動詞として使われていた。"
  },
  {
    "rank": 781,
    "word": "alternative",
    "meaning": "代わり、選択肢",
    "choices": [
      "部分、分け前",
      "代わり、選択肢",
      "不思議、神秘",
      "物理学"
    ],
    "answer": 1,
    "example": "We had no alternative but to sell the home.",
    "translation": "今日の英文では、alternative が重要な名詞として使われていた。"
  },
  {
    "rank": 782,
    "word": "appreciate",
    "meaning": "のよさを認める、に感謝する",
    "choices": [
      "備え付ける、身に付けさせるツ",
      "のよさを認める、に感謝する",
      "つかむ、押収する",
      "充てる、ささげるto"
    ],
    "answer": 1,
    "example": "The sentence used appreciate as an important verb.",
    "translation": "その英文では、appreciate が「のよさを認める、に感謝する」という意味の動詞として使われていた。"
  },
  {
    "rank": 783,
    "word": "grateful",
    "meaning": "感謝している",
    "choices": [
      "感謝している",
      "都合のよい、便利な",
      "根本的な、急進的な",
      "教育の"
    ],
    "answer": 0,
    "example": "I am truly grateful that you offered to help me move home.",
    "translation": "その英文では、grateful が「感謝している」という意味の形容詞として使われていた。"
  },
  {
    "rank": 784,
    "word": "philosophy",
    "meaning": "哲学、基本理念",
    "choices": [
      "経路、チャンネル",
      "信仰、宗教",
      "哲学、基本理念",
      "命令、運用力"
    ],
    "answer": 2,
    "example": "The word philosophy appeared as a key noun in today's passage.",
    "translation": "今日の英文では、philosophy が重要な名詞として使われていた。"
  },
  {
    "rank": 785,
    "word": "pop",
    "meaning": "飛び出る、急に浮かぶ",
    "choices": [
      "飛び出る、急に浮かぶ",
      "専念〔集中〕するon、集中させるon",
      "繰り返す",
      "競争するwith、against"
    ],
    "answer": 0,
    "example": "The sentence used pop as an important verb.",
    "translation": "その英文では、pop が「飛び出る、急に浮かぶ」という意味の動詞として使われていた。"
  },
  {
    "rank": 786,
    "word": "domestic",
    "meaning": "国内の、家庭の",
    "choices": [
      "軍隊の、the軍隊",
      "国内の、家庭の",
      "激しい、凶暴な",
      "壮大な、偉大な"
    ],
    "answer": 1,
    "example": "Domestic tourists are still the main source of income for a number of areas of Japan.",
    "translation": "その英文では、domestic が「国内の、家庭の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 787,
    "word": "household",
    "meaning": "家庭、家の",
    "choices": [
      "家庭、家の",
      "放出",
      "[複] 抗生物質フク",
      "代わり、選択肢"
    ],
    "answer": 0,
    "example": "The word household appeared as a key noun in today's passage.",
    "translation": "今日の英文では、household が重要な名詞として使われていた。"
  },
  {
    "rank": 788,
    "word": "appliance",
    "meaning": "器具",
    "choices": [
      "犯罪者、犯罪の",
      "知恵",
      "器具",
      "範疇、部類"
    ],
    "answer": 2,
    "example": "The word appliance appeared as a key noun in today's passage.",
    "translation": "今日の英文では、appliance が重要な名詞として使われていた。"
  },
  {
    "rank": 789,
    "word": "refrigerator",
    "meaning": "冷蔵庫",
    "choices": [
      "冷蔵庫",
      "連続、順序",
      "放出",
      "大臣、牧師"
    ],
    "answer": 0,
    "example": "The word refrigerator appeared as a key noun in today's passage.",
    "translation": "今日の英文では、refrigerator が重要な名詞として使われていた。"
  },
  {
    "rank": 790,
    "word": "sort",
    "meaning": "種類、分類する",
    "choices": [
      "定義",
      "特徴",
      "省",
      "種類、分類する"
    ],
    "answer": 3,
    "example": "The word sort appeared as a key noun in today's passage.",
    "translation": "今日の英文では、sort が重要な名詞として使われていた。"
  },
  {
    "rank": 791,
    "word": "concrete",
    "meaning": "具体的な",
    "choices": [
      "親切な、役に立つ",
      "非常に優れた",
      "何気ない、形式ばらない、気楽な",
      "具体的な"
    ],
    "answer": 3,
    "example": "In the passage, something was described as concrete.",
    "translation": "その英文では、concrete が「具体的な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 792,
    "word": "category",
    "meaning": "範疇、部類",
    "choices": [
      "バレエ",
      "境界、通例-ries限界",
      "範疇、部類",
      "器具デンキ"
    ],
    "answer": 2,
    "example": "The word category appeared as a key noun in today's passage.",
    "translation": "今日の英文では、category が重要な名詞として使われていた。"
  },
  {
    "rank": 793,
    "word": "stuff",
    "meaning": "物、材料",
    "choices": [
      "競争相手、に匹敵する",
      "物、材料",
      "散らかっている状態",
      "偏見、先入観against"
    ],
    "answer": 1,
    "example": "The word stuff appeared as a key noun in today's passage.",
    "translation": "今日の英文では、stuff が重要な名詞として使われていた。"
  },
  {
    "rank": 794,
    "word": "stimulate",
    "meaning": "刺激する、活気づける",
    "choices": [
      "再生する、繁殖させる",
      "刺激する、活気づける",
      "失望させる",
      "扱う、論じる"
    ],
    "answer": 1,
    "example": "The sentence used stimulate as an important verb.",
    "translation": "その英文では、stimulate が「刺激する、活気づける」という意味の動詞として使われていた。"
  },
  {
    "rank": 795,
    "word": "stir",
    "meaning": "かき混ぜる、かき立てる",
    "choices": [
      "の手はずを整える、手配する",
      "回復〔修復〕させる〔する〕、戻す",
      "かき混ぜる、かき立てる",
      "延長する、広げる"
    ],
    "answer": 2,
    "example": "It is a powerful movie that truly stirs the emotions.",
    "translation": "その英文では、stir が「かき混ぜる、かき立てる」という意味の動詞として使われていた。"
  },
  {
    "rank": 796,
    "word": "goods",
    "meaning": "商品、物品",
    "choices": [
      "条約",
      "格子、碁盤目",
      "要素、元素",
      "商品、物品"
    ],
    "answer": 3,
    "example": "The word goods appeared as a key noun in today's passage.",
    "translation": "今日の英文では、goods が重要な名詞として使われていた。"
  },
  {
    "rank": 797,
    "word": "swallow",
    "meaning": "飲み込む",
    "choices": [
      "確信〔納得〕させる",
      "隠す、仮面",
      "飲み込む",
      "習得する、手に入れる"
    ],
    "answer": 2,
    "example": "The sentence used swallow as an important verb.",
    "translation": "その英文では、swallow が「飲み込む」という意味の動詞として使われていた。"
  },
  {
    "rank": 798,
    "word": "possession",
    "meaning": "所有",
    "choices": [
      "文明",
      "哺乳動物、哺乳類",
      "恐れ、目覚まし時計",
      "所有"
    ],
    "answer": 3,
    "example": "The word possession appeared as a key noun in today's passage.",
    "translation": "今日の英文では、possession が重要な名詞として使われていた。"
  },
  {
    "rank": 799,
    "word": "whereas",
    "meaning": "一方で、…だけれども",
    "choices": [
      "…する時はいつも、いつ…しようとも",
      "…するところはどこでも、どこに〔へ〕…しようとも",
      "nor＋助動詞〔be動詞〕＋SSもまた…ない",
      "一方で、…だけれども"
    ],
    "answer": 3,
    "example": "The word whereas appeared in today's lesson.",
    "translation": "その英文では、whereas が「一方で、…だけれども」の意味で使われていた。"
  },
  {
    "rank": 800,
    "word": "whatever",
    "meaning": "…することは何でも、何が〔何を〕…しようとも",
    "choices": [
      "句、言い回し",
      "延期する",
      "土、土地",
      "…することは何でも、何が〔何を〕…しようとも"
    ],
    "answer": 3,
    "example": "You may do whatever you want.",
    "translation": "その英文では、whatever が「…することは何でも、何が〔何を〕…しようとも」の意味で使われていた。"
  },
  {
    "rank": 801,
    "word": "nowadays",
    "meaning": "この頃、最近では",
    "choices": [
      "まったく、まったくその通りだ",
      "この頃、最近では",
      "ほとんど、主に",
      "永久に、常にツネ"
    ],
    "answer": 1,
    "example": "Nowadays, many students watch lessons on their phones.",
    "translation": "最近では、多くの生徒がスマホで授業動画を見る。"
  },
  {
    "rank": 802,
    "word": "lately",
    "meaning": "最近、近頃",
    "choices": [
      "いくぶん",
      "かろうじて",
      "最近、近頃",
      "どこか他の所でホカ"
    ],
    "answer": 2,
    "example": "Nowadays, many students watch lessons on their phones.",
    "translation": "最近では、多くの生徒がスマホで授業動画を見る。"
  },
  {
    "rank": 803,
    "word": "architecture",
    "meaning": "建築、建築様式",
    "choices": [
      "論文、命題",
      "食欲、欲求for",
      "建築、建築様式",
      "専門知識、専門的意見"
    ],
    "answer": 2,
    "example": "The architecture of London is a mix of a number of different styles.",
    "translation": "今日の英文では、architecture が重要な名詞として使われていた。"
  },
  {
    "rank": 804,
    "word": "complicated",
    "meaning": "複雑な",
    "choices": [
      "複雑な",
      "疑わしい、疑っているof、about",
      "怒って",
      "実際の、現実の"
    ],
    "answer": 0,
    "example": "It is a truly complicated problem that will take a long time to solve.",
    "translation": "その英文では、complicated が「複雑な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 805,
    "word": "facility",
    "meaning": "施設、機能",
    "choices": [
      "小屋、船室",
      "大学、研究所",
      "肥料",
      "施設、機能"
    ],
    "answer": 3,
    "example": "The word facility appeared as a key noun in today's passage.",
    "translation": "今日の英文では、facility が重要な名詞として使われていた。"
  },
  {
    "rank": 806,
    "word": "locate",
    "meaning": "be －d位置する、探し出す",
    "choices": [
      "もたらす、提起する",
      "be －d位置する、探し出す",
      "分配する、be －d分布している",
      "くみ上げる、注入する"
    ],
    "answer": 1,
    "example": "The sentence used locate as an important verb.",
    "translation": "その英文では、locate が「be －d位置する、探し出す」という意味の動詞として使われていた。"
  },
  {
    "rank": 807,
    "word": "bar",
    "meaning": "棒、酒場",
    "choices": [
      "割合、比例",
      "きずな、債券",
      "棒、酒場",
      "基礎、設立"
    ],
    "answer": 2,
    "example": "The word bar appeared as a key noun in today's passage.",
    "translation": "今日の英文では、bar が重要な名詞として使われていた。"
  },
  {
    "rank": 808,
    "word": "guest",
    "meaning": "招待客、宿泊客",
    "choices": [
      "火山",
      "予言〔予測〕",
      "招待客、宿泊客",
      "特性、不動産"
    ],
    "answer": 2,
    "example": "In the story, the guest played an important role.",
    "translation": "今日の英文では、guest が重要な名詞として使われていた。"
  },
  {
    "rank": 809,
    "word": "strategy",
    "meaning": "戦略、方策",
    "choices": [
      "戦略、方策",
      "製造業者〔メーカー〕",
      "財産、地所、所有地",
      "冷蔵庫"
    ],
    "answer": 0,
    "example": "The word strategy appeared as a key noun in today's passage.",
    "translation": "今日の英文では、strategy が重要な名詞として使われていた。"
  },
  {
    "rank": 810,
    "word": "acquire",
    "meaning": "習得する、手に入れる",
    "choices": [
      "習得する、手に入れる",
      "注射〔注入〕する、に～を注射するwithヒトチュウシャ",
      "つかむ、すばやく摂るト",
      "強調する"
    ],
    "answer": 0,
    "example": "The sentence used acquire as an important verb.",
    "translation": "その英文では、acquire が「習得する、手に入れる」という意味の動詞として使われていた。"
  },
  {
    "rank": 811,
    "word": "truly",
    "meaning": "本当に",
    "choices": [
      "本当に",
      "おおよそ、乱暴に",
      "わずかに",
      "ほとんど、主に"
    ],
    "answer": 0,
    "example": "I truly think that we ought to move home.",
    "translation": "その英文では、truly が「本当に」という意味の副詞として使われていた。"
  },
  {
    "rank": 812,
    "word": "eliminate",
    "meaning": "取り除く",
    "choices": [
      "取り除く",
      "に値する",
      "説得するコトバ",
      "充てる、ささげるto"
    ],
    "answer": 0,
    "example": "The sentence used eliminate as an important verb.",
    "translation": "その英文では、eliminate が「取り除く」という意味の動詞として使われていた。"
  },
  {
    "rank": 813,
    "word": "react",
    "meaning": "～に反応する",
    "choices": [
      "区別する",
      "競争するwith、against",
      "～に反応する",
      "退職〔引退〕するfromテイネン"
    ],
    "answer": 2,
    "example": "He often says strange things just to see how persons react.",
    "translation": "その英文では、react が「～に反応する」という意味の動詞として使われていた。"
  },
  {
    "rank": 814,
    "word": "adjust",
    "meaning": "適合させる、調節する",
    "choices": [
      "に値する",
      "発表する",
      "に出くわす、に直面する",
      "適合させる、調節する"
    ],
    "answer": 3,
    "example": "The sentence used adjust as an important verb.",
    "translation": "その英文では、adjust が「適合させる、調節する」という意味の動詞として使われていた。"
  },
  {
    "rank": 815,
    "word": "monopoly",
    "meaning": "独占、独占企業",
    "choices": [
      "障害物、かたまり",
      "放出",
      "独占、独占企業",
      "奴隷、～にとりつかれた人to"
    ],
    "answer": 2,
    "example": "The word monopoly appeared as a key noun in today's passage.",
    "translation": "今日の英文では、monopoly が重要な名詞として使われていた。"
  },
  {
    "rank": 816,
    "word": "exhaust",
    "meaning": "疲れ果てさせる、使い果たす",
    "choices": [
      "許可する",
      "配達する、行う",
      "疲れ果てさせる、使い果たす",
      "be －d位置する、探し出す"
    ],
    "answer": 2,
    "example": "The sentence used exhaust as an important verb.",
    "translation": "その英文では、exhaust が「疲れ果てさせる、使い果たす」という意味の動詞として使われていた。"
  },
  {
    "rank": 817,
    "word": "capture",
    "meaning": "捕らえる、引き付ける",
    "choices": [
      "改革〔改善〕する、改革",
      "延期する",
      "せき立てる、主張する",
      "捕らえる、引き付ける"
    ],
    "answer": 3,
    "example": "The sentence used capture as an important verb.",
    "translation": "その英文では、capture が「捕らえる、引き付ける」という意味の動詞として使われていた。"
  },
  {
    "rank": 818,
    "word": "handle",
    "meaning": "扱う、論じる",
    "choices": [
      "追い求める、追跡する",
      "扱う、論じる",
      "侮辱する、侮辱to",
      "遅らせる、遅延"
    ],
    "answer": 1,
    "example": "The sentence used handle as an important verb.",
    "translation": "その英文では、handle が「扱う、論じる」という意味の動詞として使われていた。"
  },
  {
    "rank": 819,
    "word": "furthermore",
    "meaning": "さらに",
    "choices": [
      "この頃、最近では",
      "定期的に、いつも休まずにヤス",
      "さらに",
      "本当に"
    ],
    "answer": 2,
    "example": "He answered furthermore when the interviewer asked the question.",
    "translation": "その英文では、furthermore が「さらに」という意味の副詞として使われていた。"
  },
  {
    "rank": 820,
    "word": "tail",
    "meaning": "しっぽ、後部",
    "choices": [
      "しっぽ、後部",
      "卒業",
      "器具デンキ",
      "家庭、家の"
    ],
    "answer": 0,
    "example": "The word tail appeared as a key noun in today's passage.",
    "translation": "今日の英文では、tail が重要な名詞として使われていた。"
  },
  {
    "rank": 821,
    "word": "capital",
    "meaning": "資本、首都",
    "choices": [
      "～版、意見",
      "資本、首都",
      "戸棚、the C-内閣",
      "目的、目指す"
    ],
    "answer": 1,
    "example": "The word capital appeared as a key noun in today's passage.",
    "translation": "今日の英文では、capital が重要な名詞として使われていた。"
  },
  {
    "rank": 822,
    "word": "stock",
    "meaning": "株式、蓄え",
    "choices": [
      "意図",
      "株式、蓄え",
      "快適さ、慰め",
      "冒険"
    ],
    "answer": 1,
    "example": "The word stock appeared as a key noun in today's passage.",
    "translation": "今日の英文では、stock が重要な名詞として使われていた。"
  },
  {
    "rank": 823,
    "word": "whenever",
    "meaning": "…する時はいつも、いつ…しようとも",
    "choices": [
      "…するところはどこでも、どこに〔へ〕…しようとも",
      "一方で、…だけれども",
      "nor＋助動詞〔be動詞〕＋SSもまた…ない",
      "…する時はいつも、いつ…しようとも"
    ],
    "answer": 3,
    "example": "The word whenever appeared in today's lesson.",
    "translation": "その英文では、whenever が「…する時はいつも、いつ…しようとも」の意味で使われていた。"
  },
  {
    "rank": 824,
    "word": "wherever",
    "meaning": "…するところはどこでも、どこに〔へ〕…しようとも",
    "choices": [
      "一方で、…だけれども",
      "…するところはどこでも、どこに〔へ〕…しようとも",
      "…する時はいつも、いつ…しようとも",
      "nor＋助動詞〔be動詞〕＋SSもまた…ない"
    ],
    "answer": 1,
    "example": "We may go wherever you would like to go.",
    "translation": "その英文では、wherever が「…するところはどこでも、どこに〔へ〕…しようとも」の意味で使われていた。"
  },
  {
    "rank": 825,
    "word": "relative",
    "meaning": "相対的な、関係のある",
    "choices": [
      "罪悪感を覚えて、～の罪を犯したツミオカ",
      "適切なfor",
      "相対的な、関係のある",
      "典型的な、代表する"
    ],
    "answer": 2,
    "example": "In the passage, something was described as relative.",
    "translation": "その英文では、relative が「相対的な、関係のある」という意味の形容詞として使われていた。"
  },
  {
    "rank": 826,
    "word": "graduation",
    "meaning": "卒業",
    "choices": [
      "戸棚、クローゼット",
      "目的、目指す",
      "卒業",
      "枠、骨組み"
    ],
    "answer": 2,
    "example": "The word graduation appeared as a key noun in today's passage.",
    "translation": "今日の英文では、graduation が重要な名詞として使われていた。"
  },
  {
    "rank": 827,
    "word": "absolutely",
    "meaning": "まったく、まったくその通りだ",
    "choices": [
      "おおよそ、乱暴に",
      "主として",
      "この頃、最近では",
      "まったく、まったくその通りだ"
    ],
    "answer": 3,
    "example": "He answered absolutely when the interviewer asked the question.",
    "translation": "その英文では、absolutely が「まったく、まったくその通りだ」という意味の副詞として使われていた。"
  },
  {
    "rank": 828,
    "word": "disappoint",
    "meaning": "失望させる",
    "choices": [
      "保証する、保証",
      "課す、押しつける",
      "隠す、仮面",
      "失望させる"
    ],
    "answer": 3,
    "example": "The sentence used disappoint as an important verb.",
    "translation": "その英文では、disappoint が「失望させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 829,
    "word": "recession",
    "meaning": "不況",
    "choices": [
      "不況",
      "交流、相互作用",
      "情報、データ",
      "病気"
    ],
    "answer": 0,
    "example": "The country is entering a recession due to low spending by the persons.",
    "translation": "今日の英文では、recession が重要な名詞として使われていた。"
  },
  {
    "rank": 830,
    "word": "suppress",
    "meaning": "鎮圧する、抑える",
    "choices": [
      "落胆させる、妨害する",
      "鎮圧する、抑える",
      "退ける、解雇する",
      "そらす"
    ],
    "answer": 1,
    "example": "The sentence used suppress as an important verb.",
    "translation": "その英文では、suppress が「鎮圧する、抑える」という意味の動詞として使われていた。"
  },
  {
    "rank": 831,
    "word": "saying",
    "meaning": "ことわざ",
    "choices": [
      "ことわざ",
      "物質、本質",
      "部分、分け前",
      "地震"
    ],
    "answer": 0,
    "example": "The word saying appeared as a key noun in today's passage.",
    "translation": "今日の英文では、saying が重要な名詞として使われていた。"
  },
  {
    "rank": 832,
    "word": "translate",
    "meaning": "翻訳するA into B、なる",
    "choices": [
      "予約する、蓄え",
      "翻訳するA into B、なる",
      "にあいさつをする、出迎える",
      "飲み込む、ツバメ"
    ],
    "answer": 1,
    "example": "The sentence used translate as an important verb.",
    "translation": "その英文では、translate が「翻訳するA into B、なる」という意味の動詞として使われていた。"
  },
  {
    "rank": 833,
    "word": "interpret",
    "meaning": "解釈する、通訳する",
    "choices": [
      "配達する、行う",
      "取り除く、がなくなってケイ",
      "解釈する、通訳する",
      "に出くわす、に直面する"
    ],
    "answer": 2,
    "example": "The sentence used interpret as an important verb.",
    "translation": "その英文では、interpret が「解釈する、通訳する」という意味の動詞として使われていた。"
  },
  {
    "rank": 834,
    "word": "laugh",
    "meaning": "笑うat",
    "choices": [
      "専念〔集中〕するon、集中させるon",
      "笑うat",
      "滑る、間違い",
      "急いで行く"
    ],
    "answer": 1,
    "example": "He always makes persons laugh with his funny stories.",
    "translation": "その英文では、laugh が「笑うat」という意味の動詞として使われていた。"
  },
  {
    "rank": 835,
    "word": "gentle",
    "meaning": "優しい、穏やかな、ゆるやかな",
    "choices": [
      "全体的な、全体的に",
      "適切な、正しい",
      "視覚の、目に見える",
      "優しい、穏やかな、ゆるやかな"
    ],
    "answer": 3,
    "example": "In the passage, something was described as gentle.",
    "translation": "その英文では、gentle が「優しい、穏やかな、ゆるやかな」という意味の形容詞として使われていた。"
  },
  {
    "rank": 836,
    "word": "steep",
    "meaning": "急勾配の、急激な",
    "choices": [
      "礼儀正しい、丁重な",
      "基本的な、必須のto",
      "適切なトクテイヒトジョウキョウ",
      "急勾配の、急激な"
    ],
    "answer": 3,
    "example": "In the passage, something was described as steep.",
    "translation": "その英文では、steep が「急勾配の、急激な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 837,
    "word": "polite",
    "meaning": "礼儀正しい、丁重な",
    "choices": [
      "礼儀正しい、丁重な",
      "正確な、まさにその",
      "親切な、役に立つ",
      "有機の、器官の"
    ],
    "answer": 0,
    "example": "He is always so polite to elderly persons.",
    "translation": "その英文では、polite が「礼儀正しい、丁重な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 838,
    "word": "generous",
    "meaning": "寛大な、気前のよい",
    "choices": [
      "寛大な、気前のよい",
      "まれな、珍しい",
      "裕福な、豊富な",
      "実際の、現実の"
    ],
    "answer": 0,
    "example": "In the passage, something was described as generous.",
    "translation": "その英文では、generous が「寛大な、気前のよい」という意味の形容詞として使われていた。"
  },
  {
    "rank": 839,
    "word": "unusual",
    "meaning": "普通でない",
    "choices": [
      "教育の",
      "普通でない",
      "非常に優れた",
      "裕福な、豊富な"
    ],
    "answer": 1,
    "example": "In the passage, something was described as unusual.",
    "translation": "その英文では、unusual が「普通でない」という意味の形容詞として使われていた。"
  },
  {
    "rank": 840,
    "word": "foreigner",
    "meaning": "外国人、よそ者",
    "choices": [
      "手順、手続き",
      "外国人、よそ者",
      "省",
      "不思議、神秘"
    ],
    "answer": 1,
    "example": "There are so a number of foreigners in Tokyo now.",
    "translation": "今日の英文では、foreigner が重要な名詞として使われていた。"
  },
  {
    "rank": 841,
    "word": "border",
    "meaning": "境界、国境",
    "choices": [
      "毒",
      "文明",
      "不況",
      "境界、国境"
    ],
    "answer": 3,
    "example": "The word border appeared as a key noun in today's passage.",
    "translation": "今日の英文では、border が重要な名詞として使われていた。"
  },
  {
    "rank": 842,
    "word": "boundary",
    "meaning": "境界、通例-ries限界",
    "choices": [
      "境界、通例-ries限界",
      "［複］指示、使用説明書",
      "バレエ",
      "経路、チャンネル"
    ],
    "answer": 0,
    "example": "The word boundary appeared as a key noun in today's passage.",
    "translation": "今日の英文では、boundary が重要な名詞として使われていた。"
  },
  {
    "rank": 843,
    "word": "grand",
    "meaning": "壮大な、偉大な",
    "choices": [
      "有機の、器官の",
      "予測できない",
      "壮大な、偉大な",
      "感謝している"
    ],
    "answer": 2,
    "example": "It was a grand event and a number of persons took part in it.",
    "translation": "その英文では、grand が「壮大な、偉大な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 844,
    "word": "stranger",
    "meaning": "知らない人、未経験者",
    "choices": [
      "雑誌、日誌",
      "食欲、欲求for",
      "知らない人、未経験者",
      "句、言い回し"
    ],
    "answer": 2,
    "example": "The word stranger appeared as a key noun in today's passage.",
    "translation": "今日の英文では、stranger が重要な名詞として使われていた。"
  },
  {
    "rank": 845,
    "word": "alien",
    "meaning": "異質な、外国の",
    "choices": [
      "非常に優れた",
      "異質な、外国の",
      "根本的な、急進的な",
      "好奇心の強いabout、奇妙な"
    ],
    "answer": 1,
    "example": "In the passage, something was described as alien.",
    "translation": "その英文では、alien が「異質な、外国の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 846,
    "word": "casual",
    "meaning": "何気ない、形式ばらない、気楽な",
    "choices": [
      "海の、海兵隊ヘイタイ",
      "何気ない、形式ばらない、気楽な",
      "疑わしい、疑っているof、about",
      "感情的な"
    ],
    "answer": 1,
    "example": "In the passage, something was described as casual.",
    "translation": "その英文では、casual が「何気ない、形式ばらない、気楽な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 847,
    "word": "ridiculous",
    "meaning": "ばかげた",
    "choices": [
      "ばかげた",
      "罪悪感を覚えて、～の罪を犯したツミオカ",
      "礼儀正しい、丁重な",
      "教育の"
    ],
    "answer": 0,
    "example": "In the passage, something was described as ridiculous.",
    "translation": "その英文では、ridiculous が「ばかげた」という意味の形容詞として使われていた。"
  },
  {
    "rank": 848,
    "word": "axis",
    "meaning": "軸",
    "choices": [
      "戦略、方策",
      "棒、酒場",
      "軸",
      "知らない人、未経験者"
    ],
    "answer": 2,
    "example": "The word axis appeared as a key noun in today's passage.",
    "translation": "今日の英文では、axis が重要な名詞として使われていた。"
  },
  {
    "rank": 849,
    "word": "legislation",
    "meaning": "法律、立法",
    "choices": [
      "割合、比例",
      "症状、兆候",
      "法律、立法",
      "正義、公正"
    ],
    "answer": 2,
    "example": "The word legislation appeared as a key noun in today's passage.",
    "translation": "今日の英文では、legislation が重要な名詞として使われていた。"
  },
  {
    "rank": 850,
    "word": "council",
    "meaning": "議会、会議",
    "choices": [
      "議会、会議",
      "～に対する障害to",
      "商品、物品",
      "機会、行事"
    ],
    "answer": 0,
    "example": "The council was discussed in today's news report.",
    "translation": "今日の英文では、council が重要な名詞として使われていた。"
  },
  {
    "rank": 851,
    "word": "parliament",
    "meaning": "議会、国会",
    "choices": [
      "議会、国会",
      "空間、小室、部屋",
      "喉ノド",
      "作り話、小説"
    ],
    "answer": 0,
    "example": "The parliament was discussed in today's news report.",
    "translation": "今日の英文では、parliament が重要な名詞として使われていた。"
  },
  {
    "rank": 852,
    "word": "justice",
    "meaning": "正義、公正",
    "choices": [
      "正義、公正",
      "経路、チャンネル",
      "性",
      "哺乳動物、哺乳類"
    ],
    "answer": 0,
    "example": "The word justice appeared as a key noun in today's passage.",
    "translation": "今日の英文では、justice が重要な名詞として使われていた。"
  },
  {
    "rank": 853,
    "word": "contract",
    "meaning": "契約、契約する",
    "choices": [
      "リーダーシップ、リーダーの地位",
      "契約、契約する",
      "健康管理、医療",
      "可能性"
    ],
    "answer": 1,
    "example": "We finally signed the contract for our new home.",
    "translation": "今日の英文では、contract が重要な名詞として使われていた。"
  },
  {
    "rank": 854,
    "word": "treaty",
    "meaning": "条約",
    "choices": [
      "特徴",
      "条約",
      "肝臓",
      "関係"
    ],
    "answer": 1,
    "example": "The word treaty appeared as a key noun in today's passage.",
    "translation": "今日の英文では、treaty が重要な名詞として使われていた。"
  },
  {
    "rank": 855,
    "word": "court",
    "meaning": "法廷、裁判所〔官〕",
    "choices": [
      "ダース〔12個〕、10あまり",
      "法廷、裁判所〔官〕",
      "化粧、構造",
      "保管、貯蔵"
    ],
    "answer": 1,
    "example": "The word court appeared as a key noun in today's passage.",
    "translation": "今日の英文では、court が重要な名詞として使われていた。"
  },
  {
    "rank": 856,
    "word": "criminal",
    "meaning": "犯罪者、犯罪の",
    "choices": [
      "食欲、欲求for",
      "霊長類の動物",
      "トン、多量",
      "犯罪者、犯罪の"
    ],
    "answer": 3,
    "example": "The word criminal appeared as a key noun in today's passage.",
    "translation": "今日の英文では、criminal が重要な名詞として使われていた。"
  },
  {
    "rank": 857,
    "word": "guilty",
    "meaning": "罪悪感を覚えて、～の罪を犯した",
    "choices": [
      "実際の、現実の",
      "罪悪感を覚えて、～の罪を犯した",
      "裕福な、豊富な",
      "かなりの"
    ],
    "answer": 1,
    "example": "In the passage, something was described as guilty.",
    "translation": "その英文では、guilty が「罪悪感を覚えて、～の罪を犯した」という意味の形容詞として使われていた。"
  },
  {
    "rank": 858,
    "word": "theft",
    "meaning": "窃盗",
    "choices": [
      "物質、本質",
      "窃盗",
      "規則、規制",
      "手順、手続き"
    ],
    "answer": 1,
    "example": "The word theft appeared as a key noun in today's passage.",
    "translation": "今日の英文では、theft が重要な名詞として使われていた。"
  },
  {
    "rank": 859,
    "word": "murder",
    "meaning": "殺人",
    "choices": [
      "すき間、空白",
      "殺人",
      "利用できること、入手可能性",
      "点、場所"
    ],
    "answer": 1,
    "example": "The word murder appeared as a key noun in today's passage.",
    "translation": "今日の英文では、murder が重要な名詞として使われていた。"
  },
  {
    "rank": 860,
    "word": "unreliable",
    "meaning": "信頼できない",
    "choices": [
      "痛い、ひりひりする",
      "信頼できない",
      "多数の",
      "移動式の、流動的な"
    ],
    "answer": 1,
    "example": "Don't ask him to do it as he is truly unreliable.",
    "translation": "その英文では、unreliable が「信頼できない」という意味の形容詞として使われていた。"
  },
  {
    "rank": 861,
    "word": "unstable",
    "meaning": "不安定な",
    "choices": [
      "不安定な",
      "かなりの",
      "民族の、民族的な",
      "不足して、乏しい"
    ],
    "answer": 0,
    "example": "The company is now secure after several difficult years.",
    "translation": "その会社は数年の苦しい時期を経て、今は安定している。"
  },
  {
    "rank": 862,
    "word": "unpredictable",
    "meaning": "予測できない",
    "choices": [
      "混成の、混成物",
      "ひどい、恐ろしい",
      "予測できない",
      "突然の"
    ],
    "answer": 2,
    "example": "In the passage, something was described as unpredictable.",
    "translation": "その英文では、unpredictable が「予測できない」という意味の形容詞として使われていた。"
  },
  {
    "rank": 863,
    "word": "confidence",
    "meaning": "自信、信頼",
    "choices": [
      "空間、小室、部屋",
      "自信、信頼",
      "条約",
      "オーク"
    ],
    "answer": 1,
    "example": "The word confidence appeared as a key noun in today's passage.",
    "translation": "今日の英文では、confidence が重要な名詞として使われていた。"
  },
  {
    "rank": 864,
    "word": "odd",
    "meaning": "奇妙な、臨時の",
    "choices": [
      "奇妙な、臨時の",
      "具体的な、コンクリート",
      "根本的な、急進的な",
      "普通でない"
    ],
    "answer": 0,
    "example": "This weather is truly odd as it is snowing in May.",
    "translation": "その英文では、odd が「奇妙な、臨時の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 865,
    "word": "fate",
    "meaning": "運命",
    "choices": [
      "空間、小室、部屋",
      "経路、チャンネル",
      "散らかっている状態",
      "運命"
    ],
    "answer": 3,
    "example": "The word fate appeared as a key noun in today's passage.",
    "translation": "今日の英文では、fate が重要な名詞として使われていた。"
  },
  {
    "rank": 866,
    "word": "fatal",
    "meaning": "致命的な、取り返しのつかない",
    "choices": [
      "致命的な、取り返しのつかない",
      "安全な、安定した",
      "混成の、混成物",
      "独立した、関係がないカンケイ"
    ],
    "answer": 0,
    "example": "There was a fatal accident on the motorway and three persons were killed.",
    "translation": "その英文では、fatal が「致命的な、取り返しのつかない」という意味の形容詞として使われていた。"
  },
  {
    "rank": 867,
    "word": "visible",
    "meaning": "見える",
    "choices": [
      "独立した、関係がないカンケイ",
      "関連があるto、適切な",
      "何気ない、形式ばらない、気楽な",
      "見える"
    ],
    "answer": 3,
    "example": "In the passage, something was described as visible.",
    "translation": "その英文では、visible が「見える」という意味の形容詞として使われていた。"
  },
  {
    "rank": 868,
    "word": "series",
    "meaning": "連続、シリーズもの",
    "choices": [
      "連続、シリーズもの",
      "物理学",
      "食料雑貨店、-ies食料雑貨",
      "商品、物品"
    ],
    "answer": 0,
    "example": "The word series appeared as a key noun in today's passage.",
    "translation": "今日の英文では、series が重要な名詞として使われていた。"
  },
  {
    "rank": 869,
    "word": "sequence",
    "meaning": "連続、順序",
    "choices": [
      "召使い",
      "連続、順序",
      "補足、栄養補助食品",
      "力学、機械工学"
    ],
    "answer": 1,
    "example": "The word sequence appeared as a key noun in today's passage.",
    "translation": "今日の英文では、sequence が重要な名詞として使われていた。"
  },
  {
    "rank": 870,
    "word": "version",
    "meaning": "～版、意見",
    "choices": [
      "～版、意見",
      "恐れ、目覚まし時計",
      "自信、信頼",
      "ダース〔12個〕、10あまり"
    ],
    "answer": 0,
    "example": "The word version appeared as a key noun in today's passage.",
    "translation": "今日の英文では、version が重要な名詞として使われていた。"
  },
  {
    "rank": 871,
    "word": "makeup",
    "meaning": "化粧、構造",
    "choices": [
      "放射",
      "化粧、構造",
      "混合物、化合物",
      "知らない人、未経験者"
    ],
    "answer": 1,
    "example": "The word makeup appeared as a key noun in today's passage.",
    "translation": "今日の英文では、makeup が重要な名詞として使われていた。"
  },
  {
    "rank": 872,
    "word": "wisdom",
    "meaning": "知恵",
    "choices": [
      "連続、シリーズもの",
      "講義、講演",
      "知恵",
      "法律、立法"
    ],
    "answer": 2,
    "example": "Elderly persons are believed to have more wisdom.",
    "translation": "今日の英文では、wisdom が重要な名詞として使われていた。"
  },
  {
    "rank": 873,
    "word": "likelihood",
    "meaning": "可能性",
    "choices": [
      "トン、多量",
      "可能性",
      "性",
      "独占、独占企業"
    ],
    "answer": 1,
    "example": "The word likelihood appeared as a key noun in today's passage.",
    "translation": "今日の英文では、likelihood が重要な名詞として使われていた。"
  },
  {
    "rank": 874,
    "word": "likewise",
    "meaning": "同様に、その上",
    "choices": [
      "ほとんど、実質的には",
      "同様に、その上",
      "公式に、正式にコウシキ",
      "そうでなければ、他の点では"
    ],
    "answer": 1,
    "example": "I am going to wear a coat and you ought to do likewise.",
    "translation": "その英文では、likewise が「同様に、その上」という意味の副詞として使われていた。"
  },
  {
    "rank": 875,
    "word": "deserve",
    "meaning": "に値する",
    "choices": [
      "反映する、反射する",
      "に値する",
      "より重要である、に勝る",
      "鎮圧する、抑える"
    ],
    "answer": 1,
    "example": "The sentence used deserve as an important verb.",
    "translation": "その英文では、deserve が「に値する」という意味の動詞として使われていた。"
  },
  {
    "rank": 876,
    "word": "emotional",
    "meaning": "感情的な",
    "choices": [
      "鋭い、急激な",
      "排他的な、独占的な",
      "かなりの",
      "感情的な"
    ],
    "answer": 3,
    "example": "In the passage, something was described as emotional.",
    "translation": "その英文では、emotional が「感情的な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 877,
    "word": "expression",
    "meaning": "表現、表情",
    "choices": [
      "表現、表情",
      "保護",
      "肝臓",
      "話、物語"
    ],
    "answer": 0,
    "example": "The word expression appeared as a key noun in today's passage.",
    "translation": "今日の英文では、expression が重要な名詞として使われていた。"
  },
  {
    "rank": 878,
    "word": "welfare",
    "meaning": "福祉、幸福",
    "choices": [
      "福祉、幸福",
      "放射",
      "つながり、ネクタイ",
      "健康管理、医療"
    ],
    "answer": 0,
    "example": "We were worried about the welfare of the kids.",
    "translation": "今日の英文では、welfare が重要な名詞として使われていた。"
  },
  {
    "rank": 879,
    "word": "extend",
    "meaning": "延長する、広げる",
    "choices": [
      "そらす",
      "延長する、広げる",
      "犠牲にする、犠牲",
      "禁止する"
    ],
    "answer": 1,
    "example": "The sentence used extend as an important verb.",
    "translation": "その英文では、extend が「延長する、広げる」という意味の動詞として使われていた。"
  },
  {
    "rank": 880,
    "word": "repeat",
    "meaning": "繰り返す",
    "choices": [
      "抵抗する、我慢する",
      "現れる、明らかになる",
      "繰り返す",
      "衝突〔墜落〕する〔させる〕、衝突"
    ],
    "answer": 2,
    "example": "The sentence used repeat as an important verb.",
    "translation": "その英文では、repeat が「繰り返す」という意味の動詞として使われていた。"
  },
  {
    "rank": 881,
    "word": "dedicate",
    "meaning": "ささげる、＞dedicated",
    "choices": [
      "保護する、保つ",
      "予約する、蓄え",
      "be －d位置する、探し出す",
      "ささげる、＞dedicated"
    ],
    "answer": 3,
    "example": "The sentence used dedicate as an important verb.",
    "translation": "その英文では、dedicate が「ささげる、＞dedicated」という意味の動詞として使われていた。"
  },
  {
    "rank": 882,
    "word": "civilization",
    "meaning": "文明",
    "choices": [
      "化石",
      "絶滅",
      "文明",
      "固定観念"
    ],
    "answer": 2,
    "example": "I find the buildings of the ancient Egyptian civilization truly amazing.",
    "translation": "今日の英文では、civilization が重要な名詞として使われていた。"
  },
  {
    "rank": 883,
    "word": "educational",
    "meaning": "教育の",
    "choices": [
      "教育の",
      "感謝している",
      "無作為の、手当たり次第の",
      "普通の、ありふれた"
    ],
    "answer": 0,
    "example": "In the passage, something was described as educational.",
    "translation": "その英文では、educational が「教育の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 884,
    "word": "discipline",
    "meaning": "学問分野、規律",
    "choices": [
      "きずな、債券",
      "可能性",
      "法廷、裁判所〔官〕",
      "学問分野、規律"
    ],
    "answer": 3,
    "example": "The word discipline appeared as a key noun in today's passage.",
    "translation": "今日の英文では、discipline が重要な名詞として使われていた。"
  },
  {
    "rank": 885,
    "word": "gradually",
    "meaning": "徐々に",
    "choices": [
      "自由に",
      "前方〔先〕へ〔に〕、事前に",
      "徐々に",
      "さらに"
    ],
    "answer": 2,
    "example": "He answered gradually when the interviewer asked the question.",
    "translation": "その英文では、gradually が「徐々に」という意味の副詞として使われていた。"
  },
  {
    "rank": 886,
    "word": "teenager",
    "meaning": "10代の若者",
    "choices": [
      "殺人",
      "保護",
      "10代の若者",
      "学問分野、規律"
    ],
    "answer": 2,
    "example": "The word teenager appeared as a key noun in today's passage.",
    "translation": "今日の英文では、teenager が重要な名詞として使われていた。"
  },
  {
    "rank": 887,
    "word": "aging",
    "meaning": "老化、老朽",
    "choices": [
      "連続、順序",
      "老化、老朽",
      "交流、相互作用",
      "講義、講演"
    ],
    "answer": 1,
    "example": "The word aging appeared as a key noun in today's passage.",
    "translation": "今日の英文では、aging が重要な名詞として使われていた。"
  },
  {
    "rank": 888,
    "word": "substance",
    "meaning": "物質、本質",
    "choices": [
      "力学、機械工学",
      "変異、変化",
      "部分、分け前",
      "物質、本質"
    ],
    "answer": 3,
    "example": "The word substance appeared as a key noun in today's passage.",
    "translation": "今日の英文では、substance が重要な名詞として使われていた。"
  },
  {
    "rank": 889,
    "word": "discourage",
    "meaning": "落胆させる、妨害する",
    "choices": [
      "落胆させる、妨害する",
      "妨害する、動揺させる",
      "鎮圧する、抑える",
      "課す、押しつける"
    ],
    "answer": 0,
    "example": "The sentence used discourage as an important verb.",
    "translation": "その英文では、discourage が「落胆させる、妨害する」という意味の動詞として使われていた。"
  },
  {
    "rank": 890,
    "word": "foundation",
    "meaning": "基礎、設立",
    "choices": [
      "取引、交流",
      "貸し付け金、ローン",
      "関係",
      "基礎、設立"
    ],
    "answer": 3,
    "example": "The word foundation appeared as a key noun in today's passage.",
    "translation": "今日の英文では、foundation が重要な名詞として使われていた。"
  },
  {
    "rank": 891,
    "word": "infrastructure",
    "meaning": "インフラ、社会基盤施設",
    "choices": [
      "インフラ、社会基盤施設",
      "関係",
      "通例 the ～ウェブ、クモの巣ツウレイ",
      "返金、払い戻し、返金する"
    ],
    "answer": 0,
    "example": "The word infrastructure appeared as a key noun in today's passage.",
    "translation": "今日の英文では、infrastructure が重要な名詞として使われていた。"
  },
  {
    "rank": 892,
    "word": "lifetime",
    "meaning": "一生",
    "choices": [
      "一生",
      "実験室、研究所ケンキュウジョ",
      "特徴",
      "作り話、小説"
    ],
    "answer": 0,
    "example": "The word lifetime appeared as a key noun in today's passage.",
    "translation": "今日の英文では、lifetime が重要な名詞として使われていた。"
  },
  {
    "rank": 893,
    "word": "adventure",
    "meaning": "冒険",
    "choices": [
      "水素",
      "崇拝、礼拝",
      "議会、国会",
      "冒険"
    ],
    "answer": 3,
    "example": "The kids set off on an adventure in the woods.",
    "translation": "今日の英文では、adventure が重要な名詞として使われていた。"
  },
  {
    "rank": 894,
    "word": "relevant",
    "meaning": "関連がある、適切な",
    "choices": [
      "関連がある、適切な",
      "率直な",
      "都合のよい、便利な",
      "利益になる"
    ],
    "answer": 0,
    "example": "The teacher described the situation as relevant.",
    "translation": "その英文では、relevant が「関連がある、適切な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 895,
    "word": "prior",
    "meaning": "前の",
    "choices": [
      "神経の、神経質な",
      "主要な、最高位の",
      "前の",
      "感覚の"
    ],
    "answer": 2,
    "example": "In the passage, something was described as prior.",
    "translation": "その英文では、prior が「前の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 896,
    "word": "enhance",
    "meaning": "高める、向上させる",
    "choices": [
      "位置づける、階級",
      "に値する",
      "より重要である、に勝る",
      "高める、向上させる"
    ],
    "answer": 3,
    "example": "The sentence used enhance as an important verb.",
    "translation": "その英文では、enhance が「高める、向上させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 897,
    "word": "boost",
    "meaning": "高める、励まし",
    "choices": [
      "高める、励まし",
      "改革〔改善〕する、改革",
      "習得する、手に入れる",
      "困らせる、を戸惑わせる、難問"
    ],
    "answer": 0,
    "example": "The sentence used boost as an important verb.",
    "translation": "その英文では、boost が「高める、励まし」という意味の動詞として使われていた。"
  },
  {
    "rank": 898,
    "word": "prediction",
    "meaning": "予言〔予測〕",
    "choices": [
      "話、物語",
      "障害物、かたまり",
      "固定観念",
      "予言〔予測〕"
    ],
    "answer": 3,
    "example": "The word prediction appeared as a key noun in today's passage.",
    "translation": "今日の英文では、prediction が重要な名詞として使われていた。"
  },
  {
    "rank": 899,
    "word": "hypothesis",
    "meaning": "仮説、前提",
    "choices": [
      "現象、非凡な物",
      "ウイルス、病原体",
      "仮説、前提",
      "収穫、収穫期"
    ],
    "answer": 2,
    "example": "The word hypothesis appeared as a key noun in today's passage.",
    "translation": "今日の英文では、hypothesis が重要な名詞として使われていた。"
  },
  {
    "rank": 900,
    "word": "distinguish",
    "meaning": "区別する",
    "choices": [
      "区別する",
      "沈む、崩れ落ちる",
      "専念〔集中〕するon、集中させるon",
      "跳ぶ、跳び越える"
    ],
    "answer": 0,
    "example": "The sentence used distinguish as an important verb.",
    "translation": "その英文では、distinguish が「区別する」という意味の動詞として使われていた。"
  },
  {
    "rank": 901,
    "word": "distinct",
    "meaning": "まったく異なった、明瞭な",
    "choices": [
      "海の、海兵隊ヘイタイ",
      "正確な、精密な",
      "ばかげた",
      "まったく異なった、明瞭な"
    ],
    "answer": 3,
    "example": "The teacher described the situation as distinct.",
    "translation": "その英文では、distinct が「まったく異なった、明瞭な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 902,
    "word": "overall",
    "meaning": "全体的な、全体的に",
    "choices": [
      "全体的な、全体的に",
      "基本的な、必須のto",
      "致命的な、取り返しのつかない",
      "視覚の、目に見える"
    ],
    "answer": 0,
    "example": "In the passage, something was described as overall.",
    "translation": "その英文では、overall が「全体的な、全体的に」という意味の形容詞として使われていた。"
  },
  {
    "rank": 903,
    "word": "phrase",
    "meaning": "句、言い回し",
    "choices": [
      "軸",
      "市長",
      "句、言い回し",
      "犯罪者、犯罪の"
    ],
    "answer": 2,
    "example": "The word phrase appeared as a key noun in today's passage.",
    "translation": "今日の英文では、phrase が重要な名詞として使われていた。"
  },
  {
    "rank": 904,
    "word": "channel",
    "meaning": "経路、海峡",
    "choices": [
      "偏見、先入観against",
      "経路、海峡",
      "たくさん、十分",
      "その間"
    ],
    "answer": 1,
    "example": "The word channel appeared as a key noun in today's passage.",
    "translation": "今日の英文では、channel が重要な名詞として使われていた。"
  },
  {
    "rank": 905,
    "word": "skip",
    "meaning": "跳ね回る、省く",
    "choices": [
      "ちらりと見る",
      "おぼれ死ぬ、溺死させる",
      "跳ね回る、省く",
      "飛び出る、急に浮かぶ"
    ],
    "answer": 2,
    "example": "The sentence used skip as an important verb.",
    "translation": "その英文では、skip が「跳ね回る、省く」という意味の動詞として使われていた。"
  },
  {
    "rank": 906,
    "word": "ahead",
    "meaning": "前方〔先〕へ〔に〕、事前に",
    "choices": [
      "前方〔先〕へ〔に〕、事前に",
      "徐々に",
      "そうでなければ、他の点では",
      "ほとんど、実質的には"
    ],
    "answer": 0,
    "example": "You ought to look straight ahead when you drive a car.",
    "translation": "その英文では、ahead が「前方〔先〕へ〔に〕、事前に」という意味の副詞として使われていた。"
  },
  {
    "rank": 907,
    "word": "aloud",
    "meaning": "声に出して",
    "choices": [
      "さらに",
      "声に出して",
      "おおよそ、乱暴に",
      "部分的に、一部分"
    ],
    "answer": 1,
    "example": "He answered aloud when the interviewer asked the question.",
    "translation": "その英文では、aloud が「声に出して」という意味の副詞として使われていた。"
  },
  {
    "rank": 908,
    "word": "fundamental",
    "meaning": "基本的な、必須の",
    "choices": [
      "基本的な、必須の",
      "安全な、安定した",
      "ひどい、恐ろしい",
      "屋外のオクガイ"
    ],
    "answer": 0,
    "example": "In the passage, something was described as fundamental.",
    "translation": "その英文では、fundamental が「基本的な、必須の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 909,
    "word": "prime",
    "meaning": "最も重要な、根本的な",
    "choices": [
      "関連があるto、適切な",
      "普通の、ありふれた",
      "最も重要な、根本的な",
      "率直な"
    ],
    "answer": 2,
    "example": "In the passage, something was described as prime.",
    "translation": "その英文では、prime が「最も重要な、根本的な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 910,
    "word": "radical",
    "meaning": "根本的な、急進的な",
    "choices": [
      "怒って",
      "感覚の",
      "関連があるto、適切な",
      "根本的な、急進的な"
    ],
    "answer": 3,
    "example": "In the passage, something was described as radical.",
    "translation": "その英文では、radical が「根本的な、急進的な」という意味の形容詞として使われていた。"
  },
  {
    "rank": 911,
    "word": "virtually",
    "meaning": "ほとんど、実質的には",
    "choices": [
      "部分的に、一部分",
      "ほとんど、実質的には",
      "ひょっとすると、一体どうして",
      "そうでなければ、他の点では"
    ],
    "answer": 1,
    "example": "He answered virtually when the interviewer asked the question.",
    "translation": "その英文では、virtually が「ほとんど、実質的には」という意味の副詞として使われていた。"
  },
  {
    "rank": 912,
    "word": "mechanics",
    "meaning": "力学、機械工学",
    "choices": [
      "薄切り、切れ端",
      "不平、苦情クジョウ",
      "力学、機械工学",
      "筋、陰謀"
    ],
    "answer": 2,
    "example": "The word mechanics appeared as a key noun in today's passage.",
    "translation": "今日の英文では、mechanics が重要な名詞として使われていた。"
  },
  {
    "rank": 913,
    "word": "mechanism",
    "meaning": "仕組み、装置",
    "choices": [
      "専門知識、専門的意見",
      "省",
      "特徴",
      "仕組み、装置"
    ],
    "answer": 3,
    "example": "The word mechanism appeared as a key noun in today's passage.",
    "translation": "今日の英文では、mechanism が重要な名詞として使われていた。"
  },
  {
    "rank": 914,
    "word": "web",
    "meaning": "通例 the ～、クモの巣",
    "choices": [
      "知らない人、未経験者",
      "通例 the ～、クモの巣",
      "雑誌、日誌",
      "ウイルス、病原体"
    ],
    "answer": 1,
    "example": "In autumn you may see spider webs on the trees in the morning.",
    "translation": "今日の英文では、web が重要な名詞として使われていた。"
  },
  {
    "rank": 915,
    "word": "operate",
    "meaning": "操作する、動く",
    "choices": [
      "焼く、炒るマメイ",
      "定義する、明瞭に示す",
      "操作する、動く",
      "適合させるto、調節する"
    ],
    "answer": 2,
    "example": "The sentence used operate as an important verb.",
    "translation": "その英文では、operate が「操作する、動く」という意味の動詞として使われていた。"
  },
  {
    "rank": 916,
    "word": "basically",
    "meaning": "要するに、基本的には",
    "choices": [
      "要するに、基本的には",
      "主として",
      "徐々に",
      "正確に"
    ],
    "answer": 0,
    "example": "He answered basically when the interviewer asked the question.",
    "translation": "その英文では、basically が「要するに、基本的には」という意味の副詞として使われていた。"
  },
  {
    "rank": 917,
    "word": "intellectual",
    "meaning": "知的な、知識人",
    "choices": [
      "信頼できない",
      "あいまいな",
      "知的な、知識人",
      "まれな、珍しい"
    ],
    "answer": 2,
    "example": "In the passage, something was described as intellectual.",
    "translation": "その英文では、intellectual が「知的な、知識人」という意味の形容詞として使われていた。"
  },
  {
    "rank": 918,
    "word": "literacy",
    "meaning": "読み書きの能力、教養のあること",
    "choices": [
      "読み書きの能力、教養のあること",
      "認識、知覚",
      "財産、地所、所有地",
      "可能性"
    ],
    "answer": 0,
    "example": "The word literacy appeared as a key noun in today's passage.",
    "translation": "今日の英文では、literacy が重要な名詞として使われていた。"
  },
  {
    "rank": 919,
    "word": "ton",
    "meaning": "多量",
    "choices": [
      "多量",
      "信仰、宗教",
      "枠、骨組み",
      "アルコール、酒"
    ],
    "answer": 0,
    "example": "The word ton appeared as a key noun in today's passage.",
    "translation": "今日の英文では、ton が重要な名詞として使われていた。"
  },
  {
    "rank": 920,
    "word": "outweigh",
    "meaning": "より重要である、に勝る",
    "choices": [
      "より重要である、に勝る",
      "興奮させる",
      "禁止する、禁止",
      "刺激する、活気づける"
    ],
    "answer": 0,
    "example": "The sentence used outweigh as an important verb.",
    "translation": "その英文では、outweigh が「より重要である、に勝る」という意味の動詞として使われていた。"
  },
  {
    "rank": 921,
    "word": "obesity",
    "meaning": "肥満",
    "choices": [
      "肥満",
      "知恵",
      "誕生",
      "殺人"
    ],
    "answer": 0,
    "example": "The word obesity appeared as a key noun in today's passage.",
    "translation": "今日の英文では、obesity が重要な名詞として使われていた。"
  },
  {
    "rank": 922,
    "word": "overweight",
    "meaning": "太りすぎの",
    "choices": [
      "適切な、正しい",
      "予測できない",
      "太りすぎの",
      "前の"
    ],
    "answer": 2,
    "example": "In the passage, something was described as overweight.",
    "translation": "その英文では、overweight が「太りすぎの」という意味の形容詞として使われていた。"
  },
  {
    "rank": 923,
    "word": "tongue",
    "meaning": "舌、言語",
    "choices": [
      "舌、言語",
      "保管、貯蔵",
      "商品、物品",
      "製造業者〔メーカー〕"
    ],
    "answer": 0,
    "example": "The word tongue appeared as a key noun in today's passage.",
    "translation": "今日の英文では、tongue が重要な名詞として使われていた。"
  },
  {
    "rank": 924,
    "word": "chew",
    "meaning": "噛む、噛むこと",
    "choices": [
      "canを買う〔持つ〕余裕がある、与えるカモ",
      "追い求める、追跡する",
      "習得する、手に入れる",
      "噛む、噛むこと"
    ],
    "answer": 3,
    "example": "The sentence used chew as an important verb.",
    "translation": "その英文では、chew が「噛む、噛むこと」という意味の動詞として使われていた。"
  },
  {
    "rank": 925,
    "word": "considerable",
    "meaning": "かなりの",
    "choices": [
      "間違っている、偽の",
      "最も重要な、根本的な",
      "かなりの",
      "視覚の、目に見える"
    ],
    "answer": 2,
    "example": "In the passage, something was described as considerable.",
    "translation": "その英文では、considerable が「かなりの」という意味の形容詞として使われていた。"
  },
  {
    "rank": 926,
    "word": "profitable",
    "meaning": "利益になる",
    "choices": [
      "利益になる",
      "神経の、神経質な",
      "突然の",
      "不足して、乏しい"
    ],
    "answer": 0,
    "example": "In the passage, something was described as profitable.",
    "translation": "その英文では、profitable が「利益になる」という意味の形容詞として使われていた。"
  },
  {
    "rank": 927,
    "word": "concentrate",
    "meaning": "専念〔集中〕するon、集中させるon",
    "choices": [
      "専念〔集中〕するon、集中させるon",
      "飛び出る、急に浮かぶ",
      "おぼれ死ぬ、溺死させる",
      "区別する"
    ],
    "answer": 0,
    "example": "The sentence used concentrate as an important verb.",
    "translation": "その英文では、concentrate が「専念〔集中〕するon、集中させるon」という意味の動詞として使われていた。"
  },
  {
    "rank": 928,
    "word": "flavor",
    "meaning": "風味、に風味をつける",
    "choices": [
      "放射",
      "類人猿",
      "風味、に風味をつける",
      "犠牲者、死傷者数"
    ],
    "answer": 2,
    "example": "The word flavor appeared as a key noun in today's passage.",
    "translation": "今日の英文では、flavor が重要な名詞として使われていた。"
  },
  {
    "rank": 929,
    "word": "distract",
    "meaning": "そらす",
    "choices": [
      "be －d位置する、探し出す",
      "飲み込む、ツバメ",
      "そらす",
      "満たす、果たす"
    ],
    "answer": 2,
    "example": "The sentence used distract as an important verb.",
    "translation": "その英文では、distract が「そらす」という意味の動詞として使われていた。"
  },
  {
    "rank": 930,
    "word": "extract",
    "meaning": "取り出す、抽出する",
    "choices": [
      "つかむ、すばやく摂るト",
      "配達する、行う",
      "取り出す、抽出する",
      "疲れ果てさせる、使い果たす"
    ],
    "answer": 2,
    "example": "The sentence used extract as an important verb.",
    "translation": "その英文では、extract が「取り出す、抽出する」という意味の動詞として使われていた。"
  },
  {
    "rank": 931,
    "word": "spare",
    "meaning": "割く、省く",
    "choices": [
      "のおかげである、借りている",
      "取り消す、中止する",
      "鎮圧する、抑える",
      "割く、省く"
    ],
    "answer": 3,
    "example": "The sentence used spare as an important verb.",
    "translation": "その英文では、spare が「割く、省く」という意味の動詞として使われていた。"
  },
  {
    "rank": 932,
    "word": "drown",
    "meaning": "おぼれ死ぬ、溺死させる",
    "choices": [
      "繁栄する、よく成長する",
      "衝突〔墜落〕する〔させる〕、衝突",
      "沈む、崩れ落ちる",
      "おぼれ死ぬ、溺死させる"
    ],
    "answer": 3,
    "example": "The sentence used drown as an important verb.",
    "translation": "その英文では、drown が「おぼれ死ぬ、溺死させる」という意味の動詞として使われていた。"
  },
  {
    "rank": 933,
    "word": "bake",
    "meaning": "焼く",
    "choices": [
      "習得する、手に入れる",
      "焼く",
      "確信〔納得〕させる",
      "許可する"
    ],
    "answer": 1,
    "example": "The sentence used bake as an important verb.",
    "translation": "その英文では、bake が「焼く」という意味の動詞として使われていた。"
  },
  {
    "rank": 934,
    "word": "roast",
    "meaning": "焼く、炒る",
    "choices": [
      "把握する、つかむ",
      "噛む、噛むこと",
      "焼く、炒る",
      "備え付ける、身に付けさせるツ"
    ],
    "answer": 2,
    "example": "The sentence used roast as an important verb.",
    "translation": "その英文では、roast が「焼く、炒る」という意味の動詞として使われていた。"
  },
  {
    "rank": 935,
    "word": "deliver",
    "meaning": "配達する、行う",
    "choices": [
      "禁止する",
      "配達する、行う",
      "捕らえる、引き付ける",
      "分けるinto、分裂する"
    ],
    "answer": 1,
    "example": "The sentence used deliver as an important verb.",
    "translation": "その英文では、deliver が「配達する、行う」という意味の動詞として使われていた。"
  },
  {
    "rank": 936,
    "word": "distribute",
    "meaning": "分配する、be －d分布している",
    "choices": [
      "適合させるto、調節する",
      "にあいさつをする、出迎える",
      "分配する、be －d分布している",
      "噛む、噛むこと"
    ],
    "answer": 2,
    "example": "I stood on the street corner and distributed leaflets to persons walking past.",
    "translation": "その英文では、distribute が「分配する、be －d分布している」という意味の動詞として使われていた。"
  },
  {
    "rank": 937,
    "word": "instruction",
    "meaning": "［複］指示、使用説明書",
    "choices": [
      "招待客、宿泊客",
      "ウイルス、病原体",
      "［複］指示、使用説明書",
      "正反対の人〔物事〕、反対の"
    ],
    "answer": 2,
    "example": "The word instruction appeared as a key noun in today's passage.",
    "translation": "今日の英文では、instruction が重要な名詞として使われていた。"
  },
  {
    "rank": 938,
    "word": "illustrate",
    "meaning": "説明するwith、に挿絵を入れる",
    "choices": [
      "より重要である、に勝る",
      "許可する",
      "説明するwith、に挿絵を入れる",
      "禁止する、禁止"
    ],
    "answer": 2,
    "example": "There are a number of pictures to illustrate the story and help you understand it.",
    "translation": "その英文では、illustrate が「説明するwith、に挿絵を入れる」という意味の動詞として使われていた。"
  },
  {
    "rank": 939,
    "word": "tutor",
    "meaning": "家庭教師",
    "choices": [
      "家庭教師",
      "仮説、前提",
      "誕生",
      "絶滅"
    ],
    "answer": 0,
    "example": "The word tutor appeared as a key noun in today's passage.",
    "translation": "今日の英文では、tutor が重要な名詞として使われていた。"
  },
  {
    "rank": 940,
    "word": "emphasize",
    "meaning": "強調する",
    "choices": [
      "説得するコトバ",
      "ピンで留める、組み伏せる",
      "改革〔改善〕する、改革",
      "強調する"
    ],
    "answer": 3,
    "example": "The sentence used emphasize as an important verb.",
    "translation": "その英文では、emphasize が「強調する」という意味の動詞として使われていた。"
  },
  {
    "rank": 941,
    "word": "manufacturer",
    "meaning": "製造業者〔メーカー〕",
    "choices": [
      "好み",
      "格子、碁盤目",
      "健康管理、医療",
      "製造業者〔メーカー〕"
    ],
    "answer": 3,
    "example": "The word manufacturer appeared as a key noun in today's passage.",
    "translation": "今日の英文では、manufacturer が重要な名詞として使われていた。"
  },
  {
    "rank": 942,
    "word": "grocery",
    "meaning": "食料雑貨店、-ies食料雑貨",
    "choices": [
      "10代の若者",
      "量、多量",
      "食料雑貨店、-ies食料雑貨",
      "森林伐採"
    ],
    "answer": 2,
    "example": "I tend to purchase my daily groceries from the same supermarket every day.",
    "translation": "今日の英文では、grocery が重要な名詞として使われていた。"
  },
  {
    "rank": 943,
    "word": "manual",
    "meaning": "手〔体〕を使う、手の",
    "choices": [
      "間違っている、偽の",
      "手〔体〕を使う、手の",
      "あいまいな",
      "前の"
    ],
    "answer": 1,
    "example": "In the passage, something was described as manual.",
    "translation": "その英文では、manual が「手〔体〕を使う、手の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 944,
    "word": "slip",
    "meaning": "滑る、間違い",
    "choices": [
      "沈む、崩れ落ちる",
      "繰り返す",
      "さえぎる、中断する",
      "滑る、間違い"
    ],
    "answer": 3,
    "example": "The sentence used slip as an important verb.",
    "translation": "その英文では、slip が「滑る、間違い」という意味の動詞として使われていた。"
  },
  {
    "rank": 945,
    "word": "complaint",
    "meaning": "不平、苦情",
    "choices": [
      "不平、苦情",
      "手がかりto",
      "冷蔵庫",
      "大学、研究所"
    ],
    "answer": 0,
    "example": "The word complaint appeared as a key noun in today's passage.",
    "translation": "今日の英文では、complaint が重要な名詞として使われていた。"
  },
  {
    "rank": 946,
    "word": "emerge",
    "meaning": "現れる、明らかになる",
    "choices": [
      "競争するwith、against",
      "現れる、明らかになる",
      "寄りかかる、やせた",
      "おぼれ死ぬ、溺死させる"
    ],
    "answer": 1,
    "example": "The sentence used emerge as an important verb.",
    "translation": "その英文では、emerge が「現れる、明らかになる」という意味の動詞として使われていた。"
  },
  {
    "rank": 947,
    "word": "emergency",
    "meaning": "緊急事態",
    "choices": [
      "緊急事態",
      "収穫、収穫期",
      "細菌、バクテリア",
      "範疇、部類"
    ],
    "answer": 0,
    "example": "The word emergency appeared as a key noun in today's passage.",
    "translation": "今日の英文では、emergency が重要な名詞として使われていた。"
  },
  {
    "rank": 948,
    "word": "urge",
    "meaning": "せき立てる、主張する",
    "choices": [
      "定義する、明瞭に示す",
      "困らせる、を戸惑わせる、難問",
      "詰める、1箱",
      "せき立てる、主張する"
    ],
    "answer": 3,
    "example": "The government urged persons to save energy.",
    "translation": "その英文では、urge が「せき立てる、主張する」という意味の動詞として使われていた。"
  },
  {
    "rank": 949,
    "word": "bond",
    "meaning": "きずな、債券",
    "choices": [
      "境界、通例-ries限界",
      "条約",
      "きずな、債券",
      "大臣、牧師"
    ],
    "answer": 2,
    "example": "The word bond appeared as a key noun in today's passage.",
    "translation": "今日の英文では、bond が重要な名詞として使われていた。"
  },
  {
    "rank": 950,
    "word": "journal",
    "meaning": "雑誌、日誌",
    "choices": [
      "雑誌、日誌",
      "免許、認可する",
      "干ばつ",
      "性"
    ],
    "answer": 0,
    "example": "The word journal appeared as a key noun in today's passage.",
    "translation": "今日の英文では、journal が重要な名詞として使われていた。"
  },
  {
    "rank": 951,
    "word": "preference",
    "meaning": "好み",
    "choices": [
      "犠牲者、死傷者数",
      "資本、首都",
      "好み",
      "すき間、空白"
    ],
    "answer": 2,
    "example": "Her preference for quiet places makes her choose small cafés.",
    "translation": "静かな場所を好む彼女は、小さなカフェを選ぶ。"
  },
  {
    "rank": 952,
    "word": "hydrogen",
    "meaning": "水素",
    "choices": [
      "類人猿",
      "つながり、ネクタイ",
      "水素",
      "王国、～界"
    ],
    "answer": 2,
    "example": "Companies are trying to design a car that may run on hydrogen.",
    "translation": "今日の英文では、hydrogen が重要な名詞として使われていた。"
  },
  {
    "rank": 953,
    "word": "block",
    "meaning": "障害物、かたまり",
    "choices": [
      "崩壊、倒れる",
      "小屋、船室",
      "補足、栄養補助食品",
      "障害物、かたまり"
    ],
    "answer": 3,
    "example": "The word block appeared as a key noun in today's passage.",
    "translation": "今日の英文では、block が重要な名詞として使われていた。"
  },
  {
    "rank": 954,
    "word": "grid",
    "meaning": "格子、碁盤目",
    "choices": [
      "要素、元素",
      "条約",
      "収穫、収穫期",
      "格子、碁盤目"
    ],
    "answer": 3,
    "example": "In the story, the grid played an important role.",
    "translation": "今日の英文では、grid が重要な名詞として使われていた。"
  },
  {
    "rank": 955,
    "word": "nuclear",
    "meaning": "原子力の、核の",
    "choices": [
      "教育の",
      "理想的な、非現実的な",
      "原子力の、核の",
      "まったく異なった、明瞭な"
    ],
    "answer": 2,
    "example": "In the passage, something was described as nuclear.",
    "translation": "その英文では、nuclear が「原子力の、核の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 956,
    "word": "radiation",
    "meaning": "放射",
    "choices": [
      "放射",
      "力学、機械工学",
      "法廷、裁判所〔官〕",
      "奨学金"
    ],
    "answer": 0,
    "example": "This device may measure the levels of radiation.",
    "translation": "今日の英文では、radiation が重要な名詞として使われていた。"
  },
  {
    "rank": 957,
    "word": "fossil",
    "meaning": "化石",
    "choices": [
      "機会、行事",
      "自信、信頼",
      "化石",
      "症状、兆候"
    ],
    "answer": 2,
    "example": "The word fossil appeared as a key noun in today's passage.",
    "translation": "今日の英文では、fossil が重要な名詞として使われていた。"
  },
  {
    "rank": 958,
    "word": "element",
    "meaning": "要素、元素",
    "choices": [
      "要素、元素",
      "ウイルス、病原体",
      "家庭、家の",
      "枠、骨組み"
    ],
    "answer": 0,
    "example": "The word element appeared as a key noun in today's passage.",
    "translation": "今日の英文では、element が重要な名詞として使われていた。"
  },
  {
    "rank": 959,
    "word": "component",
    "meaning": "構成要素、部品",
    "choices": [
      "予言〔予測〕",
      "関係",
      "奨学金",
      "構成要素、部品"
    ],
    "answer": 3,
    "example": "The word component appeared as a key noun in today's passage.",
    "translation": "今日の英文では、component が重要な名詞として使われていた。"
  },
  {
    "rank": 960,
    "word": "grasp",
    "meaning": "把握する、つかむ",
    "choices": [
      "把握する、つかむ",
      "せき立てる、主張する",
      "扱う、論じる",
      "取り消す、中止する"
    ],
    "answer": 0,
    "example": "The sentence used grasp as an important verb.",
    "translation": "その英文では、grasp が「把握する、つかむ」という意味の動詞として使われていた。"
  },
  {
    "rank": 961,
    "word": "grab",
    "meaning": "つかむ、すばやく摂るト",
    "choices": [
      "興奮させる",
      "つかむ、すばやく摂るト",
      "操作する、動く",
      "禁止する"
    ],
    "answer": 1,
    "example": "The sentence used grab as an important verb.",
    "translation": "その英文では、grab が「つかむ、すばやく摂るト」という意味の動詞として使われていた。"
  },
  {
    "rank": 962,
    "word": "seize",
    "meaning": "つかむ、押収する",
    "choices": [
      "に出くわす、に直面する",
      "つかむ、押収する",
      "もたらす、提起する",
      "適合させるto、調節する"
    ],
    "answer": 1,
    "example": "The sentence used seize as an important verb.",
    "translation": "その英文では、seize が「つかむ、押収する」という意味の動詞として使われていた。"
  },
  {
    "rank": 963,
    "word": "embrace",
    "meaning": "受け入れる、抱く",
    "choices": [
      "飲み込む、ツバメ",
      "に感染〔伝染〕させる",
      "受け入れる、抱く",
      "翻訳するA into B、なる"
    ],
    "answer": 2,
    "example": "The sentence used embrace as an important verb.",
    "translation": "その英文では、embrace が「受け入れる、抱く」という意味の動詞として使われていた。"
  },
  {
    "rank": 964,
    "word": "encounter",
    "meaning": "に出くわす、に直面する",
    "choices": [
      "延期する",
      "配達する、行う",
      "に出くわす、に直面する",
      "落胆させる、妨害する"
    ],
    "answer": 2,
    "example": "The sentence used encounter as an important verb.",
    "translation": "その英文では、encounter が「に出くわす、に直面する」という意味の動詞として使われていた。"
  },
  {
    "rank": 965,
    "word": "witness",
    "meaning": "目撃者、証人",
    "choices": [
      "目撃者、証人",
      "運動、動議",
      "論文、命題",
      "運命"
    ],
    "answer": 0,
    "example": "The word witness appeared as a key noun in today's passage.",
    "translation": "今日の英文では、witness が重要な名詞として使われていた。"
  },
  {
    "rank": 966,
    "word": "actual",
    "meaning": "実際の、現実の",
    "choices": [
      "理想的な、非現実的な",
      "敏感な、神経質なto",
      "実際の、現実の",
      "信頼できない"
    ],
    "answer": 2,
    "example": "In the passage, something was described as actual.",
    "translation": "その英文では、actual が「実際の、現実の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 967,
    "word": "thesis",
    "meaning": "論文、命題",
    "choices": [
      "しっぽ、後部",
      "偏見、先入観against",
      "法律、立法",
      "論文、命題"
    ],
    "answer": 3,
    "example": "The word thesis appeared as a key noun in today's passage.",
    "translation": "今日の英文では、thesis が重要な名詞として使われていた。"
  },
  {
    "rank": 968,
    "word": "fulfill",
    "meaning": "満たす、果たす",
    "choices": [
      "満たす、果たす",
      "be －d位置する、探し出す",
      "に感染〔伝染〕させる",
      "守る、見張る"
    ],
    "answer": 0,
    "example": "The sentence used fulfill as an important verb.",
    "translation": "その英文では、fulfill が「満たす、果たす」という意味の動詞として使われていた。"
  },
  {
    "rank": 969,
    "word": "satisfy",
    "meaning": "満足させる、満たす",
    "choices": [
      "高める、励まし",
      "のよさを認める、に感謝する",
      "canを買う〔持つ〕余裕がある、与えるカモ",
      "満足させる、満たす"
    ],
    "answer": 3,
    "example": "The sentence used satisfy as an important verb.",
    "translation": "その英文では、satisfy が「満足させる、満たす」という意味の動詞として使われていた。"
  },
  {
    "rank": 970,
    "word": "equip",
    "meaning": "備え付ける、身に付けさせるツ",
    "choices": [
      "備え付ける、身に付けさせるツ",
      "取り除く",
      "に似ている",
      "嫌う、嫌悪"
    ],
    "answer": 0,
    "example": "The sentence used equip as an important verb.",
    "translation": "その英文では、equip が「備え付ける、身に付けさせるツ」という意味の動詞として使われていた。"
  },
  {
    "rank": 971,
    "word": "thrive",
    "meaning": "繁栄する、よく成長する",
    "choices": [
      "繁栄する、よく成長する",
      "繰り返す",
      "現れる、明らかになる",
      "滑る、間違い"
    ],
    "answer": 0,
    "example": "The sentence used thrive as an important verb.",
    "translation": "その英文では、thrive が「繁栄する、よく成長する」という意味の動詞として使われていた。"
  },
  {
    "rank": 972,
    "word": "delay",
    "meaning": "遅らせる、遅延",
    "choices": [
      "占める、占領する",
      "詰める、1箱",
      "遅らせる、遅延",
      "もたらす、提起する"
    ],
    "answer": 2,
    "example": "The sentence used delay as an important verb.",
    "translation": "その英文では、delay が「遅らせる、遅延」という意味の動詞として使われていた。"
  },
  {
    "rank": 973,
    "word": "postpone",
    "meaning": "延期する",
    "choices": [
      "延期する",
      "祝う、行う",
      "囲む、伴うトモナ",
      "説明するwith、に挿絵を入れる"
    ],
    "answer": 0,
    "example": "The sentence used postpone as an important verb.",
    "translation": "その英文では、postpone が「延期する」という意味の動詞として使われていた。"
  },
  {
    "rank": 974,
    "word": "worship",
    "meaning": "崇拝、礼拝",
    "choices": [
      "犠牲者、被害者",
      "崇拝、礼拝",
      "冒険",
      "食料雑貨店、-ies食料雑貨"
    ],
    "answer": 1,
    "example": "The word worship appeared as a key noun in today's passage.",
    "translation": "今日の英文では、worship が重要な名詞として使われていた。"
  },
  {
    "rank": 975,
    "word": "scholarship",
    "meaning": "奨学金",
    "choices": [
      "特性、不動産",
      "段階",
      "不思議、神秘",
      "奨学金"
    ],
    "answer": 3,
    "example": "The word scholarship appeared as a key noun in today's passage.",
    "translation": "今日の英文では、scholarship が重要な名詞として使われていた。"
  },
  {
    "rank": 976,
    "word": "physics",
    "meaning": "物理学",
    "choices": [
      "症状、兆候",
      "建築、建築様式",
      "物理学",
      "現象、非凡な物"
    ],
    "answer": 2,
    "example": "The word physics appeared as a key noun in today's passage.",
    "translation": "今日の英文では、physics が重要な名詞として使われていた。"
  },
  {
    "rank": 977,
    "word": "insult",
    "meaning": "侮辱する、侮辱",
    "choices": [
      "canを買う〔持つ〕余裕がある、与えるカモ",
      "消化する、理解する",
      "疲れ果てさせる、使い果たす",
      "侮辱する、侮辱"
    ],
    "answer": 3,
    "example": "The sentence used insult as an important verb.",
    "translation": "その英文では、insult が「侮辱する、侮辱」という意味の動詞として使われていた。"
  },
  {
    "rank": 978,
    "word": "regulation",
    "meaning": "規則、規制",
    "choices": [
      "省",
      "冷蔵庫",
      "規則、規制",
      "召使い"
    ],
    "answer": 2,
    "example": "The word regulation appeared as a key noun in today's passage.",
    "translation": "今日の英文では、regulation が重要な名詞として使われていた。"
  },
  {
    "rank": 979,
    "word": "relation",
    "meaning": "関係",
    "choices": [
      "省",
      "講義、講演",
      "関係",
      "10代の若者"
    ],
    "answer": 2,
    "example": "The word relation appeared as a key noun in today's passage.",
    "translation": "今日の英文では、relation が重要な名詞として使われていた。"
  },
  {
    "rank": 980,
    "word": "lecture",
    "meaning": "講義、講演",
    "choices": [
      "講義、講演",
      "かたまり、多数",
      "基礎、設立",
      "所有"
    ],
    "answer": 0,
    "example": "The word lecture appeared as a key noun in today's passage.",
    "translation": "今日の英文では、lecture が重要な名詞として使われていた。"
  },
  {
    "rank": 981,
    "word": "stare",
    "meaning": "じっと見る",
    "choices": [
      "同意",
      "～の補償をする、埋め合わせるfor",
      "繰り返す",
      "じっと見る"
    ],
    "answer": 3,
    "example": "The man was staring at me and I felt truly uncomfortable.",
    "translation": "その英文では、stare が「じっと見る」という意味の動詞として使われていた。"
  },
  {
    "rank": 982,
    "word": "glance",
    "meaning": "ちらりと見る",
    "choices": [
      "追跡",
      "じっと見る",
      "妨げとなるwith、干渉するin",
      "ちらりと見る"
    ],
    "answer": 3,
    "example": "The sentence used glance as an important verb.",
    "translation": "その英文では、glance が「ちらりと見る」という意味の動詞として使われていた。"
  },
  {
    "rank": 983,
    "word": "loud",
    "meaning": "大きい、うるさい",
    "choices": [
      "前の",
      "大きい、うるさい",
      "罪悪感を覚えて、～の罪を犯したツミオカ",
      "競争の、競争力がある"
    ],
    "answer": 1,
    "example": "In the passage, something was described as loud.",
    "translation": "その英文では、loud が「大きい、うるさい」という意味の形容詞として使われていた。"
  },
  {
    "rank": 984,
    "word": "regularly",
    "meaning": "定期的に、いつも休まずに",
    "choices": [
      "静かに、落ち着いて",
      "前方〔先〕へ〔に〕、事前に",
      "この頃、最近では",
      "定期的に、いつも休まずに"
    ],
    "answer": 3,
    "example": "He answered regularly when the interviewer asked the question.",
    "translation": "その英文では、regularly が「定期的に、いつも休まずに」という意味の副詞として使われていた。"
  },
  {
    "rank": 985,
    "word": "greet",
    "meaning": "にあいさつをする、出迎える",
    "choices": [
      "確信〔納得〕させる",
      "取り消す、中止する",
      "そらす",
      "にあいさつをする、出迎える"
    ],
    "answer": 3,
    "example": "The sentence used greet as an important verb.",
    "translation": "その英文では、greet が「にあいさつをする、出迎える」という意味の動詞として使われていた。"
  },
  {
    "rank": 986,
    "word": "celebrate",
    "meaning": "祝う、行う",
    "choices": [
      "犠牲にする、犠牲",
      "もたらす、提起する",
      "禁止する、禁止",
      "祝う、行う"
    ],
    "answer": 3,
    "example": "The sentence used celebrate as an important verb.",
    "translation": "その英文では、celebrate が「祝う、行う」という意味の動詞として使われていた。"
  },
  {
    "rank": 987,
    "word": "sink",
    "meaning": "沈む、崩れ落ちる",
    "choices": [
      "沈む、崩れ落ちる",
      "専念〔集中〕するon、集中させるon",
      "同意",
      "退職〔引退〕するfromテイネン"
    ],
    "answer": 0,
    "example": "The sentence used sink as an important verb.",
    "translation": "その英文では、sink が「沈む、崩れ落ちる」という意味の動詞として使われていた。"
  },
  {
    "rank": 988,
    "word": "mess",
    "meaning": "散らかっている状態",
    "choices": [
      "固定観念",
      "目撃者、証人",
      "散らかっている状態",
      "肥満"
    ],
    "answer": 2,
    "example": "After the kids's party, the parents helped clean up the mess.",
    "translation": "今日の英文では、mess が重要な名詞として使われていた。"
  },
  {
    "rank": 989,
    "word": "calmly",
    "meaning": "静かに、落ち着いて",
    "choices": [
      "まったく",
      "静かに、落ち着いて",
      "ほとんど、実質的には",
      "わずかに"
    ],
    "answer": 1,
    "example": "He answered calmly when the interviewer asked the question.",
    "translation": "その英文では、calmly が「静かに、落ち着いて」という意味の副詞として使われていた。"
  },
  {
    "rank": 990,
    "word": "calm",
    "meaning": "落ち着いた、静まる",
    "choices": [
      "間違っている、偽の",
      "屋外のオクガイ",
      "致命的な、取り返しのつかない",
      "落ち着いた、静まる"
    ],
    "answer": 3,
    "example": "In the passage, something was described as calm.",
    "translation": "その英文では、calm が「落ち着いた、静まる」という意味の形容詞として使われていた。"
  },
  {
    "rank": 991,
    "word": "inject",
    "meaning": "注射〔注入〕する、に～を注射するwith",
    "choices": [
      "満たす、果たす",
      "高める、向上させる",
      "注射〔注入〕する、に～を注射するwith",
      "ピンで留める、組み伏せる"
    ],
    "answer": 2,
    "example": "The sentence used inject as an important verb.",
    "translation": "その英文では、inject が「注射〔注入〕する、に～を注射するwith」という意味の動詞として使われていた。"
  },
  {
    "rank": 992,
    "word": "pump",
    "meaning": "くみ上げる、注入する",
    "choices": [
      "興奮させる",
      "怖がらせる",
      "落胆させる、妨害する",
      "くみ上げる、注入する"
    ],
    "answer": 3,
    "example": "At that time, persons around here pumped water from the well.",
    "translation": "その英文では、pump が「くみ上げる、注入する」という意味の動詞として使われていた。"
  },
  {
    "rank": 993,
    "word": "bone",
    "meaning": "骨、骨組み",
    "choices": [
      "資本、首都",
      "ことわざ",
      "骨、骨組み",
      "施設、機能"
    ],
    "answer": 2,
    "example": "The word bone appeared as a key noun in today's passage.",
    "translation": "今日の英文では、bone が重要な名詞として使われていた。"
  },
  {
    "rank": 994,
    "word": "aim",
    "meaning": "目的、目指す",
    "choices": [
      "外国人、よそ者",
      "目的、目指す",
      "法律、立法",
      "器官、臓器、組織"
    ],
    "answer": 1,
    "example": "The word aim appeared as a key noun in today's passage.",
    "translation": "今日の英文では、aim が重要な名詞として使われていた。"
  },
  {
    "rank": 995,
    "word": "stressful",
    "meaning": "ストレスの多い",
    "choices": [
      "内部の、国内の",
      "適切なトクテイヒトジョウキョウ",
      "ストレスの多い",
      "独立した、関係がないカンケイ"
    ],
    "answer": 2,
    "example": "Working for that company is truly stressful.",
    "translation": "その英文では、stressful が「ストレスの多い」という意味の形容詞として使われていた。"
  },
  {
    "rank": 996,
    "word": "restore",
    "meaning": "回復〔修復〕させる〔する〕、戻す",
    "choices": [
      "扱う、論じる",
      "回復〔修復〕させる〔する〕、戻す",
      "説明するwith、に挿絵を入れる",
      "注射〔注入〕する、に～を注射するwithヒトチュウシャ"
    ],
    "answer": 1,
    "example": "The sentence used restore as an important verb.",
    "translation": "その英文では、restore が「回復〔修復〕させる〔する〕、戻す」という意味の動詞として使われていた。"
  },
  {
    "rank": 997,
    "word": "intention",
    "meaning": "意図",
    "choices": [
      "条約",
      "飛行、航空",
      "オーク",
      "意図"
    ],
    "answer": 3,
    "example": "The word intention appeared as a key noun in today's passage.",
    "translation": "今日の英文では、intention が重要な名詞として使われていた。"
  },
  {
    "rank": 998,
    "word": "random",
    "meaning": "無作為の、手当たり次第の",
    "choices": [
      "無作為の、手当たり次第の",
      "つらい、痛い",
      "相対的な、関係のある",
      "急勾配の、急激な"
    ],
    "answer": 0,
    "example": "In the passage, something was described as random.",
    "translation": "その英文では、random が「無作為の、手当たり次第の」という意味の形容詞として使われていた。"
  },
  {
    "rank": 999,
    "word": "reflect",
    "meaning": "反映する、反射する",
    "choices": [
      "ささげる、＞dedicated",
      "反映する、反射する",
      "隠す、仮面",
      "鎮圧する、抑える"
    ],
    "answer": 1,
    "example": "The sentence used reflect as an important verb.",
    "translation": "その英文では、reflect が「反映する、反射する」という意味の動詞として使われていた。"
  },
  {
    "rank": 1000,
    "word": "chief",
    "meaning": "主要な、最高位の",
    "choices": [
      "～に対して免疫のあるto、影響を受けない",
      "優しい、穏やかな、ゆるやかな",
      "主要な、最高位の",
      "より優れた、上位の"
    ],
    "answer": 2,
    "example": "In the passage, something was described as chief.",
    "translation": "その英文では、chief が「主要な、最高位の」という意味の形容詞として使われていた。"
  }
];
