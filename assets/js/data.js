// ============================================================
// HISTORY SPEAKS — Data Layer
// To add a new episode: push a new object into EPISODES array
// ============================================================
window.HS = window.HS || {};

// ── PERSONALITIES ──────────────────────────────────────────
window.HS.PERSONALITIES = [
  {
    id: "caesar",
    name: "Julius Caesar",
    name_ja: "ユリウス・カエサル",
    era: "Roman General & Statesman",
    era_ja: "ローマの将軍・政治家",
    years: "100–44 BC",
    mapCoords: { x: 51.8, y: 41.9 }, // % on SVG map (Italy)
    region: "Italy / Rome",
    region_ja: "イタリア / ローマ",
    tagline: "The man who ended the Roman Republic",
    tagline_ja: "ローマ共和政を終わらせた男",
    bio_short: "Julius Caesar was a Roman general and statesman who played a critical role in the transformation of the Roman Republic into the Roman Empire. A brilliant military commander, he conquered Gaul, crossed the Rubicon, and became dictator of Rome before his assassination in 44 BC.",
    bio_short_ja: "ユリウス・カエサルは、ローマ共和政をローマ帝国に転換する上で決定的な役割を果たしたローマの将軍・政治家。卓越した軍事指導者として、ガリアを征服し、ルビコン川を渡り、暗殺される44年まで独裁官として君臨した。",
    bio_long: "Born into a patrician family in 100 BC, Gaius Julius Caesar rose through Rome's political ranks with remarkable speed. He served as quaestor in Spain, aedile in Rome, and was elected pontifex maximus in 63 BC. His military genius was displayed during the Gallic Wars (58–50 BC), where he conquered the entirety of Gaul, bringing enormous wealth and prestige to Rome.\n\nWhen the Senate ordered him to disband his army, Caesar famously crossed the Rubicon River in 49 BC — an act of war against the state — triggering a civil war he won decisively. As dictator perpetuo, he enacted sweeping reforms: revised the calendar (the Julian calendar), redistributed land, extended citizenship, and restructured the Senate. His concentration of power alarmed the senatorial class, and on the Ides of March (March 15), 44 BC, he was stabbed 23 times by a group of senators calling themselves the Liberatores.\n\nHis death ended the Republic. His heir and adopted son Octavian became Augustus, the first Roman Emperor. The name Caesar became a title — Kaiser in German, Tsar in Russian — carried by rulers for two thousand years.",
    bio_long_ja: "紀元前100年にパトリキウス家に生まれたガイウス・ユリウス・カエサルは、ローマの政治的階段を驚くべき速さで上った。クアエストル、アエディリスを歴任し、前63年には最高神祇官に選出された。ガリア戦争（前58〜50年）では卓越した軍事的才能を発揮し、ガリア全土を征服してローマに多大な富と名声をもたらした。\n\n元老院が軍の解散を命じると、カエサルは前49年に内戦を引き起こすルビコン川渡河の挙に出て、勝利した。終身独裁官として、カレンダーの改革（ユリウス暦）、土地の再分配、市民権の拡大、元老院の改組など大規模な改革を断行。権力集中を恐れた元老院議員グループ「リベラトレス」によって前44年3月15日（アイドゥスのマルス）に23か所刺され暗殺された。\n\nその死は共和政の終焉を意味した。養子オクタウィアヌスは初代ローマ皇帝アウグストゥスとなり、「カエサル」の名はドイツ語の「カイザー」、ロシア語の「ツァーリ」として2000年にわたって君主の称号となった。",
    quotes: [
      "The die is cast.",
      "Veni, vidi, vici — I came, I saw, I conquered.",
      "Experience is the teacher of all things.",
      "It is easier to find men who will volunteer to die, than to find those who are willing to endure pain with patience.",
      "Men willingly believe what they wish."
    ],
    quotes_ja: [
      "賽は投げられた。",
      "来た、見た、勝った。",
      "経験はすべての師だ。",
      "忍耐強く痛みに耐える者より、喜んで死ぬ者を見つけるほうが容易だ。",
      "人は信じたいことを信じる。"
    ],
    topics: ["Geopolitics", "Leadership Crisis", "Elections", "War & Power"],
    topics_ja: ["地政学", "リーダーシップ危機", "選挙", "戦争と権力"],
    color: "#c0392b",
    episodes: ["ep001"]
  },
  {
    id: "napoleon",
    name: "Napoleon Bonaparte",
    name_ja: "ナポレオン・ボナパルト",
    era: "Emperor of the French",
    era_ja: "フランス皇帝",
    years: "1769–1821",
    mapCoords: { x: 47.5, y: 42.5 }, // Corsica/France
    region: "France / Corsica",
    region_ja: "フランス / コルシカ島",
    tagline: "The general who redrew the map of Europe",
    tagline_ja: "ヨーロッパの地図を塗り替えた皇帝",
    bio_short: "Napoleon Bonaparte rose from minor Corsican nobility to become Emperor of France and conqueror of most of Europe. A military genius and political reformer, he reshaped law, education, and government across the continent before his final defeat at Waterloo in 1815.",
    bio_short_ja: "ナポレオン・ボナパルトはコルシカ島の下級貴族からフランス皇帝となり、ヨーロッパのほぼ全土を征服した。軍事の天才であり政治改革者として、1815年のワーテルローでの最終的な敗北まで、大陸の法律・教育・政府を再編した。",
    bio_long: "Born in Ajaccio, Corsica, in 1769 — just a year after France acquired the island — Napoleon showed exceptional aptitude for mathematics and military strategy from childhood. He graduated from the École Militaire in Paris at 16, entered the Revolutionary army, and rose rapidly through its ranks during the tumultuous 1790s.\n\nHis Italian and Egyptian campaigns established his reputation. In 1799, he staged the coup of 18 Brumaire, becoming First Consul, then Consul for Life, and in 1804 crowning himself Emperor at Notre Dame in Paris. At his peak, he controlled most of continental Europe — directly ruling France, Italy, the Netherlands, and parts of Germany, while placing family members on other thrones.\n\nHis legal legacy, the Napoleonic Code, became the basis for legal systems across Europe, Latin America, and Louisiana. He reformed France's educational system, created the Banque de France, and rationalized the bureaucracy.\n\nHubris led to overreach. The Continental System's failure to strangle Britain economically, the catastrophic Russian campaign of 1812 (which destroyed his Grande Armée of 500,000 men), and his defeat at Leipzig in 1813 unraveled his empire. Exiled to Elba, he escaped for the 'Hundred Days' before final defeat at Waterloo on June 18, 1815. He died on Saint Helena in 1821.",
    bio_long_ja: "1769年にコルシカ島アジャクシオで生まれたナポレオンは、幼少期から数学と軍事戦略に卓越した才能を示した。16歳でパリのエコール・ミリテールを卒業し、革命軍に入り、1790年代の激動の中で急速に出世した。\n\nイタリアとエジプトの遠征で名声を確立。1799年にブリュメール18日のクーデターで第一統領となり、その後終身統領、そして1804年にパリのノートルダム大聖堂で自ら皇帝の冠を被った。最盛期には、フランス、イタリア、オランダ、ドイツの一部を直接統治し、他国の王位に家族を据えるなど、ヨーロッパ大陸のほぼ全土を支配した。\n\n法的遺産であるナポレオン法典はヨーロッパ、ラテンアメリカ、ルイジアナ州の法体系の基礎となった。フランスの教育制度を改革し、フランス銀行を設立し、官僚制を合理化した。\n\n傲慢さが過剰拡大を招いた。イギリス経済を締め上げようとした大陸封鎖令の失敗、50万の大陸軍を壊滅させた1812年のロシア遠征の惨事、1813年のライプツィヒでの敗北が帝国を崩壊させた。エルバ島に流されるが脱出し「百日天下」を実現するも、1815年6月18日のワーテルローで最終的に敗北。1821年にセントヘレナ島で没した。",
    quotes: [
      "Impossible is a word found only in the dictionary of fools.",
      "In politics, absurdity is not a handicap.",
      "History is the version of past events that people have decided to agree upon.",
      "The battlefield is a scene of constant chaos. The winner will be the one who controls that chaos.",
      "Glory is fleeting, but obscurity is forever."
    ],
    quotes_ja: [
      "不可能という言葉は、愚か者の辞書にしかない。",
      "政治において、不合理は障害にならない。",
      "歴史とは、人々が合意することにした過去の出来事の解釈だ。",
      "戦場は絶えず混沌としている。勝者はその混沌を制する者だ。",
      "栄光は一瞬だが、無名は永遠だ。"
    ],
    topics: ["War & Geopolitics", "Economics", "Trade", "Succession"],
    topics_ja: ["戦争と地政学", "経済", "貿易", "権力継承"],
    color: "#2c3e8c",
    episodes: ["ep002"]
  },
  {
    id: "saladin",
    name: "Saladin",
    name_ja: "サラディン",
    era: "Sultan of Egypt & Syria",
    era_ja: "エジプト・シリアのスルタン",
    years: "1137–1193",
    mapCoords: { x: 58.5, y: 37.5 }, // Tikrit, Iraq
    region: "Iraq / Egypt / Syria",
    region_ja: "イラク / エジプト / シリア",
    tagline: "The knight who retook Jerusalem with mercy",
    tagline_ja: "慈悲でエルサレムを奪還した騎士",
    bio_short: "Salah ad-Din Yusuf ibn Ayyub — Saladin — was the first Sultan of Egypt and Syria and the founder of the Ayyubid dynasty. A Kurdish military leader, he unified the fractured Islamic world, retook Jerusalem from the Crusaders in 1187, and was renowned even by his enemies for his chivalry and honor.",
    bio_short_ja: "サラーフッディーン・ユースフ・イブン・アイユーブ（サラディン）は、エジプト・シリア初代スルタンでアイユーブ朝の創始者。クルド人の軍事指導者として、分裂したイスラム世界を統一し、1187年に十字軍からエルサレムを奪還。敵さえも称えた騎士道精神と誠実さで知られる。",
    bio_long: "Born in 1137 in Tikrit (present-day Iraq) to a Kurdish military family, Saladin rose through the Zengid dynasty of Syria. He served under Nur ad-Din, the ruler of Syria, and was sent to Egypt as a military commander. By 1171, he had effectively ended the Fatimid Caliphate and unified Egypt under Sunni Islam.\n\nBy 1174, following Nur ad-Din's death, Saladin took control of Syria and founded the Ayyubid dynasty. Over the next decade, he unified Egypt, Syria, northern Mesopotamia, and Yemen under his rule, creating a power capable of challenging the Crusader states.\n\nHis defining moment came at the Battle of Hattin on July 4, 1187. He lured the Crusader army into the arid hills of Galilee, cut off their water supply, and annihilated a force of 20,000. Jerusalem fell on October 2, 1187 — ending 88 years of Christian control.\n\nUnlike the Crusaders who massacred the city's inhabitants in 1099, Saladin allowed residents to buy their freedom and permitted Christian pilgrims to continue visiting holy sites. Richard I of England — the Lionheart — who fought him during the Third Crusade, called him the greatest knight in the world.\n\nSaladin died in Damascus in 1193, aged 55, having given away virtually all his wealth to his subjects. His tomb still stands there today.",
    bio_long_ja: "1137年に現在のイラク、ティクリートのクルド人軍人家族に生まれ、シリアのザンギー朝に仕えた。ヌール・アッディーン配下でエジプトに遠征し、1171年にファーティマ朝を実質的に終焉させエジプトをスンナ派イスラームの下に統一した。\n\n1174年のヌール・アッディーン死後、シリアを掌握しアイユーブ朝を創設。その後10年でエジプト、シリア、北メソポタミア、イエメンを統一し、十字軍諸国に対抗できる大国を築いた。\n\n決定的な場面は1187年7月4日のハッティーンの戦い。十字軍をガリラヤの乾燥した丘陵地帯に誘い込み、水を断ち、2万の軍を壊滅させた。同年10月2日にエルサレムが陥落——88年間のキリスト教支配が終わった。\n\n1099年に住民を虐殺した十字軍とは対照的に、サラディンは住民に身代金による解放を認め、キリスト教巡礼者の聖地訪問も許可した。第三次十字軍で戦ったイングランド王リチャード1世（獅子心王）は彼を「世界最高の騎士」と称えた。\n\n1193年にダマスカスで55歳で没。ほぼすべての財産を民に分け与えており、今もそこに廟が立つ。",
    quotes: [
      "The strength of character is more powerful than the strength of arms.",
      "I warn you against shedding blood, indulging in it and making a habit of it, for blood never sleeps.",
      "There are no words to express the abyss between isolation and having one ally.",
      "Nobility of soul is marked by its relationship to power — not the accumulation of power, but its responsible exercise."
    ],
    quotes_ja: [
      "人格の強さは武力の強さよりも力がある。",
      "血を流すことを戒める。血は決して眠らないから。",
      "孤立と一人の同盟者がいることの深淵を表す言葉はない。",
      "魂の高貴さは権力との関係で示される——権力の蓄積ではなく、その責任ある行使によって。"
    ],
    topics: ["Middle East", "Military Strategy", "Religion & Politics", "Alliances"],
    topics_ja: ["中東", "軍事戦略", "宗教と政治", "同盟"],
    color: "#1a6b3a",
    episodes: ["ep003"]
  },
  {
    id: "cleopatra",
    name: "Cleopatra VII",
    name_ja: "クレオパトラ7世",
    era: "Last Queen of Egypt",
    era_ja: "エジプト最後の女王",
    years: "69–30 BC",
    mapCoords: { x: 56.5, y: 43.0 }, // Alexandria, Egypt
    region: "Egypt / Alexandria",
    region_ja: "エジプト / アレクサンドリア",
    tagline: "The scholar-queen who kept Egypt independent for 21 years",
    tagline_ja: "21年間エジプトの独立を守り抜いた女王",
    bio_short: "Cleopatra VII Philopator was the last active ruler of the Ptolemaic Kingdom of Egypt. She spoke nine languages, negotiated with Caesar and Antony as equals, and kept her kingdom independent for 21 years between Rome's competing empires. Her last words: 'I will not be triumphed over.'",
    bio_short_ja: "クレオパトラ7世フィロパトールはプトレマイオス朝エジプト最後の統治者。9か国語を操り、カエサルとアントニウスを対等の相手として渡り合い、ローマの覇権争いの狭間で21年間エジプトの独立を守り抜いた。最後の言葉：「私は凱旋行列に引き出されはしない。」",
    bio_long: "Born in Alexandria in 69 BC, Cleopatra VII was the first of her Macedonian-Greek Ptolemaic dynasty to learn the Egyptian language — and went on to master nine languages total, including Latin, Aramaic, Hebrew, and Ethiopian. Educated at the Mouseion (the scholarly complex associated with the Library of Alexandria), she studied philosophy, mathematics, astronomy, and rhetoric.\n\nShe ascended the throne at 18 upon her father's death, co-ruling with her younger brother Ptolemy XIII. After a power struggle, she was driven into exile — then famously smuggled herself back into Alexandria hidden in a carpet to meet Julius Caesar, beginning an alliance that restored her to the throne.\n\nShe bore Caesar a son, Caesarion, visited Rome in 46–44 BC, and after Caesar's assassination, aligned with Mark Antony against Octavian. Their alliance, formalized in the Donations of Alexandria (34 BC), distributed eastern territories to their children and declared Caesarion heir to Caesar — a direct challenge to Octavian.\n\nDefeated at the Battle of Actium (31 BC), Cleopatra retreated to Alexandria. Rather than be paraded through Rome as a trophy, she died by suicide on August 12, 30 BC — reportedly by asp bite — at age 39. Her death ended the Ptolemaic dynasty, and Egypt became a Roman province.\n\nTwo thousand years later, she remains the most written-about woman in political history — and history still discusses her relationships more than her statecraft.",
    bio_long_ja: "紀元前69年にアレクサンドリアで生まれたクレオパトラ7世は、マケドニア系ギリシャ人のプトレマイオス朝で初めてエジプト語を習得した人物であり、ラテン語、アラム語、ヘブライ語、エチオピア語を含む9か国語をマスターした。アレクサンドリア図書館に関連する学術施設ムセイオンで哲学、数学、天文学、修辞学を学んだ。\n\n18歳で父の死後即位し、弟プトレマイオス13世と共同統治。権力闘争の末に追放されるが、じゅうたんに隠れてアレクサンドリアに密かに戻りユリウス・カエサルと面会。この同盟が彼女を王座に戻した。\n\nカエサルとの間に息子カエサリオンをもうけ、前46〜44年にローマを訪問。カエサル暗殺後はオクタウィアヌスに対抗すべくマルクス・アントニウスと提携した。前34年のアレクサンドリアの贈り物で東方領土を子供たちに分配し、カエサリオンをカエサルの後継者と宣言——オクタウィアヌスへの直接的な挑戦だった。\n\n前31年のアクティウムの海戦で敗れ、アレクサンドリアに退却。ローマで凱旋行列に引き出されることを拒み、前30年8月12日に39歳でコブラに噛まれて自死（コブラ咬傷説）。プトレマイオス朝が終焉し、エジプトはローマの属州となった。\n\n2000年後の今も政治史上最も多く書かれた女性であり続けているが、歴史はいまだに彼女の政治手腕よりも男性との関係について多く語る。",
    quotes: [
      "I will not be triumphed over.",
      "I did not outlast three hundred years of dynasty by being sentimental about alliances.",
      "Speak to a man in his own language and he believes you understand him. He is not wrong — and that is precisely the point.",
      "Rome called me a temptress because a queen who outthought their generals required an explanation they could accept.",
      "Every empire believes it will be the last."
    ],
    quotes_ja: [
      "私は凱旋行列に引き出されはしない。",
      "同盟について感傷的でいては、300年の王朝を生き延びることはできない。",
      "その人の言語で語りかければ、彼はあなたが理解していると信じる。彼は間違っていない——それこそが要点だ。",
      "ローマは私を誘惑者と呼んだ。なぜなら、自国の将軍より賢い女王には、彼らが受け入れられる説明が必要だったから。",
      "すべての帝国は、自分が最後だと信じる。"
    ],
    topics: ["Diplomacy", "Women in Power", "Trade & Economics", "Geopolitics"],
    topics_ja: ["外交", "女性と権力", "貿易・経済", "地政学"],
    color: "#8b6914",
    episodes: ["ep004"]
  }
];

