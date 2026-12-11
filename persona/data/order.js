let character_order = [
  //
  'naoya',
  'maki',
  //
  'tatsuya',
  'maya',
  //
  'makoto_p3',
  'kotone_p3',
  'yukari',
  'junpei',
  'mitsuru',
  'akihiko',
  //
  'yu',
  'yosuke',
  //
  'ren',
  'morgana',
  'ryuji',
  'ann',
  'shiho',
  //
  'nagisa',
  'lufel',
  'motoha',
  'shun',
  'riko',
  'shoki',
  'aran',
  'merope',
  'tomoko',
  'kiyoshi',
  'haruna',
  'narumi'
];

let info = {
  // persona 1
  'naoya': {
    'field': p1,
    'game': 'p1',
    'name': {
      jp: ['藤堂 尚也'],
      en: ['Toudou Naoya'],
    },
  },
  'maki': {
    'field': p1,
    'game': 'p1',
    'name': {
      jp: ['園村 麻希'],
      en: ['Sonomura Maki'],
    },
  },
  // persona 2
  'tatsuya': {
    'field': p2,
    'game': 'p2',
    'name': {
      jp: ['周防 達哉'],
      en: ['Suou Tatsuya'],
    },
  },
  'maya': {
    'field': p2,
    'game': 'p2',
    'name': {
      jp: ['天野 舞耶'],
      en: ['Amano Maya'],
    },
  },
  // persona 3
  'makoto_p3': {
    'field': p3,
    'game': 'p3',
    'name': {
      jp: ['結城 理'],
      en: ['Yuuki Makoto'],
    },
  },
  'kotone_p3': {
    'field': p3,
    'game': 'p3',
    'name': {
      jp: ['汐見 琴音'],
      en: ['Shiomi Kotone'],
    },
  },
  'yukari': {
    'field': p3,
    'game': 'p3',
    'name': {
      jp: ['岳羽 ゆかり'],
      en: ['Takeba Yukari'],
    },
  },
  'junpei': {
    'field': p3,
    'game': 'p3',
    'name': {
      jp: ['伊織 順平'],
      en: ['Iori Junpei'],
    },
  },
  'mitsuru': {
    'field': p3,
    'game': 'p3',
    'name': {
      jp: ['桐条 美鶴'],
      en: ['Kirijo Mitsuru'],
    },
  },
  'akihiko': {
    'field': p3,
    'game': 'p3',
    'name': {
      jp: ['真田 明彦'],
      en: ['Sanada Akihiko'],
    },
  },
  // persona 4
  'yu': {
    'field': p4,
    'game': 'p4',
    'name': {
      jp: ['鳴上 悠'],
      en: ['Narukami Yu'],
    },
  },
  'yosuke': {
    'field': p4,
    'game': 'p4',
    'name': {
      jp: ['花村 陽介'],
      en: ['Hanamura Yosuke'],
    },
  },
  // persona 5
  'ren': {
    'field': p5,
    'game': 'p5',
    'name': {
      jp: ['雨宮 蓮', '(ジョーカー)'],
      en: ['Amamiya Ren', '(Joker)'],
    },
  },
  'morgana': {
    'field': p5,
    'game': 'p5',
    'name': {
      jp: ['モルガナ', '(モナ)'],
      en: ['Morgana', '(Mona)'],
    },
  },
  'ryuji': {
    'field': p5,
    'game': 'p5',
    'name': {
      jp: ['坂本 竜司', '(スカル)'],
      en: ['Sakamoto Ryuji', '(Skull)'],
    },
  },
  'ann': {
    'field': p5,
    'game': 'p5',
    'name': {
      jp: ['高巻 杏', '(パンサー)'],
      en: ['Takamaki Ann', '(Panther)'],
    },
  },
  'shiho': {
    'field': p5,
    'game': 'p5',
    'name': {
      jp: ['鈴井 志帆'],
      en: ['Suzui Shiho'],
    },
  },
  // persona 5 x
  'nagisa': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['上城 渚', '(ワンダー)'],
      en: ['Kamishiro Nagisa', '(Wonder)'],
    },
  },
  'lufel': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['ルフェル', '(キャトル)'],
      en: ['Lufel', '(Cattle)'],
    },
  },
  'motoha': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['新井 素羽', '(クローザー)'],
      en: ['Arai Motoha', '(Closer)'],
    },
  },
  'shun': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['加納 駿', '(ソイ)'],
      en: ['Kano Shun', '(Soy)'],
    },
  },
  'riko': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['多祢村 理子', '(ウィンド)'],
      en: ['Tanemura Riko', '(Wind)'],
    },
  },
  'shoki': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['池波 星輝', '(ルーチェ)'],
      en: ['Ikenami Shoki', '(Luce)'],
    },
  },
  'aran': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['平野 亜蘭', '(アンリ)'],
      en: ['Hirano Aran', '(Anri)'],
    },
  },
  'merope': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['メロぺ'],
      en: ['Merope'],
    },
  },
  'tomoko': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['野毛 朋子', '(モコ)'],
      en: ['Noge Tomoko', '(Moko)'],
    },
  },
  'kiyoshi': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['黒谷 清', '(キー)'],
      en: ['Kurotani Kiyoshi', '(Key)'],
    },
  },
  'haruna': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['西森 陽菜', '(リドル)'],
      en: ['Nishimori Haruna', '(Riddle)'],
    },
  },
  'narumi': {
    'field': p5x,
    'game': 'p5x',
    'name': {
      jp: ['梨本 成瑠海'],
      en: ['Nashimoto Narumi'],
    },
  },
};

