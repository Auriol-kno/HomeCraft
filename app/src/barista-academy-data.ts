// Initial academy lessons; not yet wired into Coffee Lab.
export const baristaAcademyLessons = [
  {
    "id": "heart",
    "category": "latte-art",
    "title": {
      "pl": "Serce",
      "en": "Heart",
      "uk": "Серце"
    },
    "ingredients": [
      {
        "id": "milk",
        "amount": 150,
        "unit": "ml"
      },
      {
        "id": "espresso",
        "amount": 36,
        "unit": "g"
      }
    ],
    "servings": 1,
    "equipment": [
      "steam-wand",
      "pitcher",
      "thermometer",
      "espresso-machine",
      "cup"
    ],
    "instructions": {
      "pl": [
        "Wlej cienki strumień do środka, zbliż dzbanek, utwórz koło i przetnij je cienkim strumieniem."
      ],
      "en": [
        "Pour a thin stream into the centre, lower the pitcher, form a circle and cut through it with a thin stream."
      ],
      "uk": [
        "Лийте тонким струменем у центр, опустіть пітчер, сформуйте коло та перетніть його тонким струменем."
      ]
    }
  },
  {
    "id": "tulip",
    "category": "latte-art",
    "title": {
      "pl": "Tulipan",
      "en": "Tulip",
      "uk": "Тюльпан"
    },
    "ingredients": [
      {
        "id": "milk",
        "amount": 150,
        "unit": "ml"
      },
      {
        "id": "espresso",
        "amount": 36,
        "unit": "g"
      }
    ],
    "servings": 1,
    "equipment": [
      "steam-wand",
      "pitcher",
      "thermometer",
      "espresso-machine",
      "cup"
    ],
    "instructions": {
      "pl": [
        "Uformuj trzy oddzielne plamy mleka, każdą przesuwając poprzednią, następnie przetnij je."
      ],
      "en": [
        "Form three separate milk spots, pushing each previous one forward, then cut through them."
      ],
      "uk": [
        "Сформуйте три окремі плями молока, зсуваючи попередню вперед, потім перетніть їх."
      ]
    }
  },
  {
    "id": "rosetta",
    "category": "latte-art",
    "title": {
      "pl": "Rozeta",
      "en": "Rosetta",
      "uk": "Розета"
    },
    "ingredients": [
      {
        "id": "milk",
        "amount": 150,
        "unit": "ml"
      },
      {
        "id": "espresso",
        "amount": 36,
        "unit": "g"
      }
    ],
    "servings": 1,
    "equipment": [
      "steam-wand",
      "pitcher",
      "thermometer",
      "espresso-machine",
      "cup"
    ],
    "instructions": {
      "pl": [
        "Zbliż dzbanek, kołysz nim na boki i cofaj go, następnie przetnij liście."
      ],
      "en": [
        "Lower the pitcher, oscillate sideways while moving backwards, then cut through the leaves."
      ],
      "uk": [
        "Опустіть пітчер, коливайте ним убік, рухаючись назад, потім перетніть листя."
      ]
    }
  },
  {
    "id": "swan",
    "category": "latte-art",
    "title": {
      "pl": "Łabędź",
      "en": "Swan",
      "uk": "Лебідь"
    },
    "ingredients": [
      {
        "id": "milk",
        "amount": 150,
        "unit": "ml"
      },
      {
        "id": "espresso",
        "amount": 36,
        "unit": "g"
      }
    ],
    "servings": 1,
    "equipment": [
      "steam-wand",
      "pitcher",
      "thermometer",
      "espresso-machine",
      "cup"
    ],
    "instructions": {
      "pl": [
        "Wylej rozetę jako skrzydło, poprowadź wąski łuk szyi i zakończ małym sercem jako głową."
      ],
      "en": [
        "Pour a rosetta for the wing, draw a narrow curved neck and finish with a small heart for the head."
      ],
      "uk": [
        "Вилийте розету як крило, проведіть вузьку вигнуту шию та завершіть малим серцем як головою."
      ]
    }
  },
  {
    "id": "milk",
    "category": "milk",
    "title": {
      "pl": "Mikropianka",
      "en": "Microfoam",
      "uk": "Мікропіна"
    },
    "ingredients": [
      {
        "id": "milk",
        "amount": 150,
        "unit": "ml"
      }
    ],
    "servings": 1,
    "equipment": [
      "steam-wand",
      "pitcher",
      "thermometer"
    ],
    "instructions": {
      "pl": [
        "Wprowadź powietrze na początku, zanurz końcówkę i utwórz wir. Zakończ przy 55–65°C, zakręć dzbankiem."
      ],
      "en": [
        "Introduce air early, submerge the tip and create a whirlpool. Stop at 55–65°C and swirl the pitcher."
      ],
      "uk": [
        "На початку введіть повітря, занурте наконечник і створіть вихор. Зупиніться при 55–65°C та обертайте пітчер."
      ]
    }
  }
] as const;