// ── EPISODES ───────────────────────────────────────────────
window.HS.EPISODES = [
  {
    id: "ep001",
    number: "001",
    personalityId: "caesar",
    weekOf: "2026-03-01",
    weekOf_ja: "2026年3月1日週",
    weekOf_en: "Week of March 1, 2026",
    podcastUrl: "https://open.spotify.com/episode/0Sdl91nSjyE4gdbXtG7l0g",
    youtubeUrl: "https://youtu.be/9jNAsaKobtI",
    thumbnail: "assets/img/ep001-thumb.jpg",
    title: "Caesar on the Strike That Killed a Supreme Leader",
    title_ja: "カエサルが斬る——最高指導者の死と帝国の崩壊",
    subtitle: "US-Iran War Begins · Hormuz Threat · Congress Revolts · Ukraine's $588B Bill",
    subtitle_ja: "米・イラン戦争勃発 · ホルムズ脅威 · 議会の反乱 · ウクライナ5880億ドルの請求書",
    stories: [
      {
        id: "s1",
        headline: "US & Israel Launch Strikes on Iran — Supreme Leader Khamenei Killed",
        headline_ja: "米・イスラエル、イランを攻撃——ハメネイ最高指導者死亡",
        summary: "The United States and Israel launched a massive coordinated strike on Iran, killing Supreme Leader Ali Khamenei. The strikes targeted military infrastructure across the country, marking the most significant direct military confrontation between Western powers and Iran in the nation's history.",
        summary_ja: "米国とイスラエルがイランへの大規模な協調攻撃を実施し、アリー・ハーメネイー最高指導者が死亡した。この攻撃は全国の軍事インフラを標的とし、西側諸国とイランの直接軍事対立として史上最大規模となった。",
        commentary: "They struck the head of the serpent and expected the body to stop moving. I conquered Gaul — I understand what happens when you remove a leader by force. You do not end the war. You ignite a dozen smaller ones. Khamenei was the institution. Now they must deal with whoever fills that vacuum, and vacuums in theocracies are not filled peacefully.",
        commentary_ja: "彼らは蛇の頭を打ち、体が止まると思った。私はガリアを征服した——指導者を力で除去したときに何が起きるかを理解している。戦争を終わらせるのではない。十数個の小さな戦争に火をつけるのだ。ハメネイは制度そのものだった。今彼らは、その空白を埋める者と向き合わなければならない。そして神権政治における空白は、平和的には埋まらない。",
        infographic: {
          type: "timeline",
          title: "The Road to the Strike",
          title_ja: "攻撃に至る経緯",
          items: [
            { year: "2024", event: "US-Iran tensions escalate after Gaza war spreads" },
            { year: "Jan 2026", event: "Iran uranium enrichment reaches weapons-grade" },
            { year: "Feb 2026", event: "Israel presents intelligence to US on Iran program" },
            { year: "Mar 1, 2026", event: "Joint US-Israeli strikes launched. Khamenei killed." }
          ]
        }
      },
      {
        id: "s2",
        headline: "Iran Threatens to Close the Strait of Hormuz",
        headline_ja: "イラン、ホルムズ海峡封鎖を警告",
        summary: "Following the strikes, Iranian military commanders threatened to close the Strait of Hormuz — the narrow waterway through which approximately 20% of global oil passes. Global oil prices spiked immediately.",
        summary_ja: "攻撃を受け、イラン軍司令官たちが世界の石油の約20%が通過するホルムズ海峡の封鎖を警告。世界の石油価格が即座に急騰した。",
        commentary: "The Strait of Hormuz is Egypt's Nile — a chokepoint the world depends on. When I controlled the grain of the Mediterranean, Rome could not afford to let Egypt fall. Iran understands this leverage. The question is whether they have the will to absorb the economic pain of exercising it.",
        commentary_ja: "ホルムズ海峡はエジプトのナイルだ——世界が依存するチョークポイント。私が地中海の穀物を掌握していたとき、ローマはエジプトを失うわけにはいかなかった。イランはこのレバレッジを理解している。問いは、それを行使することの経済的痛みを耐え抜く意志があるかどうかだ。",
        infographic: {
          type: "chart",
          title: "Global Oil Flow Through Hormuz",
          title_ja: "ホルムズ海峡を通過する世界の石油",
          data: [
            { label: "Hormuz", value: 20, color: "#f9de69" },
            { label: "Other routes", value: 80, color: "#2a3040" }
          ]
        }
      },
      {
        id: "s3",
        headline: "US Congress Pushes Back: No Authorization for War",
        headline_ja: "米議会が反発：戦争授権なし",
        summary: "Lawmakers from both parties challenged Trump's authority to strike Iran without congressional authorization, invoking the War Powers Resolution. The administration argued it had acted under emergency authority.",
        summary_ja: "両党の議員がトランプ大統領の議会授権なしのイラン攻撃権限に異議を唱え、戦争権限法を援用した。政権側は緊急権限に基づく行動と主張した。",
        commentary: "The Senate tried to stop me too. They called it illegal when I crossed the Rubicon. The difference is that I had an army. A president with an air force and no senate vote has crossed a very modern kind of Rubicon — and the question, as always, is what happens to those who object after the crossing succeeds.",
        commentary_ja: "元老院も私を止めようとした。ルビコン川を渡ったとき、彼らはそれを違法と呼んだ。違いは私には軍隊があったことだ。空軍を持ち上院の承認なしに行動した大統領は、非常に現代的なルビコン川を渡った——そしていつものように、問いは渡河が成功した後に反対者に何が起きるかだ。",
        infographic: {
          type: "bar",
          title: "War Powers: Presidential vs Congressional Authority",
          title_ja: "戦争権限：大統領権限vs議会権限",
          data: [
            { label: "Cases presidents acted without Congress (post-1945)", value: 125 },
            { label: "Times Congress invoked War Powers Resolution", value: 11 },
            { label: "Times president complied", value: 1 }
          ]
        }
      },
      {
        id: "s4",
        headline: "Ukraine Reconstruction Cost: $588 Billion",
        headline_ja: "ウクライナ復興コスト：5880億ドル",
        summary: "The World Bank and UN released their latest estimate of Ukraine's reconstruction costs: $588 billion — nearly three times the country's entire pre-war GDP. The question of who pays remains unresolved.",
        summary_ja: "世界銀行と国連がウクライナ復興コストの最新試算を発表：5880億ドル——戦前GDPの約3倍。誰が負担するかは未解決のままだ。",
        commentary: "After the Gallic Wars, I rebuilt. I built roads, redistributed land, reorganized the calendar. But I had Gaul's treasure to fund it. Ukraine's reconstruction requires the treasury of an empire that has not yet committed to providing one. This is not a recovery problem. It is a political will problem.",
        commentary_ja: "ガリア戦争後、私は再建した。道路を建設し、土地を再分配し、カレンダーを再編した。しかし財源にはガリアの宝があった。ウクライナの復興には、まだ提供を約束していない帝国の財源が必要だ。これは復興の問題ではない。政治的意志の問題だ。",
        infographic: {
          type: "comparison",
          title: "Ukraine Reconstruction vs Global Benchmarks",
          title_ja: "ウクライナ復興費用：グローバル比較",
          items: [
            { label: "Ukraine reconstruction needed", value: "$588B", highlight: true },
            { label: "Ukraine pre-war GDP", value: "$200B" },
            { label: "Marshall Plan (2024 dollars)", value: "$160B" },
            { label: "Iraq reconstruction (est.)", value: "$88B" }
          ]
        }
      },
      {
        id: "s5",
        headline: "Winter Paralympics Open in Italy — As Wars Continue",
        headline_ja: "冬季パラリンピック、イタリアで開幕——戦争が続く中",
        summary: "The Winter Paralympics opened in Milan-Cortina, Italy. Ukrainian athletes competed under extraordinary circumstances, many of them veterans of or displaced by the ongoing war.",
        summary_ja: "冬季パラリンピックがイタリアのミラノ＝コルティナで開幕。ウクライナの選手たちは、多くが進行中の戦争の退役軍人または避難民として、並外れた状況下で競技した。",
        commentary: "In Rome, we had the gladiatorial games during times of war — spectacle to distract a citizenry that did not want to contemplate what was being done in their name. I do not say the Paralympics are this. I say the instinct to celebrate athletic courage precisely when political courage is absent is very old, and not always innocent.",
        commentary_ja: "ローマでは戦時中に剣闘士競技があった——自分たちの名の下で何が行われているか見つめたくない市民の気を逸らすための見世物だ。パラリンピックがこれだとは言わない。ただ、政治的勇気が欠如しているまさにそのときに競技的勇気を称えようとする本能は非常に古く、常に無邪気ではないと言う。",
        infographic: {
          type: "map_highlight",
          title: "Active Conflicts During Paralympics Week",
          title_ja: "パラリンピック開催週の紛争状況",
          regions: ["Ukraine", "Iran", "Gaza", "Sudan", "Myanmar"]
        }
      }
    ]
  },
  {
    id: "ep002",
    number: "002",
    personalityId: "napoleon",
    weekOf: "2026-03-09",
    weekOf_en: "Week of March 9, 2026",
    weekOf_ja: "2026年3月9日週",
    podcastUrl: "https://open.spotify.com/episode/1nevvbgr82l808bEF8A52p",
    youtubeUrl: "https://youtu.be/KIpMMqqKzvw",
    thumbnail: "assets/img/ep002-thumb.jpg",
    title: "Napoleon on the New Supreme Leader, $120 Oil & The Art of Economic War",
    title_ja: "ナポレオンが斬る——新最高指導者、原油120ドル、経済戦争の技法",
    subtitle: "Iran's New Leader · Oil Crisis · G7 Emergency Summit · Stagflation Returns",
    subtitle_ja: "イランの新指導者 · 石油危機 · G7緊急サミット · スタグフレーション復活",
    stories: [
      {
        id: "s1",
        headline: "Iran Installs New Supreme Leader: Mojtaba Khamenei",
        headline_ja: "イラン、新最高指導者にモジュタバー・ハーメネイーを選出",
        summary: "Iran's Assembly of Experts convened an emergency pre-dawn session and elevated Mojtaba Khamenei — the 49-year-old son of the late Supreme Leader — to lead the Islamic Republic. Trump dismissed him as a 'lightweight.' Iran called it a revolution in continuity.",
        summary_ja: "イラン専門家会議が緊急の夜明け前会議を開催し、故最高指導者の49歳の息子モジュタバー・ハーメネイーをイスラム共和国の最高指導者に選出した。トランプはこれを「軽量級」と一蹴。イラン側は「継続の革命」と呼んだ。",
        commentary: "Dynasticism dressed as revolution — I know this play well. I crowned myself Emperor after a Republic. The question is not the legitimacy of the succession but whether the new leader has his own army, his own loyalty networks, his own authority that is not merely inherited. A son placed on a throne by emergency vote is a regent, not a sovereign, until he earns it himself.",
        commentary_ja: "革命を装った王朝主義——私はこの手をよく知っている。私は共和政の後に自ら皇帝となった。問いは継承の正当性ではなく、新しい指導者が独自の軍隊、独自の忠誠ネットワーク、単なる相続ではない独自の権威を持っているかどうかだ。緊急投票で王位に就いた息子は、自ら獲得するまでは君主ではなく摂政だ。",
        infographic: {
          type: "timeline",
          title: "Iran's Supreme Leadership",
          title_ja: "イランの最高指導者の系譜",
          items: [
            { year: "1979", event: "Ayatollah Khomeini becomes first Supreme Leader after Islamic Revolution" },
            { year: "1989", event: "Ali Khamenei appointed Supreme Leader after Khomeini's death" },
            { year: "Mar 2026", event: "Ali Khamenei killed in US-Israeli strikes" },
            { year: "Mar 9, 2026", event: "Mojtaba Khamenei elected Supreme Leader by emergency vote" }
          ]
        }
      },
      {
        id: "s2",
        headline: "Oil Hits $120 a Barrel — Stagflation Fears Return",
        headline_ja: "原油が1バレル120ドルに——スタグフレーション懸念が復活",
        summary: "Brent crude crossed $100, then $110, then briefly touched $120 as markets priced in a prolonged Hormuz closure. Wall Street had its worst week in nearly a year. Economists warned of 1970s-style stagflation.",
        summary_ja: "ブレント原油がホルムズ海峡長期封鎖を織り込み100ドル、110ドル、一時120ドルに達した。ウォール街は約1年ぶりの最悪週を記録。エコノミストたちは1970年代型スタグフレーションを警告した。",
        commentary: "The Continental System was my attempt to strangle Britain economically — to cut off its trade rather than defeat it on the battlefield. It failed, ultimately, because no blockade is airtight, and the economic pain fell on my own allies as much as my enemies. A Hormuz closure is the same logic applied to the modern world. The question is who runs out of tolerance first — the blockader or the blockaded.",
        commentary_ja: "大陸封鎖令はイギリスを経済的に締め上げようとした私の試みだった——戦場で敗北させるのではなく貿易を遮断しようとした。最終的には失敗した。完全な封鎖は不可能であり、経済的痛みは敵と同様に自国の同盟国にも降りかかったからだ。ホルムズの封鎖は現代世界に適用された同じ論理だ。問いは封鎖側と封鎖される側のどちらが先に忍耐を失うかだ。",
        infographic: {
          type: "chart",
          title: "Oil Price Trajectory — March 2026",
          title_ja: "原油価格推移——2026年3月",
          data: [
            { label: "Week 1 (pre-strike)", value: 72, color: "#4CAF50" },
            { label: "Strike day", value: 85, color: "#FFC107" },
            { label: "Week 2", value: 100, color: "#FF9800" },
            { label: "Week 3", value: 112, color: "#F44336" },
            { label: "Peak", value: 120, color: "#B71C1C" }
          ]
        }
      },
      {
        id: "s3",
        headline: "G7 Emergency Summit — Strategic Oil Reserves to Be Tapped",
        headline_ja: "G7緊急サミット——戦略石油備蓄の放出を決定",
        summary: "G7 finance ministers convened an emergency summit to coordinate tapping their strategic petroleum reserves — the first such action since the 2022 Ukraine crisis. The goal: prevent oil market panic from becoming a recession trigger.",
        summary_ja: "G7財務相が緊急サミットを開催し、戦略石油備蓄の協調放出を決定——2022年のウクライナ危機以来初の措置。目的は石油市場のパニックが景気後退の引き金になるのを防ぐことだ。",
        commentary: "Collective action among sovereign states in a moment of crisis is the most fragile thing in politics. I know this because my coalition in Europe fell apart precisely when it was most needed — each state calculating its own exit rather than the coalition's survival. The G7 will coordinate until it becomes costly. Then the coordination will dissolve, one country at a time.",
        commentary_ja: "危機の際の主権国家間の集団行動は政治で最も脆いものだ。私はこれを知っている。ヨーロッパの連合は最も必要な瞬間に崩壊した——各国が連合の生存ではなく自国の出口を計算したからだ。G7はコストがかかるまで協調する。そして協調は一国ずつ溶解していく。",
        infographic: {
          type: "comparison",
          title: "G7 Strategic Petroleum Reserves",
          title_ja: "G7戦略石油備蓄",
          items: [
            { label: "USA", value: "347M barrels", highlight: true },
            { label: "Japan", value: "140M barrels" },
            { label: "Germany", value: "45M barrels" },
            { label: "France", value: "38M barrels" },
            { label: "UK", value: "27M barrels" }
          ]
        }
      },
      {
        id: "s4",
        headline: "Trump: War Is 'Very Complete, Pretty Much' — Iran's IRGC Disagrees",
        headline_ja: "トランプ：戦争は「ほぼ完了」——イラン革命防衛隊は否定",
        summary: "President Trump declared the military operation against Iran 'very complete, pretty much,' suggesting the campaign was winding down. Hours later, Iran's Revolutionary Guard Corps vowed to 'fight on to total victory.'",
        summary_ja: "トランプ大統領はイランへの軍事作戦が「ほぼ完了した」と宣言し、作戦が終息に向かうことを示唆した。数時間後、イランの革命防衛隊は「完全勝利まで戦い続ける」と誓った。",
        commentary: "In war, the commander who announces victory before his enemy does is either correct or catastrophically wrong, with very little middle ground. I have been on both sides of this. The bulletin after Austerlitz was accurate. The bulletin after Moscow was not. The gap between what a leader says to his public and what is true in the field is the most dangerous terrain in any campaign.",
        commentary_ja: "戦争では、敵より先に勝利を宣言する司令官は正しいか壊滅的に間違っているかのどちらかで、中間はほとんどない。私は両方を経験した。アウステルリッツ後の発表は正確だった。モスクワ後の発表は違った。指導者が公衆に語ることと現場の真実の乖離が、あらゆる作戦で最も危険な地形だ。",
        infographic: {
          type: "timeline",
          title: "What Leaders Said vs What Happened",
          title_ja: "指導者が言ったこと vs 実際に起きたこと",
          items: [
            { year: "\"Mission Accomplished\" — Bush, 2003", event: "Iraq War continued 8 more years" },
            { year: "\"War in days\" — US officials, Gulf War I, 1991", event: "Accurate — ended in 100 hours" },
            { year: "\"Home before Christmas\" — WWI, 1914", event: "War lasted 4 years" },
            { year: "\"Very complete\" — Trump, March 2026", event: "War entered week 4, then 5..." }
          ]
        }
      },
      {
        id: "s5",
        headline: "Dow Jones Worst Weekly Decline Since Tariff Shock",
        headline_ja: "ダウ平均、関税ショック以来最大の週次下落",
        summary: "The Dow Jones Industrial Average recorded its biggest weekly decline since Trump's tariff shock in April 2025. Markets were pricing in a scenario — prolonged conflict, persistent oil shock, rising inflation — that Washington was explicitly denying.",
        summary_ja: "ダウ平均株価が2025年4月のトランプ関税ショック以来最大の週次下落を記録した。市場は——長期紛争、持続的な石油ショック、上昇するインフレ——ワシントンが明示的に否定しているシナリオを織り込んでいた。",
        commentary: "Markets are not propaganda — they are the aggregate judgment of thousands of private actors making decisions about their own money. When markets disagree with governments, the government is usually wrong. I learned this when the Bank of France was running out of specie and I was still issuing optimistic bulletins from the front. The Dow knows something the White House is not saying.",
        commentary_ja: "市場はプロパガンダではない——自分の金に関する意思決定を行う何千もの民間主体の集合的判断だ。市場が政府と意見が分かれるとき、政府が通常間違っている。フランス銀行が正貨を使い果たしていたとき、私はまだ前線から楽観的な速報を出していた——そのとき私はこれを学んだ。ダウはホワイトハウスが言っていない何かを知っている。",
        infographic: {
          type: "chart",
          title: "Dow Jones — March 2026 Weekly Performance",
          title_ja: "ダウ平均——2026年3月週次パフォーマンス",
          data: [
            { label: "Week -2", value: 2.1, color: "#4CAF50" },
            { label: "Week -1", value: 0.8, color: "#4CAF50" },
            { label: "Strike week", value: -3.2, color: "#F44336" },
            { label: "Week of Mar 9", value: -5.7, color: "#B71C1C" }
          ]
        }
      }
    ]
  },
  {
    id: "ep003",
    number: "003",
    personalityId: "saladin",
    weekOf: "2026-03-16",
    weekOf_en: "Week of March 16, 2026",
    weekOf_ja: "2026年3月16日週",
    podcastUrl: "https://open.spotify.com/episode/3ZxeIIIFZxQGOQxClyrIJK",
    youtubeUrl: "https://youtu.be/BJxEuuTXu6U",
    thumbnail: "assets/img/ep003-thumb.jpg",
    title: "Saladin on Lebanon, the War's Third Week & Hollywood at War",
    title_ja: "サラディンが斬る——レバノン、戦争3週目、ハリウッドと戦争",
    subtitle: "1M Displaced in Lebanon · Iran Week Three · Allies Refuse Hormuz · Oscars at War",
    subtitle_ja: "レバノン100万人避難 · イラン戦争第3週 · 同盟国の拒絶 · 戦争の中のオスカー",
    stories: [
      {
        id: "s1",
        headline: "Israel Launches Lebanon Ground Operation — One Million Displaced",
        headline_ja: "イスラエル、レバノンで地上作戦——100万人超が家を追われる",
        summary: "Israel launched ground operations in southern Lebanon, displacing over one million people — nearly one in five Lebanese. Defense Minister Katz stated that residents would not return until Israel deemed it safe. The UN called the displacement catastrophic.",
        summary_ja: "イスラエルが南レバノンで地上作戦を開始し、100万人超——レバノン人の約5人に1人——が避難を余儀なくされた。カッツ国防相はイスラエルが安全と判断するまで住民は戻れないと発言。国連はこの避難を「壊滅的」と表現した。",
        commentary: "A city you have emptied is not a city you have won. It is a wound. And wounds do not stay empty — they fill with resentment, with memory, with the children of the displaced who grow up knowing only one story. When I took Jerusalem in 1187, I was urged to empty it. I refused. Not from sentiment — from strategy. A city held by consent is held. A city held by fear is a garrison waiting to fall.",
        commentary_ja: "空にした都市は勝ち取った都市ではない。それは傷だ。そして傷は空のままではいられない——憤りで、記憶で、ただ一つの物語だけを知って育つ避難民の子供たちで満たされる。1187年にエルサレムを攻略したとき、私は街を空にするよう迫られた。拒否した。感傷からではない——戦略から。同意によって保たれた都市は保たれる。恐怖で保たれた都市は崩落を待つ駐屯地だ。",
        infographic: {
          type: "comparison",
          title: "Lebanon Displacement in Context",
          title_ja: "レバノン避難の規模：文脈で見る",
          items: [
            { label: "Displaced in Lebanon (2026)", value: "1,000,000+", highlight: true },
            { label: "Lebanon total population", value: "5,300,000" },
            { label: "% displaced", value: "~19%" },
            { label: "2006 Lebanon war displaced", value: "974,000" }
          ]
        }
      },
      {
        id: "s2",
        headline: "Iran-US War Enters Week Three — Six Americans Dead in Iraq",
        headline_ja: "米・イラン戦争、第3週に——イラクで米兵6人死亡",
        summary: "The conflict entered its third week. Iran struck back against three US military bases using missiles and drones, killing six American service members in Iraq. Iran's FM denied requesting a ceasefire, contradicting Trump's claims.",
        summary_ja: "紛争が第3週に突入。イランがミサイルとドローンで米軍基地3か所を攻撃し、イラクで米兵6人が死亡した。イランの外務大臣はトランプの発言に反し、停戦を要求したとの主張を否定した。",
        commentary: "A third week tells me the first week was a lie. Not necessarily a deliberate one — optimism in war is natural, sometimes necessary. But a war that is 'very complete' does not kill soldiers in its third week. The deeper problem is this: wars begun without clear political objectives do not end on a timeline. They end when both sides calculate that the cost has exceeded what they sought to gain. That calculation has not yet been made.",
        commentary_ja: "第3週は、第1週が嘘だったことを告げる。必ずしも意図的な嘘ではない——戦争における楽観主義は自然で、時に必要だ。しかし「ほぼ完了した」戦争は第3週に兵士を殺さない。より深い問題はこれだ：明確な政治目標なしに始められた戦争は予定通りには終わらない。双方がコストが得ようとしたものを超えたと計算したときに終わる。その計算はまだなされていない。",
        infographic: {
          type: "bar",
          title: "US Military Casualties by War — First 3 Weeks",
          title_ja: "戦争別米軍死者数——最初の3週間",
          data: [
            { label: "Gulf War I (1991)", value: 35 },
            { label: "Iraq War (2003)", value: 65 },
            { label: "Iran War (2026)", value: 9 }
          ]
        }
      },
      {
        id: "s3",
        headline: "Trump Demands Allies Guard Hormuz — They Decline",
        headline_ja: "トランプ、同盟国にホルムズ護衛を要求——拒否される",
        summary: "President Trump publicly demanded that allies send warships to the Strait of Hormuz to help secure oil shipping lanes. European nations did not commit. Japan, which imports nearly 90% of its oil from the Gulf, stayed silent. The G7 preferred economic responses.",
        summary_ja: "トランプ大統領が同盟国に石油輸送路確保のためホルムズへ軍艦を派遣するよう公開要求。欧州諸国は約束せず。湾岸から石油輸入の約90%を依存する日本も沈黙。G7は経済的対応を優先した。",
        commentary: "I spent years building the coalition that took Jerusalem. I know what it means to ask for help and receive silence. America began this war without asking its allies. It is now surprised they will not share the cost. This is not ingratitude — this is logic. An ally is not obligated to subsidize a decision they were excluded from making.",
        commentary_ja: "私はエルサレムを攻略する連合を築くのに数年費やした。助けを求めて沈黙が返ってきたときの意味を知っている。アメリカは同盟国に聞かずにこの戦争を始めた。今、彼らがコストを分担しないことに驚いている。これは恩知らずではない——論理だ。決定から除外された同盟国にはそれを補助する義務はない。",
        infographic: {
          type: "chart",
          title: "Japan's Oil Import Dependency on Hormuz",
          title_ja: "日本のホルムズ経由石油輸入依存度",
          data: [
            { label: "Via Hormuz", value: 87, color: "#f9de69" },
            { label: "Other sources", value: 13, color: "#2a3040" }
          ]
        }
      },
      {
        id: "s4",
        headline: "Oscars 2026 — 'Free Palestine' on Hollywood's Biggest Stage",
        headline_ja: "オスカー2026——「フリー・パレスチナ」、ハリウッド最大の舞台に",
        summary: "The 98th Academy Awards were shaped by the ongoing wars. A Palestinian filmmaker was denied a US visa. An actor called for a free Palestine. Best Picture went to 'One Battle After Another' — about a revolutionary fighting for his daughter's safety.",
        summary_ja: "第98回アカデミー賞は進行中の戦争によって形作られた。パレスチナ人監督が米国ビザを拒否された。俳優がパレスチナ解放を訴えた。作品賞は娘の安全のために戦う革命家の物語「ワン・バトル・アフター・アナザー」に輝いた。",
        commentary: "In my time, poets wrote of our battles — some for, some against. Culture is always a secondary front in any war, but it is not a minor one. The denial of a visa to a filmmaker says more about the political tenor of a society than any speech. A government that fears an artist's presence at an awards ceremony is a government that has already lost the argument it is trying to win.",
        commentary_ja: "私の時代、詩人たちが戦いを歌った——賛同する者も、反対する者も。文化は常にいかなる戦争においても第二戦線だが、些細ではない。映画監督へのビザ拒否は、いかなる演説よりも社会の政治的風潮を物語る。授賞式でのアーティストの存在を恐れる政府は、すでに勝とうとしている議論を失っている。",
        infographic: {
          type: "timeline",
          title: "Hollywood & War: Historic Moments",
          title_ja: "ハリウッドと戦争：歴史的な瞬間",
          items: [
            { year: "1973", event: "Marlon Brando refuses Oscar, sends Native American activist" },
            { year: "2003", event: "Michael Moore denounces Iraq War at Oscars: 'Shame on you'" },
            { year: "2024", event: "Gaza war dominates ceremony; multiple statements from stage" },
            { year: "2026", event: "Palestinian filmmaker denied visa; 'Free Palestine' from stage" }
          ]
        }
      },
      {
        id: "s5",
        headline: "Anti-Islamic Rhetoric Rises in US — Afghan Ally Dies in ICE Custody",
        headline_ja: "米国で反イスラム言説が増加——ICE拘置中にアフガン同盟者が死亡",
        summary: "As the war continued, PBS reported a sharp rise in anti-Islamic rhetoric from Republican politicians. An Afghan asylum seeker who had worked with US Special Forces died in ICE custody within 24 hours of detention. He left a wife and six children.",
        summary_ja: "戦争が続く中、PBSが共和党政治家からの反イスラム的言説の急増を報告した。米軍特殊部隊と共に働いたアフガン人亡命申請者が拘束から24時間以内にICE拘置中に死亡した。妻と6人の子供を残した。",
        commentary: "I fought Christians. I employed Christians. I returned the keys of churches to Christian clergy when I took Jerusalem. Not from weakness — from the understanding that a ruler who governs by religious hatred makes enemies faster than he can kill them. The Afghan who died in ICE custody worked for America. He was not an enemy. He was a creditor. And America just defaulted on the debt.",
        commentary_ja: "私はキリスト教徒と戦った。キリスト教徒を雇った。エルサレムを攻略したとき、教会の鍵をキリスト教聖職者に返した。弱さからではない——宗教的憎悪で統治する支配者は殺せる速さより早く敵を作るという理解から。ICE拘置中に死んだアフガン人はアメリカのために働いた。彼は敵ではなかった。債権者だった。そしてアメリカは今その債務を踏み倒した。",
        infographic: {
          type: "bar",
          title: "Afghan SIV Applicants Awaiting US Entry",
          title_ja: "米国入国待ちのアフガン特別移民ビザ申請者",
          data: [
            { label: "SIV applicants in pipeline (2024)", value: 150000 },
            { label: "Processed per year (avg)", value: 18000 },
            { label: "Years to clear backlog", value: 8 }
          ]
        }
      }
    ]
  },
  {
    id: "ep004",
    number: "004",
    personalityId: "cleopatra",
    weekOf: "2026-03-28",
    weekOf_en: "Week of March 28, 2026",
    weekOf_ja: "2026年3月28日週",
    podcastUrl: "https://open.spotify.com/episode/0zafyosYkquxibhZdN9yHK",
    youtubeUrl: "https://youtu.be/uPUv790cZD0",
    thumbnail: "assets/img/ep004-thumb.jpg",
    title: "Cleopatra on Hormuz, the 1-in-7 Problem & the Library of the Future",
    title_ja: "クレオパトラが斬る——ホルムズ、7か国に1か国の問題、未来の図書館",
    subtitle: "Ceasefire Collapse · UN Women Report · WTO Crisis · China's AI Plan · Court Revolt",
    subtitle_ja: "停戦決裂 · 国連女性報告書 · WTO危機 · 中国AI計画 · 司法の反旗",
    stories: [
      {
        id: "s1",
        headline: "Iran Rejects US Peace Plan — Hormuz Remains Closed into Week Four",
        headline_ja: "イランが米和平案を拒否——ホルムズ、第4週も封鎖継続",
        summary: "Iran formally rejected the US 15-point peace proposal, calling it 'maximalist and unreasonable.' The proposal included demands for the dismantlement of Iran's nuclear program, the withdrawal of IRGC forces from regional proxy networks, and binding sovereignty guarantees for the Strait of Hormuz. Tehran issued its own counterproposal demanding full reparations for the US-Israeli strikes, unconditional recognition of Iranian sovereignty over the Strait, and the lifting of all sanctions before any negotiation begins. Pakistan's foreign minister is serving as a quiet back-channel mediator — the only party currently in contact with both sides. The Strait has now been closed for 28 days. Global oil prices remain above $115 per barrel. Alternative shipping routes through the Cape of Good Hope and overland pipelines are being activated at emergency pace.",
        summary_ja: "イランが米国の15項目の和平案を正式に「最大主義的で不合理」として拒否した。この提案にはイランの核プログラムの解体、IRGC部隊の地域代理ネットワークからの撤退、ホルムズ海峡に関する拘束力ある主権保証要求が含まれていた。テヘランは独自の対案として、米・イスラエルによる攻撃の完全賠償、海峡に対するイランの主権の無条件承認、いかなる交渉開始前の全制裁解除を要求した。パキスタン外相が静かな非公式仲介役を務め——現在、双方と接触している唯一の当事者だ。海峡の封鎖は28日目に入った。世界の原油価格は依然115ドル超。喜望峰経由の代替航路と陸上パイプラインが緊急ペースで稼働している。",
        commentary: "Egypt fed Rome.\n\nLet me say that plainly, because it tends to be forgotten in accounts that prefer to focus on my relationships with powerful men rather than the strategic foundations of my kingdom. Egypt produced the grain that sustained the Roman population. The Nile gave us a harvest that no other territory in the Mediterranean could match. Caesar did not come to Alexandria because he found me charming. He came because he could not afford for Egypt to fall into the wrong hands.\n\nThat is what a chokepoint is. It is not merely geography. It is necessity. The Strait of Hormuz is not valuable because it is narrow. It is valuable because the world chose to build its energy architecture around what flows through it. Whoever holds that strait does not need an army as large as Rome's. They need only the credibility to close it — and the willingness to absorb the pain of doing so.\n\nIran has demonstrated both.\n\nNow — to the peace proposal. The Americans offered fifteen points. Iran called them maximalist and unreasonable, and issued a counterproposal demanding reparations and sovereignty guarantees. The gap is vast, we are told.\n\nOf course it is. That is not a failure of diplomacy. That is diplomacy.\n\nNo ruler who has not yet been broken accepts terms that require them to dismantle what they spent decades building as the condition of peace. I know this because I sat across from Julius Caesar — a man who had just defeated his rival in civil war and commanded the most powerful military force in the world — and I did not offer him my surrender. I offered him an alliance.\n\nThe question for any mediator — and Pakistan is wise to play this role quietly — is not whether the gap can be bridged. Gaps can always be bridged. The question is whether both parties have reached the point at which continued fighting costs more than the terms on the table. That point has not yet arrived.\n\nIt will. It always does.\n\nWhat concerns me more is this: the Strait is not merely an instrument of war. It is an instrument of trade. Every week it remains closed, the countries that depend on it build alternatives — new routes, new suppliers, new relationships. Chokepoints derive their power from the belief that they cannot be circumvented. The longer a chokepoint is closed, the more the world learns to move around it.\n\nEgypt made this mistake with Rome, in the end. We believed our grain was irreplaceable. Rome developed Sicilian and North African supply lines. Our leverage diminished precisely because we held it too long without resolution.\n\nIran should study that history.\n\nChokepoint power is real. But it has a half-life.",
        commentary_ja: "エジプトはローマを養っていた。\n\nはっきり言おう。これは私の強力な男性との関係に焦点を当て、我が王国の戦略的基盤を忘れがちな記述の中でしばしば見過ごされる。エジプトはローマの人口を養う穀物を産出した。ナイル川は地中海の他のいかなる地域も匹敵できない収穫をもたらした。カエサルはアレクサンドリアに来たのは私が魅力的だったからではない。エジプトが間違った者の手に落ちることを許容できなかったからだ。\n\nそれがチョークポイントとは何かということだ。単なる地理ではない。必然性だ。ホルムズ海峡が価値を持つのは狭いからではない。世界がそこを通るものを中心にエネルギーの構造を築いたから価値がある。その海峡を掌握する者はローマほど大きな軍隊を必要としない。封鎖する信頼性と、そうすることの痛みを吸収する意志があれば十分だ。\n\nイランは両方を示した。\n\nさて、和平案について。アメリカは15項目を提示した。イランはそれを最大主義的で不合理と呼び、賠償と主権保証を求める対案を出した。ギャップは大きい、と言われている。\n\nもちろんそうだ。それは外交の失敗ではない。それが外交だ。\n\nまだ打ちのめされていない支配者は、平和の条件として数十年かけて築いたものを解体することを要求する条件を受け入れない。私はこれを知っている。内戦で敵を打ち破り世界最強の軍事力を指揮するユリウス・カエサルと向き合ったとき、私は降伏を提案しなかった。同盟を提案した。\n\nいかなる仲介者にとっても——パキスタンはこの役割を静かに果たすのが賢明だ——問いはギャップを埋められるかどうかではない。ギャップは常に埋められる。問いは双方が戦闘継続のコストがテーブルの条件を超えた時点に達したかどうかだ。その時点はまだ来ていない。\n\nいずれ来る。常にそうだ。\n\nより懸念するのはこれだ：海峡は戦争の道具だけではない。貿易の道具だ。封鎖が続くたびに、それに依存する国々は代替手段を構築する——新ルート、新サプライヤー、新関係。チョークポイントはそれを迂回できないという信念から力を得る。封鎖が長引くほど、世界はその周りを回ることを学ぶ。\n\nエジプトは結局ローマでこの誤りを犯した。我々の穀物は代替不可能だと信じた。ローマはシチリアと北アフリカの供給ラインを開発した。我々のレバレッジは、解決なしに保持しすぎたからこそ低下した。\n\nイランはその歴史を学ぶべきだ。\n\nチョークポイントの力は本物だ。しかし半減期がある。",
        infographic: {
          type: "chart",
          title: "Chokepoint Power Has a Half-Life",
          title_ja: "チョークポイントの力の半減期",
          data: [
            { label: "Egypt grain monopoly (lasted ~decades)", value: 40, color: "#f9de69" },
            { label: "OPEC oil embargo 1973 (months)", value: 6, color: "#FFA726" },
            { label: "Hormuz closure (ongoing)", value: 4, color: "#EF5350" }
          ]
        }
      },
      {
        id: "s2",
        headline: "UN Women: Only 1 in 7 Nations Led by a Woman — 130 Years to Parity",
        headline_ja: "国連女性機関：7か国に1か国のみ女性指導者——平等まであと130年",
        summary: "UN Women and the Inter-Parliamentary Union released their annual Women in Politics report: as of January 2026, only 28 of 195 countries are led by a woman as head of state or government — a fraction that has barely moved in a decade. Women's share of cabinet positions fell to 22.4%, a two-point decline from the previous year. Parliamentary speaker positions dropped by four percentage points, the first such decline in 21 years, driven largely by political reversals in Southeast Asia and Eastern Europe. At the current rate of progress, the report calculates gender parity in political leadership will not be achieved until 2156 — 130 years from now. The report attributes the stagnation not to a lack of qualified candidates, but to structural barriers in party nomination processes, campaign finance inequities, and persistent double standards in media coverage of women in power.",
        summary_ja: "国連女性機関と列国議会同盟が年次「女性と政治」報告書を発表した：2026年1月時点で、195か国のうち国家元首または政府首脳として女性が率いる国はわずか28か国——10年近くほとんど変化がない割合だ。女性の閣僚割合は前年比2ポイント減の22.4%に低下した。議会議長職は4ポイント減少し——主に東南アジアと東欧の政治的逆転により——21年ぶりの低下となった。現在の進歩のペースで、報告書は政治指導層における男女平等は2156年まで達成されないと計算している——今から130年後だ。報告書は停滞の原因を、有能な候補者の不足ではなく、政党の候補者指名プロセスの構造的障壁、選挙資金の不公平、権力を持つ女性に対するメディア報道の根強い二重基準に帰している。",
        commentary: "One in seven.\n\nI will tell you what this number means. It means that of every seven rulers who made decisions this week — decisions about war and peace, about tariffs and trade, about who receives aid and who does not — six of them were men.\n\nAnd the world expects us to find this surprising.\n\nI ruled Egypt for twenty-one years. I commanded armies. I managed a trade network that connected three continents. I conducted diplomacy with the two most powerful men alive — and I kept my kingdom independent for two decades at a time when Rome was absorbing every territory it touched.\n\nYou know what history chose to discuss?\n\nMy relationships with Caesar and Antony.\n\nNot the treaty terms I negotiated. Not the monetary policy I implemented — Egypt under my rule expanded its coinage system and stabilized its currency. Not the multilingual administration I built, or the fact that I was the first of my dynasty in three hundred years to speak to Egyptians in their own language. Not the Donations of Alexandria, by which I secured territory for my children that had not been under Egyptian control in generations.\n\nMy alliances with powerful men. That is what they remember. That is what they decided was the center of my story.\n\nAnd you wonder why one in seven nations is led by a woman.\n\nIt is not because women are less capable of leadership. I would invite anyone who believes that to explain to me how a less capable ruler kept Egypt independent for twenty-one years between two of the most aggressive powers the ancient world ever produced.\n\nIt is because the standards applied to women in power are not the standards applied to men.\n\nA man who forms alliances with powerful partners is called strategic. A woman who does the same is called something else entirely. A man who deploys his personal presence as a political instrument is called charismatic. A woman is called manipulative.\n\nA man who is defeated is a tragic figure. A woman who rises to power is an anomaly. An exception. A curiosity to be explained rather than a ruler to be reckoned with.\n\nOne hundred and thirty years.\n\nThey said this two thousand years ago, in different language. They said it one hundred years ago when the suffrage movements were in the streets. They say it now with charts and projections and working groups.\n\nThe projection always moves forward. Because the problem is not a pipeline problem or a representation problem. It is a recognition problem. The world does not yet fully accept that power, exercised by a woman, is still power — and not an exception to be explained, or a threat to be managed.\n\nI will not be triumphed over.\n\nI said that as I was dying. I say it now. Those of you in positions to change this number — change it. Not in a hundred and thirty years.\n\nNow.",
        commentary_ja: "7か国に1か国。\n\nこの数字が何を意味するか話そう。今週決断を下した7人の支配者のうち——戦争と平和、関税と貿易、誰が援助を受け誰が受けないかについての決断——6人は男性だということだ。\n\nそして世界はこれを意外だと思うことを期待している。\n\n私はエジプトを21年間統治した。軍を指揮した。三大陸を結ぶ貿易ネットワークを管理した。生きている最も強力な二人の男性と外交を行った——そして、ローマがその手の届くあらゆる領土を吸収していた時代に、20年間王国の独立を守り抜いた。\n\n歴史が語ることにしたものが何か知っているか？\n\nカエサルとアントニウスとの関係だ。\n\n私が交渉した条約の条件ではない。私が実施した金融政策でもない——私の統治下のエジプトは貨幣制度を拡大し通貨を安定させた。私が築いた多言語行政でもない、あるいは300年ぶりに王朝でエジプト人に自分たちの言語で語りかけた最初の人物であることでもない。私の子供たちのために何世代ものエジプト支配下になかった領土を確保したアレクサンドリアの贈り物でもない。\n\n強力な男性との同盟。それが彼らが覚えていることだ。それが彼らが私の物語の中心と決めたことだ。\n\nそれで7か国に1か国しか女性が率いていないことを不思議に思うのか。\n\n女性がリーダーシップに劣るからではない。そう信じる者に、古代世界が生んだ最も攻撃的な二つの勢力の間でエジプトの独立を21年間守り続けた支配者が劣るとどう説明できるか聞いてみたい。\n\n権力を持つ女性に適用される基準が、男性に適用される基準と同じではないからだ。\n\n強力なパートナーと同盟を結ぶ男性は戦略家と呼ばれる。同じことをする女性はまったく別の何かと呼ばれる。個人の存在感を政治的道具として使う男性はカリスマと呼ばれる。女性は操り好みと呼ばれる。\n\n敗れた男性は悲劇的な人物だ。権力に就く女性は異常だ。例外。向き合うべき支配者としてではなく、説明されるべき奇異として。\n\n130年。\n\n2000年前、異なる言葉でこれが言われた。100年前、参政権運動が街に溢れたときにも言われた。今は図表と予測とワーキンググループで言われている。\n\n予測は常に前に動く。なぜなら問題はパイプラインの問題や代表の問題ではないからだ。認識の問題だ。世界はまだ、女性によって行使される権力は依然として権力であり——説明されるべき例外でも、管理されるべき脅威でもない——ということを完全に受け入れていない。\n\n私は凱旋行列に引き出されはしない。\n\n死にながらそう言った。今もそう言う。この数字を変える立場にある者は——変えろ。130年後ではなく。\n\n今。",
        infographic: {
          type: "comparison",
          title: "Women in Political Leadership — 2026",
          title_ja: "政治指導層における女性——2026年",
          items: [
            { label: "Nations led by women", value: "28 / 195 (14%)", highlight: true },
            { label: "Nations never led by a woman", value: "101" },
            { label: "Women in cabinet roles", value: "22.4%" },
            { label: "Years to parity (current pace)", value: "130" }
          ]
        }
      },
      {
        id: "s3",
        headline: "WTO MC14 Opens in Yaoundé — Multilateral Trade Order Under Pressure",
        headline_ja: "WTO第14回閣僚会議、ヤウンデで開幕——多国間貿易秩序に圧力",
        summary: "The WTO's 14th Ministerial Conference — the first ever held on African soil — opened in Yaoundé, Cameroon, with Director-General Ngozi Okonjo-Iweala calling for a 'renewal of faith' in multilateral trade. The conference faces deep structural fault lines: agricultural subsidy disputes between the US, EU, and a bloc of developing nations remain unresolved after three ministerial cycles; the fisheries subsidies agreement reached at MC12 is stalling in ratification; and the e-commerce moratorium — which prevents developing nations from taxing digital services from US and European tech giants — is being challenged by India, South Africa, and Indonesia. The backdrop is historically pointed: the US Supreme Court this week ruled Trump's unilateral IEEPA tariffs unconstitutional, forcing the largest WTO member to confront the gap between its proclaimed commitment to rules-based trade and its recent conduct.",
        summary_ja: "WTO第14回閣僚会議——アフリカで開催される史上初の閣僚会議——がカメルーンのヤウンデで開幕した。ンゴジ・オコンジョ=イウェアラ事務局長は多国間貿易への「信頼の刷新」を訴えた。この会議は深刻な構造的断層に直面している：米国、EU、途上国グループ間の農業補助金紛争は3回の閣僚会議サイクルを経て未解決のまま；MC12で合意した漁業補助金合意は批准で行き詰まっており；電子商取引モラトリアム——途上国が米欧テック大手のデジタルサービスに課税することを妨げる——はインド、南アフリカ、インドネシアが異議を唱えている。背景は歴史的に鋭い：米最高裁は今週、トランプの一方的なIEEPA関税を違憲と判断し、最大のWTO加盟国をルールに基づく貿易への表明した約束と最近の行動の乖離に直面させた。",
        commentary: "They are meeting in Africa to save rules that were written without Africa.\n\nI say this not as a criticism of the Director-General — she is clearly a formidable woman, and I note with approval that she was chosen for this role — but as a structural observation. The rules-based trading order that the WTO was built to enforce reflects the priorities of the post-war Western world. The nations that had the most to gain from those rules shaped them most heavily.\n\nThis is how all trade regimes work. It is how all legal systems work. It is how Alexandria worked.\n\nWe were the center of Mediterranean trade for three centuries. I can tell you what rules-based trade looks like from the inside. The rules are real. They create predictability. They reduce friction. They allow merchants to plan across years rather than weeks. These are genuine goods.\n\nBut the rules also have architects. And the architects build in the interests of the architecturally powerful.\n\nThe deeper question before Yaoundé is this: are the nations that were not at the table when the rules were written willing to defend a system built without their input — at precisely the moment when the nations that did write those rules are now breaking them themselves?\n\nThe United States imposed tariffs unilaterally. Its own Supreme Court has now ruled those tariffs illegal. The largest power in the system — the one that insisted most loudly on rules-based order — broke the rules when it was convenient, and then asked the courts to clean up the mess.\n\nIn my time, Rome had a similar relationship with its own laws. Roman law was magnificent — detailed, consistent, sophisticated. And Rome applied it selectively, to those it chose to recognize as legal persons, and suspended it for those it chose to conquer.\n\nThe challenge for Yaoundé is this: you cannot rebuild trust in a multilateral system while the most powerful actor in that system is still demonstrating that the rules are optional for the powerful.\n\nThe effort is worth making. I do not say otherwise.\n\nI say only: make it with clear eyes about what you are actually confronting.",
        commentary_ja: "彼らはアフリカなしで作られたルールを守るためにアフリカで集まっている。\n\nこれを事務局長への批判として言うのではない——彼女は明らかに手強い女性であり、この役職に選ばれたことを承認をもって注目する——しかし構造的な観察として言う。WTOが強制するために構築されたルールに基づく貿易秩序は、戦後西側世界の優先事項を反映している。そのルールから最も得られる国々がそれを最も強く形成した。\n\nこれはすべての貿易体制の仕組みだ。すべての法体系の仕組みだ。アレクサンドリアもそうだった。\n\n我々は300年間地中海貿易の中心だった。内側からルールに基づく貿易がどのようなものか話せる。ルールは本物だ。予測可能性を生む。摩擦を減らす。商人が週単位ではなく年単位で計画を立てることを可能にする。これらは本物の利益だ。\n\nしかしルールには設計者もいる。そして設計者は構造的に力を持つ者の利益のために作り込む。\n\nヤウンデの前の深い問いはこれだ：ルールが作られたときにテーブルについていなかった国々は、今やそのルールを書いた国々自身がそれを破っているまさにその瞬間に、自らの入力なしに構築されたシステムを守ることを厭わないか？\n\n米国は一方的に関税を課した。自国の最高裁判所が今その関税を違法と判決した。システムの最大の力——ルールに基づく秩序を最も大声で主張した国——は都合が良いときにルールを破り、後始末を裁判所に任せた。\n\n私の時代、ローマは自国の法律と同様の関係にあった。ローマ法は素晴らしかった——詳細で、一貫していて、洗練されていた。そしてローマはそれを選択的に適用した、法的人格として承認することにした者には、そして征服することにした者には停止した。\n\nヤウンデの課題はこれだ：最も強力なアクターがまだルールは強者にとって任意だと示し続けている間は、多国間システムへの信頼を再構築することはできない。\n\n努力する価値はある。そうでないとは言わない。\n\nただ言う：実際に直面していることについて、明確な目で行え。",
        infographic: {
          type: "timeline",
          title: "WTO Ministerial Conferences — Where & Who Was in the Room",
          title_ja: "WTO閣僚会議——開催地と参加者",
          items: [
            { year: "MC1, 1996", event: "Singapore — First ministerial, dominated by US/EU agenda" },
            { year: "MC3, 1999", event: "Seattle — Protests collapse talks; developing nations walk out" },
            { year: "MC5, 2003", event: "Cancún — African bloc walkout on agriculture" },
            { year: "MC14, 2026", event: "Yaoundé — First African host. Same structural tensions." }
          ]
        }
      },
      {
        id: "s4",
        headline: "China's 15th Five-Year Plan: AI 13× More Than Semiconductors",
        headline_ja: "中国第15次五カ年計画：AI言及が半導体の13倍",
        summary: "China's National People's Congress adopted the 15th Five-Year Plan (2026–2030), with artificial intelligence as its dominant strategic theme — referenced more than 130 times in the document, compared to roughly 10 mentions of semiconductors. The GDP growth target of 4.5–5% is ambitious given current global headwinds. The plan designates AI as a 'foundational national capability' rather than a sector, with emphasis on AI applications across governance, agriculture, defense, healthcare, and scientific research — not merely in the technology industry. Independent analysts at the Carnegie Endowment noted: 'Washington is fighting a chip war. Beijing has already moved the battlefield.' The plan also commits $200 billion in state funding for AI infrastructure over the plan period and establishes a national AI governance framework that is expected to become a template for countries in the Global South.",
        summary_ja: "中国の全国人民代表大会が第15次五カ年計画（2026〜2030年）を採択した。人工知能が支配的な戦略テーマとなっており——文書中で130回以上言及され、半導体の約10回の言及と比較される。4.5〜5%のGDP成長目標は現在のグローバルな逆風を考えると野心的だ。この計画はAIを単なるセクターではなく「国家の基盤的能力」として指定し、テクノロジー産業だけでなく、ガバナンス、農業、防衛、医療、科学研究全体へのAI応用を重視する。カーネギー国際平和財団の独立アナリストたちは指摘する：「ワシントンはチップ戦争を戦っている。北京はすでに戦場を移した。」この計画はまた、計画期間中のAIインフラに2000億ドルの国家資金を投入し、グローバルサウスの国々のモデルとなることが期待される国家AIガバナンス枠組みを設立する。",
        commentary: "The Library of Alexandria.\n\nI know you expect me to speak of it with sentiment. I will not. I will speak of it as what it was: a strategic investment in epistemic supremacy.\n\nMy Ptolemaic ancestors built the Library not because they loved learning — though some of them did — but because they understood that the kingdom which controls the world's knowledge controls the terms of every conversation. Every scientific advance, every philosophical framework, every map of every coastline, every agricultural technique — if it was written down anywhere in the known world, Alexandria attempted to obtain a copy.\n\nShips arriving in Alexandria's harbor were required to surrender any scrolls for copying before they were returned. We did not apologize for this. Knowledge was a resource. We treated it as one.\n\nChina's Five-Year Plan understands this.\n\nArtificial intelligence referenced thirteen times more than semiconductors. This tells you something important about the difference between a tactical understanding and a strategic one. Semiconductors are a tactical asset — a component in a supply chain, subject to embargo, to export controls, to the accidents of geography. Artificial intelligence is something else entirely. It is a force multiplier for everything: for military capability, for economic productivity, for governance, for scientific research.\n\nA kingdom that leads in AI does not merely have better tools. It has better decisions. Faster decisions. Decisions made with more information than its rivals can access.\n\nThis is what the Library was. Not a collection of scrolls. An advantage machine.\n\nWashington is fighting over components. Beijing is building the capability that makes components secondary. The analyst you quoted is correct: the battlefield has already moved.\n\nRome was always a tactical power — devastating in the short engagement, flexible in execution. But it was reactive. It responded to threats with force. It did not invest in the kind of long-range thinking that builds civilizational advantage across generations.\n\nAlexandria did. And we remained the intellectual center of the world for three hundred years.\n\nFive years is a short plan. But the discipline of planning five years forward — consistently, generation after generation — is what separates institutions from events.\n\nThe question for Washington is not how to win the chip war.\n\nIt is whether it understands that the chip war is already the previous war.",
        commentary_ja: "アレクサンドリア図書館。\n\n感傷をもって語ることを期待しているのを知っている。そうしない。それが何であったかとして語ろう：知的覇権への戦略的投資。\n\nプトレマイオスの先祖が図書館を建てたのは学問を愛したからではない——一部の者はそうだったが——しかし世界の知識を支配する王国があらゆる会話の条件を支配することを理解していたからだ。すべての科学的進歩、すべての哲学的枠組み、すべての海岸線の地図、すべての農業技術——既知の世界のどこかに書かれていれば、アレクサンドリアはコピーの入手を試みた。\n\nアレクサンドリアの港に到着した船は返却前にコピーのために巻物を引き渡すことを求められた。我々はこれを謝罪しなかった。知識は資源だった。我々はそのように扱った。\n\n中国の五カ年計画はこれを理解している。\n\n半導体より13倍多く言及される人工知能。これは戦術的な理解と戦略的な理解の違いについて重要なことを伝える。半導体は戦術的資産だ——サプライチェーンの部品であり、禁輸に、輸出規制に、地理の偶然に左右される。人工知能はまったく別のものだ。あらゆるものへの力の乗数だ：軍事能力、経済生産性、ガバナンス、科学研究のために。\n\nAIをリードする王国は単により良い道具を持つのではない。より良い決断を持つ。より速い決断を。ライバルがアクセスできる以上の情報で行われる決断を。\n\nこれが図書館だったものだ。巻物のコレクションではない。優位性の機械だ。\n\nワシントンは部品をめぐって戦っている。北京は部品を二次的にする能力を構築している。引用したアナリストは正しい：戦場はすでに移動した。\n\nローマは常に戦術的な力だった——短期的な交戦では壊滅的で、実行において柔軟だった。しかし反応的だった。脅威に力で対応した。世代を超えて文明的優位性を構築する種類の長期的思考に投資しなかった。\n\nアレクサンドリアはした。そして我々は300年間世界の知的中心であり続けた。\n\n5年は短い計画だ。しかし5年先を計画する規律——一貫して、世代から世代へ——それが制度を出来事から分けるものだ。\n\nワシントンへの問いはチップ戦争にどう勝つかではない。\n\nチップ戦争がすでに前の戦争だと理解しているかどうかだ。",
        infographic: {
          type: "comparison",
          title: "China 15th Five-Year Plan — Key Emphases",
          title_ja: "中国第15次五カ年計画——主要重点",
          items: [
            { label: "AI references in plan", value: "130+", highlight: true },
            { label: "Semiconductor references", value: "~10" },
            { label: "GDP growth target", value: "4.5–5%" },
            { label: "Carbon intensity reduction target", value: "17% by 2030" }
          ]
        }
      },
      {
        id: "s5",
        headline: "SCOTUS Strikes Down Trump's Tariffs 6-3 — His Own Appointees Join",
        headline_ja: "最高裁、6対3でトランプ関税を違憲と判決——自身の任命判事も反旗",
        summary: "The US Supreme Court struck down President Trump's use of the International Emergency Economic Powers Act (IEEPA) to impose broad tariffs on imports from over 80 countries, ruling 6-3 that the executive had exceeded its statutory authority. Chief Justice John Roberts wrote the majority opinion, holding that IEEPA does not grant the president blanket authority to restructure the global trading system through executive action alone. Justices Neil Gorsuch and Amy Coney Barrett — both Trump appointees — joined the five-justice majority; Justices Thomas, Alito, and Kavanaugh dissented. The White House immediately announced it would pursue the same trade policy through alternative statutory channels, launching new investigations under Section 232 and Section 301 of existing trade law. Within 24 hours, 24 states filed new legal challenges targeting the administration's retaliatory tariffs. Roughly $300 billion in annual tariff revenue is in legal limbo pending further rulings.",
        summary_ja: "米最高裁判所は、トランプ大統領が国際緊急経済権限法（IEEPA）を使って80か国以上からの輸入品に広範な関税を課したことを6対3で違憲と判断し、行政府が法定権限を超えたと裁定した。ジョン・ロバーツ最高裁長官が多数意見を執筆し、IEEPAは大統領に行政行為だけで世界貿易システムを再編する包括的権限を付与していないと判示した。ニール・ゴーサッチ判事とエイミー・コニー・バレット判事——いずれもトランプの任命——が5名の多数派に加わった；トーマス、アリート、カバノー判事は反対意見を表明した。ホワイトハウスは即座に既存の貿易法の第232条および第301条に基づく新たな調査を開始し、代替的な法定ルートで同じ貿易政策を追求すると発表した。24時間以内に24州が政権の報復関税を標的とした新たな法的異議を申し立てた。年間約3000億ドルの関税収入が追加判決待ちの法的空白に置かれている。",
        commentary: "In the year 49 BC, I was driven from Alexandria by a palace faction that had convinced itself it was serving Egypt by removing me.\n\nMy brother's advisors — Pothinus, Achillas, Theodotus — believed that with me gone, they would control the throne through a child king. They had the palace guard. They had the treasury seals. They had every formal instrument of power.\n\nAnd they were wrong. Because formal power is not the same as actual power. And the institutions of a state are not the same as the state itself.\n\nI returned — with Caesar.\n\nI tell you this not to draw a direct parallel to a Supreme Court ruling — the situations differ in obvious ways — but because the underlying structural question is identical.\n\nWhen a ruler's own institutions constrain him, there are three possible responses.\n\nThe first is to accept the constraint as legitimate, adjust, and govern within the new limits. This is the healthy response. It is also the rarest.\n\nThe second is to fight the constraint — to attack the institution's legitimacy, to seek workarounds, to legislate new authority, to appoint more sympathetic members. This is the more common response. It usually fails, at great cost to the ruler and the institution both.\n\nThe third is to ignore the ruling entirely — to proceed as though the court had not spoken, and dare the institution to enforce itself.\n\nThe Trump administration appears to be pursuing the second path: launching new statutory investigations, applying the same trade policy through different mechanisms. This is predictable. It is also expensive. It consumes political capital and legitimacy with every iteration.\n\nBut here is what I find genuinely interesting.\n\nTwo of his own appointees joined the majority.\n\nGorsuch and Barrett did not rule against executive overreach because they forgot who placed them on the court. They ruled because the alternative — endorsing unlimited executive tariff authority — was a precedent they were not willing to create, even for a president they owed.\n\nThe advisors who drove me from Alexandria in 49 BC also believed they were serving a principle larger than any individual ruler. They were not — they were serving their own positions — but they believed it. The question for every ruler is not whether the institutions will eventually constrain you. They will. The question is whether you have governed in a way that earns genuine loyalty when the moment of constraint arrives.\n\nPothinus did not have that loyalty. The army followed Caesar. Caesar followed me.\n\nThe advisors who drive rulers from power rarely survive the return.",
        commentary_ja: "紀元前49年、私はエジプトから私を排除することでエジプトに奉仕していると自らを納得させた宮廷派閥によってアレクサンドリアから追われた。\n\n弟の顧問——ポティノス、アキッラス、テオドトス——は私がいなくなれば子供の王を通して王位を支配できると信じた。彼らは宮廷の衛兵を持っていた。財務の印章を持っていた。権力のあらゆる形式的な道具を持っていた。\n\nそして彼らは間違っていた。形式的な権力は実際の権力と同じではないから。国家の制度は国家そのものと同じではないから。\n\n私は戻った——カエサルと共に。\n\nこれを最高裁の判決への直接の類比として話すのではない——状況は明らかな点で異なる——しかし根底にある構造的問いが同じだからだ。\n\n支配者自身の制度が彼を制約するとき、3つの可能な対応がある。\n\n最初は制約を正当なものとして受け入れ、適応し、新しい限界の中で統治することだ。これは健全な対応だ。また最も稀でもある。\n\n2番目は制約と戦うことだ——制度の正当性を攻撃し、迂回路を探し、新たな権限を立法化し、より同情的な構成員を任命する。これはより一般的な対応だ。通常失敗し、支配者と制度の両方に大きなコストをかける。\n\n3番目は判決を完全に無視することだ——裁判所が語らなかったかのように進め、制度にそれ自体を強制させる挑戦をする。\n\nトランプ政権は第2の道を追求しているようだ：新たな法定調査を開始し、異なるメカニズムを通じて同じ貿易政策を適用している。これは予測可能だ。またコストもかかる。繰り返すたびに政治的資本と正当性を消費する。\n\nしかし私が本当に興味深いと思うのはこれだ。\n\n自身の任命者2人が多数派に加わった。\n\nゴーサッチとバレットは誰が彼らを最高裁に置いたかを忘れたから行政府の権限逸脱に反対票を投じたのではない。代替案——無制限の行政府関税権限を承認すること——は自分たちが負っている大統領のためでさえ、作ることを厭わない先例だったから投票した。\n\n紀元前49年に私をアレクサンドリアから追った顧問たちも、いかなる個人の支配者よりも大きな原則に奉仕していると信じていた。彼らはそうではなかった——彼らは自分たちの地位に奉仕していた——しかし信じていた。すべての支配者への問いは、制度がいずれあなたを制約するかどうかではない。そうなる。問いは制約の瞬間に真の忠誠を得るような統治を行ってきたかどうかだ。\n\nポティノスにはその忠誠がなかった。軍はカエサルに従った。カエサルは私に従った。\n\n統治者を権力から追う顧問たちは帰還をほとんど生き延びない。",
        infographic: {
          type: "comparison",
          title: "SCOTUS Tariff Ruling — The Numbers",
          title_ja: "最高裁関税判決——数字で見る",
          items: [
            { label: "Justices in majority", value: "6 (incl. 2 Trump appointees)", highlight: true },
            { label: "Justices in dissent", value: "3" },
            { label: "States filing new challenges", value: "24" },
            { label: "Tariff revenue at stake (annual)", value: "$300B+" }
          ]
        }
      }
    ]
  }
];
