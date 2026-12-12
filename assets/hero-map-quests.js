/**
 * NightShadow's Dungeon Helper — Official HeroQuest Base Game Quests (1–14)
 * Read-only mirror of DEFAULT_MISSIONS from dm.html for Hero Dashboard Map rendering.
 */
(function (global) {
  'use strict';
  const BASE_QUESTS = [
  {
    "id": "q1",
    "name": "Quest 1: The Trial",
    "intro": "\"You have learned well, my friends. Now has come the time of your first trial. You must first enter the catacombs that contain Fellmarg's tomb. You must seek out and destroy Verag, a foul gargoyle that hides in the catacombs. This quest is not easy, and you must work together in order to survive. This is your first step on the road to becoming true heroes. Tread carefully, my friends.\"",
    "notes": "Wandering Monster: Orc.\nZargon, you may tell everyone that there are no traps or secret doors in this first quest. However, you should also warn them that this is a tough adventure. It is meant to show the players that their chances of survival depends on how well they work together.\n\n\u2022 A. The weapons on this weapons rack are chipped, rusted, and broken. There is nothing here that the heroes would want.\n\u2022 B. This treasure chest is empty.\n\u2022 C. This mummy is the guardian of Fellmarg's tomb and was once a mighty warrior. It rolls 4 Attack dice instead of 3.\n\u2022 D. The first hero who searches for treasure finds 84 gold coins in this treasure chest.\n\u2022 E. The first hero who searches for treasure finds 120 gold coins in this treasure chest.",
    "initialRevealed": [
      "R14"
    ],
    "startHero": {
      "x": 3,
      "y": 15
    },
    "stairs": {
      "x": 1,
      "y": 14,
      "w": 2,
      "h": 2,
      "corner": "NW"
    },
    "rockBlocks": [
      {
        "x": 0,
        "y": 1,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 5,
        "w": 2,
        "h": 1
      },
      {
        "x": 17,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 14,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 1,
        "y": 11,
        "side": "W"
      },
      {
        "x": 3,
        "y": 17,
        "side": "S"
      },
      {
        "x": 3,
        "y": 8,
        "side": "S"
      },
      {
        "x": 3,
        "y": 3,
        "side": "S"
      },
      {
        "x": 4,
        "y": 2,
        "side": "E"
      },
      {
        "x": 8,
        "y": 2,
        "side": "E"
      },
      {
        "x": 7,
        "y": 8,
        "side": "S"
      },
      {
        "x": 7,
        "y": 17,
        "side": "S"
      },
      {
        "x": 8,
        "y": 15,
        "side": "E"
      },
      {
        "x": 10,
        "y": 12,
        "side": "S"
      },
      {
        "x": 13,
        "y": 15,
        "side": "E"
      },
      {
        "x": 15,
        "y": 9,
        "side": "E"
      }
    ],
    "traps": [],
    "props": [
      {
        "x": 10,
        "y": 1,
        "w": 2,
        "h": 3,
        "kind": "Tomb",
        "note": "Fellmarg's Tomb \u2014 guarded by skeletons and Fellmarg's Mummy Guardian."
      },
      {
        "x": 10,
        "y": 5,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note D: The first hero who searches for treasure finds 84 gold coins in this treasure chest.",
        "noteLetter": "D",
        "gold": 84
      },
      {
        "x": 1,
        "y": 5,
        "w": 2,
        "h": 3,
        "kind": "Sorcerer's Table",
        "note": "An ornate sorcerer's table draped with arcane parchments."
      },
      {
        "x": 6,
        "y": 5,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "A heavy timber dungeon table."
      },
      {
        "x": 11,
        "y": 7,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note E: The first hero who searches for treasure finds 120 gold coins in this treasure chest.",
        "noteLetter": "E",
        "gold": 120
      },
      {
        "x": 12,
        "y": 7,
        "w": 3,
        "h": 1,
        "kind": "Fireplace",
        "note": "A soot-blackened stone hearth inside Verag's sanctum."
      },
      {
        "x": 10,
        "y": 8,
        "w": 1,
        "h": 1,
        "kind": "Throne",
        "note": "A carved stone throne watching over the central chamber."
      },
      {
        "x": 11,
        "y": 9,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "A wide stone-legged command table."
      },
      {
        "x": 3,
        "y": 10,
        "w": 2,
        "h": 3,
        "kind": "Rack",
        "note": "A grim wooden torture rack lined with iron chains."
      },
      {
        "x": 5,
        "y": 13,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "A dusty wooden bookcase stacked with crumbling tomes."
      },
      {
        "x": 5,
        "y": 15,
        "w": 2,
        "h": 3,
        "kind": "Alchemist",
        "note": "An alchemist's bench cluttered with retorts and stained vials."
      },
      {
        "x": 11,
        "y": 15,
        "w": 1,
        "h": 3,
        "kind": "Weapons Rack",
        "note": "Note A: The weapons on this weapons rack are chipped, rusted, and broken. Nothing usable.",
        "noteLetter": "A"
      },
      {
        "x": 15,
        "y": 13,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "A heavy bookcase lining the north wall."
      },
      {
        "x": 15,
        "y": 17,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "A weathered bookcase along the south wall."
      },
      {
        "x": 17,
        "y": 16,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note B: This treasure chest is empty.",
        "noteLetter": "B",
        "empty": true
      }
    ],
    "monsters": [
      {
        "id": "q1-m1",
        "type": "Skeleton",
        "x": 2,
        "y": 2
      },
      {
        "id": "q1-m2",
        "type": "Skeleton",
        "x": 3,
        "y": 2
      },
      {
        "id": "q1-m3",
        "type": "Zombie",
        "x": 6,
        "y": 1
      },
      {
        "id": "q1-m4",
        "type": "Mummy",
        "x": 6,
        "y": 2,
        "label": "Fellmarg's Guardian",
        "atk": 4,
        "specialNote": "Note C: Guardian of Fellmarg's tomb \u2014 rolls 4 Attack dice instead of 3!"
      },
      {
        "id": "q1-m5",
        "type": "Zombie",
        "x": 6,
        "y": 3
      },
      {
        "id": "q1-m6",
        "type": "Skeleton",
        "x": 9,
        "y": 1
      },
      {
        "id": "q1-m7",
        "type": "Skeleton",
        "x": 9,
        "y": 3
      },
      {
        "id": "q1-m8",
        "type": "Mummy",
        "x": 9,
        "y": 4
      },
      {
        "id": "q1-m9",
        "type": "Orc",
        "x": 4,
        "y": 5
      },
      {
        "id": "q1-m10",
        "type": "Goblin",
        "x": 3,
        "y": 6
      },
      {
        "id": "q1-m11",
        "type": "Goblin",
        "x": 6,
        "y": 7
      },
      {
        "id": "q1-m12",
        "type": "Goblin",
        "x": 7,
        "y": 7
      },
      {
        "id": "q1-m13",
        "type": "Gargoyle",
        "x": 12,
        "y": 8,
        "label": "Verag",
        "isBoss": true,
        "specialNote": "Quest Target! Seek out and destroy Verag, the foul gargoyle hiding in the catacombs."
      },
      {
        "id": "q1-m14",
        "type": "Orc",
        "x": 14,
        "y": 8
      },
      {
        "id": "q1-m15",
        "type": "Orc",
        "x": 11,
        "y": 11
      },
      {
        "id": "q1-m16",
        "type": "Dread Warrior",
        "x": 14,
        "y": 11
      },
      {
        "id": "q1-m17",
        "type": "Goblin",
        "x": 2,
        "y": 11
      },
      {
        "id": "q1-m18",
        "type": "Orc",
        "x": 2,
        "y": 12
      },
      {
        "id": "q1-m19",
        "type": "Orc",
        "x": 7,
        "y": 14
      },
      {
        "id": "q1-m20",
        "type": "Orc",
        "x": 8,
        "y": 15
      },
      {
        "id": "q1-m21",
        "type": "Goblin",
        "x": 10,
        "y": 14
      },
      {
        "id": "q1-m22",
        "type": "Abomination",
        "x": 10,
        "y": 16
      },
      {
        "id": "q1-m23",
        "type": "Dread Warrior",
        "x": 16,
        "y": 15
      },
      {
        "id": "q1-m24",
        "type": "Dread Warrior",
        "x": 15,
        "y": 16
      }
    ],
    "roomDescriptions": {
      "R1": "Dark walnut parquet timbers creak beneath the dry tread of bleached bones in this compact northwestern crypt. The bare wooden floor is scarred with ancient cuts, and twin skeletons rattle to attention in the torchlight.",
      "R2": "Crimson-and-charcoal checkered marble paves this compact guardroom. Two shambling zombies flank a towering, bandage-wrapped mummy whose ancient gaze burns with fierce martial fury as it advances across the checkered tiles.",
      "R3": "Weathered verdigris-teal flagstones line this narrow burial gallery. Dominating the eastern wall stands Fellmarg's massive carved stone tomb, while an iron-banded treasure chest rests to the south under the silent watch of skeletons and a grim mummy.",
      "R4": "Cold slate-blue flagstones chill this spacious western study. Against the western wall stands a draped sorcerer's table cluttered with dark candles and yellowed scrolls, watched over by a snarling orc and a twitchy goblin.",
      "R5": "Moss-green flagstones span this wide inner barracks. A sturdy scarred oak table occupies the center of the chamber, where two wicked goblins scramble around the timber edges with drawn daggers.",
      "R11": "Monumental ash-grey flagstones open into the grand Central Sanctum\u2014lair of Verag! A heavy banquet table dominates the center before a crackling stone fireplace and an ornate throne, with a treasure chest tucked near the hearth and Verag's hulking stone-winged silhouette looming beside orc guards and a black-armored Dread warrior.",
      "R12": "Warm ochre sandstone flagstones pave this square guardroom. A grim wooden torture rack stretches along the eastern wall, its iron chains clinking softly as an orc and a goblin whirl toward the doorway.",
      "R14": "Cold slate-blue flagstones welcome you at the foot of the stone spiral stairway descending into Fellmarg's catacombs. This square southwestern chamber is bare save for damp stone and drifting dust\u2014your trial begins beyond these walls.",
      "R15": "Deep burgundy-and-wine checkered tiles span this wide southern hall. A tall bookcase lines the northern wall while a glass-strewn alchemist's bench hugs the west, guarded by two burly orcs prowling across the dark red squares.",
      "R16": "Weathered mustard-ochre flagstones stretch through this narrow gallery. Along the eastern wall stands a battered wooden weapons rack bristling with chipped, rusted blades\u2014and blocking your path are a snarling goblin and a hulking scaled abomination.",
      "R17": "Dusty rose-crimson flagstones floor this wide southern chamber. Twin tall bookcases frame the north and south walls while a heavy treasure chest sits to the east, guarded closely by two black-armored Dread warriors."
    },
    "blockedRooms": [
      "R6",
      "R7",
      "R8",
      "R9",
      "R10",
      "R13",
      "R22",
      "R18",
      "R19",
      "R20",
      "R21"
    ],
    "blockedCorridors": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        11,
        0
      ],
      [
        12,
        0
      ],
      [
        13,
        0
      ],
      [
        14,
        0
      ],
      [
        15,
        0
      ],
      [
        16,
        0
      ],
      [
        17,
        0
      ],
      [
        18,
        0
      ],
      [
        19,
        0
      ],
      [
        20,
        0
      ],
      [
        21,
        0
      ],
      [
        22,
        0
      ],
      [
        23,
        0
      ],
      [
        24,
        0
      ],
      [
        25,
        0
      ],
      [
        12,
        1
      ],
      [
        13,
        1
      ],
      [
        25,
        1
      ],
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        25,
        2
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        25,
        3
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        25,
        4
      ],
      [
        25,
        5
      ],
      [
        25,
        6
      ],
      [
        25,
        7
      ],
      [
        25,
        8
      ],
      [
        18,
        9
      ],
      [
        19,
        9
      ],
      [
        20,
        9
      ],
      [
        21,
        9
      ],
      [
        22,
        9
      ],
      [
        23,
        9
      ],
      [
        24,
        9
      ],
      [
        25,
        9
      ],
      [
        25,
        10
      ],
      [
        25,
        11
      ],
      [
        25,
        12
      ],
      [
        25,
        13
      ],
      [
        25,
        14
      ],
      [
        25,
        15
      ],
      [
        25,
        16
      ],
      [
        25,
        17
      ],
      [
        15,
        18
      ],
      [
        16,
        18
      ],
      [
        17,
        18
      ],
      [
        18,
        18
      ],
      [
        19,
        18
      ],
      [
        20,
        18
      ],
      [
        21,
        18
      ],
      [
        22,
        18
      ],
      [
        23,
        18
      ],
      [
        24,
        18
      ],
      [
        25,
        18
      ]
    ]
  },
  {
    "id": "q2",
    "name": "Quest 2: The Rescue of Sir Ragnar",
    "intro": "\"Sir Ragnar, one of the King's most powerful knights, has been captured. There is reason to believe that he is being held prisoner by Ulag, the orc warlord. You are to find Sir Ragnar and bring him back to the stairway. Prince Magnus offers a reward of 240 gold coins, to be divided among the heroes, if they rescue Sir Ragnar. No reward is earned if Sir Ragnar is killed during the escape.\"",
    "notes": "Wandering Monster: Orc.\n\n\u2022 A. The treasure chest has a trap with a poison needle in it. If a hero searches for treasure before the trap is disarmed, they lose 1 Body Point. The chest is empty.\n\u2022 B. The first hero who searches the room for treasure finds 60 gold coins inside this chest. They also find a potion of healing, which restores up to 4 lost Body Points when consumed.\n\u2022 Finding Sir Ragnar: When Sir Ragnar is found, an alarm sounds! Place all remaining monsters, doors, and furniture on the board \u2014 all doors are now open. Sir Ragnar is moved by the hero who opened his cell (1 red die move, cannot attack, 2 Defend dice, 2 Body Points). Escort him back to the stairway alive for 240 gold!",
    "initialRevealed": [
      "R11"
    ],
    "startHero": {
      "x": 12,
      "y": 8
    },
    "stairs": {
      "x": 10,
      "y": 7,
      "w": 2,
      "h": 2,
      "corner": "NW"
    },
    "rockBlocks": [
      {
        "x": 12,
        "y": 5,
        "w": 2,
        "h": 1
      },
      {
        "x": 1,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 24,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 9,
        "y": 18,
        "w": 1,
        "h": 1
      },
      {
        "x": 14,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 10,
        "y": 11,
        "side": "S"
      },
      {
        "x": 15,
        "y": 5,
        "side": "S"
      },
      {
        "x": 16,
        "y": 3,
        "side": "E"
      },
      {
        "x": 19,
        "y": 4,
        "side": "S"
      },
      {
        "x": 20,
        "y": 6,
        "side": "E"
      },
      {
        "x": 23,
        "y": 8,
        "side": "S"
      },
      {
        "x": 2,
        "y": 9,
        "side": "S"
      },
      {
        "x": 6,
        "y": 11,
        "side": "E"
      },
      {
        "x": 8,
        "y": 15,
        "side": "E"
      },
      {
        "x": 11,
        "y": 17,
        "side": "S"
      },
      {
        "x": 8,
        "y": 13,
        "side": "N",
        "secret": true
      }
    ],
    "traps": [],
    "props": [
      {
        "x": 14,
        "y": 9,
        "w": 2,
        "h": 3,
        "kind": "Rack",
        "note": "A grim wooden torture rack inside the central chamber."
      },
      {
        "x": 18,
        "y": 1,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "A rough orc guardroom table."
      },
      {
        "x": 17,
        "y": 6,
        "w": 1,
        "h": 3,
        "kind": "Cupboard",
        "note": "A tall wooden cupboard along the western wall."
      },
      {
        "x": 19,
        "y": 8,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note B: Contains 60 gold coins and a Potion of Healing (restores up to 4 BP).",
        "noteLetter": "B",
        "gold": 60,
        "itemId": "potion_healing"
      },
      {
        "x": 2,
        "y": 13,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note A: Trapped with a poison needle (-1 BP if not disarmed). The chest is empty.",
        "noteLetter": "A",
        "empty": true,
        "trapped": true,
        "trapDamage": 1
      },
      {
        "x": 5,
        "y": 11,
        "w": 1,
        "h": 1,
        "kind": "Prisoner",
        "note": "Sir Ragnar (X): 2 BP, 2 Defend dice, moves 1 red die, cannot attack. Opening his cell triggers the alarm and opens all doors!",
        "noteLetter": "X"
      },
      {
        "x": 5,
        "y": 15,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "A heavy timber table in the lower guardroom."
      }
    ],
    "monsters": [
      {
        "id": "q2-m1",
        "type": "Orc",
        "x": 15,
        "y": 3
      },
      {
        "id": "q2-m2",
        "type": "Orc",
        "x": 16,
        "y": 4
      },
      {
        "id": "q2-m3",
        "type": "Orc",
        "x": 19,
        "y": 3
      },
      {
        "id": "q2-m4",
        "type": "Goblin",
        "x": 18,
        "y": 4
      },
      {
        "id": "q2-m5",
        "type": "Goblin",
        "x": 18,
        "y": 7
      },
      {
        "id": "q2-m6",
        "type": "Goblin",
        "x": 19,
        "y": 7
      },
      {
        "id": "q2-m7",
        "type": "Goblin",
        "x": 20,
        "y": 7
      },
      {
        "id": "q2-m8",
        "type": "Orc",
        "x": 23,
        "y": 6
      },
      {
        "id": "q2-m9",
        "type": "Goblin",
        "x": 24,
        "y": 7
      },
      {
        "id": "q2-m10",
        "type": "Goblin",
        "x": 14,
        "y": 6
      },
      {
        "id": "q2-m11",
        "type": "Goblin",
        "x": 16,
        "y": 6
      },
      {
        "id": "q2-m12",
        "type": "Goblin",
        "x": 23,
        "y": 9
      },
      {
        "id": "q2-m13",
        "type": "Goblin",
        "x": 3,
        "y": 9
      },
      {
        "id": "q2-m14",
        "type": "Goblin",
        "x": 16,
        "y": 12
      },
      {
        "id": "q2-m15",
        "type": "Goblin",
        "x": 10,
        "y": 18
      },
      {
        "id": "q2-m16",
        "type": "Goblin",
        "x": 2,
        "y": 12
      },
      {
        "id": "q2-m17",
        "type": "Abomination",
        "x": 8,
        "y": 11
      },
      {
        "id": "q2-m18",
        "type": "Orc",
        "x": 7,
        "y": 12
      },
      {
        "id": "q2-m19",
        "type": "Orc",
        "x": 8,
        "y": 14
      },
      {
        "id": "q2-m20",
        "type": "Orc",
        "x": 7,
        "y": 15
      },
      {
        "id": "q2-m21",
        "type": "Orc",
        "x": 9,
        "y": 15
      }
    ],
    "roomDescriptions": {
      "R6": "Deep brick-red flagstones pave this narrow northeastern passage-room. The bare blood-hued stone echoes with guttural laughter as two armed orcs turn sharply toward the entrance.",
      "R7": "Pale ice-blue flagstones gleam beneath your torches in this square chamber. A rough timber table sits against the northern wall, with an orc and a goblin crouching beside the cold stone masonry.",
      "R9": "Honey-amber cobblestones line this square inner room. A tall wooden cupboard stands flush against the western wall and a stout treasure chest rests near the south, watched closely by three cackling goblins.",
      "R10": "Olive-moss flagstones carpet this bare square cellblock. Damp stone walls close around an orc and a goblin standing watch near the eastern corridor.",
      "R11": "Monumental ash-grey flagstones spread across the grand Central Sanctum at the foot of the spiral stairway. The chamber stands eerily quiet, its only furnishing a grim wooden torture rack positioned along the eastern wall.",
      "R12": "Warm ochre sandstone flagstones floor this square western guardroom. An iron-strapped treasure chest rests in the southwestern corner, watched over by a lone sneering goblin.",
      "R13": "Deep emerald-teal flagstones chill this cramped two-by-three prison cell. Bare stone closes tightly around a battered, wounded knight slumped near the wall\u2014it is Sir Ragnar! As you lay eyes on him, danger closes in on every side.",
      "R22": "Pale sage-green flagstones line this tight two-by-three guard alcove right outside the prisoner's cell. A hulking abomination and an armed orc crowd the narrow stone space, blades already drawn.",
      "R15": "Deep burgundy-and-wine checkered tiles cover this wide southern mess hall. A heavy timber table runs down the western side of the room, where two grunting orcs guard the dark red flagstones.",
      "R16": "Weathered mustard-ochre flagstones stretch across this bare, narrow southern chamber. A lone orc sentry paces the faded golden stone, listening for intruders."
    },
    "blockedRooms": [
      "R1",
      "R2",
      "R3",
      "R4",
      "R5",
      "R8",
      "R14",
      "R17",
      "R18",
      "R19",
      "R20",
      "R21"
    ],
    "blockedCorridors": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        11,
        0
      ],
      [
        12,
        0
      ],
      [
        13,
        0
      ],
      [
        14,
        0
      ],
      [
        15,
        0
      ],
      [
        16,
        0
      ],
      [
        17,
        0
      ],
      [
        18,
        0
      ],
      [
        19,
        0
      ],
      [
        20,
        0
      ],
      [
        21,
        0
      ],
      [
        22,
        0
      ],
      [
        23,
        0
      ],
      [
        24,
        0
      ],
      [
        25,
        0
      ],
      [
        0,
        1
      ],
      [
        12,
        1
      ],
      [
        13,
        1
      ],
      [
        25,
        1
      ],
      [
        0,
        2
      ],
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        25,
        2
      ],
      [
        0,
        3
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        25,
        3
      ],
      [
        0,
        4
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        25,
        4
      ],
      [
        0,
        5
      ],
      [
        25,
        5
      ],
      [
        0,
        6
      ],
      [
        25,
        6
      ],
      [
        0,
        7
      ],
      [
        25,
        7
      ],
      [
        0,
        8
      ],
      [
        25,
        8
      ],
      [
        0,
        9
      ],
      [
        25,
        9
      ],
      [
        0,
        10
      ],
      [
        25,
        10
      ],
      [
        0,
        11
      ],
      [
        25,
        11
      ],
      [
        0,
        12
      ],
      [
        25,
        12
      ],
      [
        0,
        13
      ],
      [
        25,
        13
      ],
      [
        0,
        14
      ],
      [
        25,
        14
      ],
      [
        0,
        15
      ],
      [
        25,
        15
      ],
      [
        0,
        16
      ],
      [
        25,
        16
      ],
      [
        0,
        17
      ],
      [
        25,
        17
      ],
      [
        0,
        18
      ],
      [
        1,
        18
      ],
      [
        2,
        18
      ],
      [
        3,
        18
      ],
      [
        4,
        18
      ],
      [
        5,
        18
      ],
      [
        6,
        18
      ],
      [
        7,
        18
      ],
      [
        8,
        18
      ],
      [
        15,
        18
      ],
      [
        16,
        18
      ],
      [
        17,
        18
      ],
      [
        18,
        18
      ],
      [
        19,
        18
      ],
      [
        20,
        18
      ],
      [
        21,
        18
      ],
      [
        22,
        18
      ],
      [
        23,
        18
      ],
      [
        24,
        18
      ],
      [
        25,
        18
      ]
    ],
    "alarms": [
      {
        "id": "q2_sir_ragnar_alarm",
        "triggers": {
          "doors": [
            {
              "x": 6,
              "y": 11,
              "side": "E"
            }
          ],
          "rooms": [
            "R13"
          ]
        },
        "revealAllAndOpenDoors": true,
        "theme": "crimson",
        "kicker": "DUNGEON ALARM SOUNDED!",
        "title": "SIR RAGNAR FOUND!",
        "message": "The fortress alarm rings out! All doors fly open and every monster converges \u2014 escort Sir Ragnar back to the stairway alive!",
        "triggerLabel": "Sir Ragnar's Cell Opened \u2022 Quest 2"
      }
    ]
  },
  {
    "id": "q3",
    "name": "Quest 3: Lair of the Orc Warlord",
    "intro": "\"Prince Magnus has ordered that the orc warlord, Ulag, who was responsible for the imprisonment of Sir Ragnar, be sought out and destroyed. When Ulag is destroyed, the heroes are to be rewarded 180 gold coins to be divided among them. Any treasure found in Ulag's stronghold may be kept by the finder alone.\"",
    "notes": "Wandering Monster: Orc.\n\n\u2022 A. This is the orc's armory. The first hero who searches for treasure finds a staff weapon that they may add to their character sheet or may give to another hero. This staff is exactly like the one described in the armory.\n\u2022 B. The first hero who searches for treasure finds 24 gold coins and a potion of healing in the cupboard. The potion restores up to 4 lost Body Points when consumed.\n\u2022 ULAG: Use the orc figure with the large sword. Stats \u2014 Movement: 10, Attack: 4, Defend: 5, Body: 2, Mind: 3.",
    "initialRevealed": [
      "R3"
    ],
    "startHero": {
      "x": 10,
      "y": 3
    },
    "stairs": {
      "x": 9,
      "y": 1,
      "w": 2,
      "h": 2,
      "corner": "NW"
    },
    "rockBlocks": [
      {
        "x": 0,
        "y": 1,
        "w": 1,
        "h": 1
      },
      {
        "x": 7,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 0,
        "y": 10,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 8,
        "y": 4,
        "side": "E"
      },
      {
        "x": 0,
        "y": 2,
        "side": "E"
      },
      {
        "x": 2,
        "y": 8,
        "side": "S"
      },
      {
        "x": 4,
        "y": 8,
        "side": "E"
      },
      {
        "x": 5,
        "y": 9,
        "side": "S"
      },
      {
        "x": 4,
        "y": 12,
        "side": "E"
      },
      {
        "x": 2,
        "y": 13,
        "side": "S"
      },
      {
        "x": 8,
        "y": 12,
        "side": "S"
      },
      {
        "x": 4,
        "y": 16,
        "side": "E"
      }
    ],
    "traps": [
      {
        "x": 8,
        "y": 11,
        "kind": "Pit Trap",
        "note": "Pit trap guarding the treasure chest in the small cell!"
      }
    ],
    "props": [
      {
        "x": 4,
        "y": 1,
        "w": 1,
        "h": 3,
        "kind": "Weapons Rack",
        "note": "Note A: Orc's armory \u2014 first hero to search for treasure finds a Staff.",
        "noteLetter": "A",
        "itemId": "staff"
      },
      {
        "x": 1,
        "y": 4,
        "w": 3,
        "h": 1,
        "kind": "Fireplace",
        "note": "A smoky stone fireplace."
      },
      {
        "x": 6,
        "y": 5,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "A battered wooden banquet table."
      },
      {
        "x": 1,
        "y": 10,
        "w": 1,
        "h": 3,
        "kind": "Cupboard",
        "note": "Note B: First hero to search finds 24 gold coins and a Potion of Healing (restores 4 BP) in the cupboard.",
        "noteLetter": "B",
        "gold": 24,
        "itemId": "potion_healing"
      },
      {
        "x": 8,
        "y": 10,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Treasure chest guarded by a pit trap directly in front of it.",
        "gold": 0
      },
      {
        "x": 7,
        "y": 15,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "Ulag's warlord command table."
      }
    ],
    "monsters": [
      {
        "id": "q3-m1",
        "type": "Abomination",
        "x": 3,
        "y": 1
      },
      {
        "id": "q3-m2",
        "type": "Orc",
        "x": 2,
        "y": 2
      },
      {
        "id": "q3-m3",
        "type": "Abomination",
        "x": 4,
        "y": 8
      },
      {
        "id": "q3-m4",
        "type": "Goblin",
        "x": 7,
        "y": 4
      },
      {
        "id": "q3-m5",
        "type": "Goblin",
        "x": 8,
        "y": 5
      },
      {
        "id": "q3-m6",
        "type": "Goblin",
        "x": 5,
        "y": 6
      },
      {
        "id": "q3-m7",
        "type": "Goblin",
        "x": 7,
        "y": 8
      },
      {
        "id": "q3-m8",
        "type": "Goblin",
        "x": 2,
        "y": 12
      },
      {
        "id": "q3-m9",
        "type": "Goblin",
        "x": 3,
        "y": 13
      },
      {
        "id": "q3-m10",
        "type": "Orc",
        "x": 6,
        "y": 10
      },
      {
        "id": "q3-m11",
        "type": "Orc",
        "x": 5,
        "y": 11
      },
      {
        "id": "q3-m12",
        "type": "Orc",
        "x": 1,
        "y": 15
      },
      {
        "id": "q3-m13",
        "type": "Abomination",
        "x": 2,
        "y": 16
      },
      {
        "id": "q3-m14",
        "type": "Orc",
        "x": 3,
        "y": 16
      },
      {
        "id": "q3-m15",
        "type": "Orc",
        "x": 4,
        "y": 15
      },
      {
        "id": "q3-m16",
        "type": "Orc",
        "x": 6,
        "y": 14,
        "label": "Ulag",
        "isBoss": true,
        "move": 10,
        "atk": 4,
        "def": 5,
        "bp": 2,
        "mp": 3,
        "specialNote": "Orc Warlord Ulag! Move 10, Atk 4, Def 5, BP 2, Mind 3. Defeat him to earn Prince Magnus' 180 gold reward!"
      },
      {
        "id": "q3-m17",
        "type": "Goblin",
        "x": 5,
        "y": 15
      },
      {
        "id": "q3-m18",
        "type": "Dread Warrior",
        "x": 6,
        "y": 15
      },
      {
        "id": "q3-m19",
        "type": "Goblin",
        "x": 5,
        "y": 17
      }
    ],
    "roomDescriptions": {
      "R1": "Dark walnut parquet flooring creaks inside this compact northwestern armory. A tall wooden weapons rack stands along the northern wall, guarded fiercely by a hulking abomination and a scarred orc.",
      "R3": "Weathered verdigris-teal flagstones greet you at the base of the spiral stairway descending into Ulag's stronghold. The narrow chamber is stripped bare\u2014only cold sea-green stone and the distant clamor of orcs lie ahead.",
      "R4": "Cold slate-blue flagstones chill this wide western hall. A wide stone fireplace looms against the western wall, casting flickering shadows across the dark stone where a scaled abomination lurks.",
      "R5": "Moss-green flagstones cover this wide inner barracks. A rough banquet table stands at the center of the room, swarmed by four chittering goblins scrambling over the mossy stone.",
      "R12": "Warm ochre sandstone tiles floor this square western guardroom. A tall wooden cupboard leans against the western wall, watched by two knife-wielding goblins.",
      "R13": "Deep emerald-teal flagstones darken this cramped two-by-three alcove. Two armored orcs stand shoulder to shoulder in the tight green-shadowed passage.",
      "R22": "Pale sage-green stone lines this tiny two-by-three vault. The narrow cell stands unguarded, holding a lone iron-banded treasure chest tucked neatly against the stone.",
      "R14": "Cold slate-blue flagstones pave this square southwestern guardroom. Bare blue-grey walls enclose a brutal warband\u2014three snarling orcs flanking a towering abomination.",
      "R15": "Deep burgundy-and-wine checkered tiles stretch across the Orc Warlord's war hall! A heavy oak table anchors the western side, and standing defiantly across the dark crimson squares is Ulag himself\u2014a massive orc hefting a wicked greatsword\u2014flanked by two goblins and a black-armored Dread warrior."
    },
    "blockedRooms": [
      "R2",
      "R6",
      "R7",
      "R8",
      "R9",
      "R10",
      "R11",
      "R16",
      "R17",
      "R18",
      "R19",
      "R20",
      "R21"
    ],
    "blockedCorridors": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        11,
        0
      ],
      [
        12,
        0
      ],
      [
        13,
        0
      ],
      [
        14,
        0
      ],
      [
        15,
        0
      ],
      [
        16,
        0
      ],
      [
        17,
        0
      ],
      [
        18,
        0
      ],
      [
        19,
        0
      ],
      [
        20,
        0
      ],
      [
        21,
        0
      ],
      [
        22,
        0
      ],
      [
        23,
        0
      ],
      [
        24,
        0
      ],
      [
        25,
        0
      ],
      [
        12,
        1
      ],
      [
        13,
        1
      ],
      [
        25,
        1
      ],
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        25,
        2
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        25,
        3
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        25,
        4
      ],
      [
        12,
        5
      ],
      [
        13,
        5
      ],
      [
        25,
        5
      ],
      [
        9,
        6
      ],
      [
        10,
        6
      ],
      [
        11,
        6
      ],
      [
        12,
        6
      ],
      [
        13,
        6
      ],
      [
        14,
        6
      ],
      [
        15,
        6
      ],
      [
        16,
        6
      ],
      [
        25,
        6
      ],
      [
        9,
        7
      ],
      [
        16,
        7
      ],
      [
        25,
        7
      ],
      [
        9,
        8
      ],
      [
        16,
        8
      ],
      [
        25,
        8
      ],
      [
        8,
        9
      ],
      [
        9,
        9
      ],
      [
        16,
        9
      ],
      [
        17,
        9
      ],
      [
        18,
        9
      ],
      [
        19,
        9
      ],
      [
        20,
        9
      ],
      [
        21,
        9
      ],
      [
        22,
        9
      ],
      [
        23,
        9
      ],
      [
        24,
        9
      ],
      [
        25,
        9
      ],
      [
        9,
        10
      ],
      [
        16,
        10
      ],
      [
        25,
        10
      ],
      [
        0,
        11
      ],
      [
        9,
        11
      ],
      [
        16,
        11
      ],
      [
        25,
        11
      ],
      [
        0,
        12
      ],
      [
        9,
        12
      ],
      [
        10,
        12
      ],
      [
        11,
        12
      ],
      [
        12,
        12
      ],
      [
        13,
        12
      ],
      [
        14,
        12
      ],
      [
        15,
        12
      ],
      [
        16,
        12
      ],
      [
        25,
        12
      ],
      [
        0,
        13
      ],
      [
        12,
        13
      ],
      [
        13,
        13
      ],
      [
        25,
        13
      ],
      [
        0,
        14
      ],
      [
        12,
        14
      ],
      [
        13,
        14
      ],
      [
        25,
        14
      ],
      [
        0,
        15
      ],
      [
        12,
        15
      ],
      [
        13,
        15
      ],
      [
        25,
        15
      ],
      [
        0,
        16
      ],
      [
        12,
        16
      ],
      [
        13,
        16
      ],
      [
        25,
        16
      ],
      [
        0,
        17
      ],
      [
        12,
        17
      ],
      [
        13,
        17
      ],
      [
        25,
        17
      ],
      [
        0,
        18
      ],
      [
        1,
        18
      ],
      [
        2,
        18
      ],
      [
        3,
        18
      ],
      [
        4,
        18
      ],
      [
        5,
        18
      ],
      [
        6,
        18
      ],
      [
        7,
        18
      ],
      [
        8,
        18
      ],
      [
        9,
        18
      ],
      [
        10,
        18
      ],
      [
        11,
        18
      ],
      [
        12,
        18
      ],
      [
        13,
        18
      ],
      [
        14,
        18
      ],
      [
        15,
        18
      ],
      [
        16,
        18
      ],
      [
        17,
        18
      ],
      [
        18,
        18
      ],
      [
        19,
        18
      ],
      [
        20,
        18
      ],
      [
        21,
        18
      ],
      [
        22,
        18
      ],
      [
        23,
        18
      ],
      [
        24,
        18
      ],
      [
        25,
        18
      ]
    ]
  },
  {
    "id": "q4",
    "name": "Quest 4: Prince Magnus' Gold",
    "intro": "\"Three treasure chests have been stolen while being taken to the King. A reward of 240 gold coins has been offered to any group of heroes who return the chests and all of the gold. The thieves are a well-known band of orcs whose lair is in the Dark Mountains. They are led by Gulthor, a Dread warrior.\"",
    "notes": "Wandering Monster: Abomination.\n\n\u2022 A. These are the three chests. They are marked with the prince's royal seal. Each chest is locked and contains 250 gold coins and other items of value to Prince Magnus and the King. A hero can carry only one chest at a time. When carrying a treasure chest, a hero can only roll 1 red die for movement. The heroes cannot keep the gold inside the treasure chests.",
    "initialRevealed": [
      "R20"
    ],
    "startHero": {
      "x": 18,
      "y": 16
    },
    "stairs": {
      "x": 19,
      "y": 14,
      "w": 2,
      "h": 2,
      "corner": "NE"
    },
    "rockBlocks": [
      {
        "x": 11,
        "y": 0,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 3,
        "w": 2,
        "h": 1
      },
      {
        "x": 11,
        "y": 6,
        "w": 1,
        "h": 1
      },
      {
        "x": 14,
        "y": 6,
        "w": 1,
        "h": 1
      },
      {
        "x": 1,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 9,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 16,
        "y": 10,
        "w": 1,
        "h": 1
      },
      {
        "x": 25,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 0,
        "y": 18,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 17,
        "w": 2,
        "h": 1
      },
      {
        "x": 24,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 20,
        "y": 17,
        "side": "E"
      },
      {
        "x": 23,
        "y": 17,
        "side": "S"
      },
      {
        "x": 24,
        "y": 7,
        "side": "E"
      },
      {
        "x": 21,
        "y": 8,
        "side": "S"
      },
      {
        "x": 15,
        "y": 9,
        "side": "E"
      },
      {
        "x": 8,
        "y": 2,
        "side": "E"
      },
      {
        "x": 5,
        "y": 3,
        "side": "S"
      },
      {
        "x": 5,
        "y": 8,
        "side": "S"
      },
      {
        "x": 7,
        "y": 9,
        "side": "S"
      },
      {
        "x": 2,
        "y": 9,
        "side": "S"
      },
      {
        "x": 3,
        "y": 13,
        "side": "S"
      },
      {
        "x": 1,
        "y": 17,
        "side": "S"
      },
      {
        "x": 11,
        "y": 2,
        "side": "E",
        "secret": true
      },
      {
        "x": 8,
        "y": 7,
        "side": "E"
      }
    ],
    "traps": [
      {
        "x": 25,
        "y": 1,
        "kind": "Spear Trap"
      },
      {
        "x": 9,
        "y": 6,
        "kind": "Spear Trap"
      },
      {
        "x": 9,
        "y": 7,
        "kind": "Pit Trap"
      },
      {
        "x": 15,
        "y": 6,
        "kind": "Spear Trap"
      },
      {
        "x": 16,
        "y": 7,
        "kind": "Pit Trap"
      },
      {
        "x": 6,
        "y": 9,
        "kind": "Pit Trap"
      },
      {
        "x": 4,
        "y": 17,
        "kind": "Spear Trap"
      }
    ],
    "props": [
      {
        "x": 9,
        "y": 1,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "A tall bookcase hiding a secret doorway to the east."
      },
      {
        "x": 6,
        "y": 4,
        "w": 3,
        "h": 2,
        "kind": "Rack",
        "note": "A timber torture rack."
      },
      {
        "x": 22,
        "y": 5,
        "w": 3,
        "h": 1,
        "kind": "Fireplace",
        "note": "A warm fireplace used by the orc sentries."
      },
      {
        "x": 10,
        "y": 8,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note A: Royal Chest #1 (Prince Magnus' seal \u2014 locked 250g; carrying limits hero to 1 red die move; return to stairs!).",
        "noteLetter": "A",
        "gold": 0
      },
      {
        "x": 10,
        "y": 9,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note A: Royal Chest #2 (Prince Magnus' seal \u2014 locked 250g; carrying limits hero to 1 red die move; return to stairs!).",
        "noteLetter": "A",
        "gold": 0
      },
      {
        "x": 10,
        "y": 10,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note A: Royal Chest #3 (Prince Magnus' seal \u2014 locked 250g; carrying limits hero to 1 red die move; return to stairs!).",
        "noteLetter": "A",
        "gold": 0
      },
      {
        "x": 1,
        "y": 14,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "A rough wooden table."
      }
    ],
    "monsters": [
      {
        "id": "q4-m1",
        "type": "Goblin",
        "x": 22,
        "y": 15
      },
      {
        "id": "q4-m2",
        "type": "Goblin",
        "x": 23,
        "y": 16
      },
      {
        "id": "q4-m3",
        "type": "Orc",
        "x": 22,
        "y": 7
      },
      {
        "id": "q4-m4",
        "type": "Orc",
        "x": 21,
        "y": 8
      },
      {
        "id": "q4-m5",
        "type": "Orc",
        "x": 23,
        "y": 8
      },
      {
        "id": "q4-m6",
        "type": "Goblin",
        "x": 13,
        "y": 7
      },
      {
        "id": "q4-m7",
        "type": "Orc",
        "x": 12,
        "y": 8
      },
      {
        "id": "q4-m8",
        "type": "Dread Warrior",
        "x": 11,
        "y": 9,
        "label": "Gulthor",
        "isBoss": true,
        "specialNote": "Gulthor the Dread Warrior \u2014 leader of the Dark Mountains orc thieves guarding Prince Magnus' three royal chests!"
      },
      {
        "id": "q4-m9",
        "type": "Abomination",
        "x": 12,
        "y": 9
      },
      {
        "id": "q4-m10",
        "type": "Orc",
        "x": 12,
        "y": 10
      },
      {
        "id": "q4-m11",
        "type": "Goblin",
        "x": 13,
        "y": 11
      },
      {
        "id": "q4-m12",
        "type": "Orc",
        "x": 16,
        "y": 9
      },
      {
        "id": "q4-m13",
        "type": "Orc",
        "x": 2,
        "y": 18
      },
      {
        "id": "q4-m14",
        "type": "Orc",
        "x": 7,
        "y": 2
      },
      {
        "id": "q4-m15",
        "type": "Goblin",
        "x": 5,
        "y": 5
      },
      {
        "id": "q4-m16",
        "type": "Goblin",
        "x": 8,
        "y": 7
      },
      {
        "id": "q4-m17",
        "type": "Orc",
        "x": 2,
        "y": 10
      },
      {
        "id": "q4-m18",
        "type": "Orc",
        "x": 3,
        "y": 10
      },
      {
        "id": "q4-m19",
        "type": "Orc",
        "x": 3,
        "y": 16
      },
      {
        "id": "q4-m20",
        "type": "Orc",
        "x": 4,
        "y": 16
      }
    ],
    "roomDescriptions": {
      "R2": "Crimson-and-charcoal checkered marble paves this compact northern guardroom. The bare checkered floor holds a lone orc sentry clutching a notched cleaver.",
      "R3": "Weathered verdigris-teal flagstones stretch through this quiet, narrow chamber. A tall wooden bookcase rests along the southern wall, its dusty shelves undisturbed in the eerie hush.",
      "R5": "Moss-green flagstones span this wide inner chamber. A grim wooden torture rack occupies the eastern side, watched over by two giggling goblins.",
      "R10": "Olive-moss flagstones carpet this square eastern guardroom. A stone fireplace dominates the northern wall, warming three armed orcs gathered across the mossy blocks.",
      "R11": "Monumental ash-grey flagstones open into the grand Central Sanctum\u2014Gulthor's stronghold! Along the southern wall sit three locked treasure chests stamped with Prince Magnus' royal seal, fiercely defended by the Dread warrior Gulthor, a hulking abomination, two orcs, and two goblins.",
      "R12": "Warm ochre sandstone flagstones floor this bare square western room. Two armed orcs stand ready across the dusty golden stone.",
      "R22": "Pale sage-green flagstones line this cramped two-by-three cell. The narrow room stands completely empty, echoing only the shuffle of your boots.",
      "R14": "Cold slate-blue flagstones chill this square southwestern chamber. A heavy timber table sits near the western wall, flanked by two growling orcs.",
      "R20": "Earthy chestnut-brown flagstones welcome you at the bottom of the spiral stairway. This narrow southeastern entry chamber is bare and quiet\u2014beyond its door lies the Dark Mountain lair of the gold thieves.",
      "R21": "Moss-green flagstones pave this bare square southeastern room. Two twitchy goblins skulk across the damp green stone, blades gleaming."
    },
    "blockedRooms": [
      "R1",
      "R4",
      "R6",
      "R7",
      "R8",
      "R9",
      "R13",
      "R15",
      "R16",
      "R17",
      "R18",
      "R19"
    ],
    "blockedCorridors": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        0,
        5
      ],
      [
        12,
        5
      ],
      [
        13,
        5
      ],
      [
        0,
        6
      ],
      [
        12,
        6
      ],
      [
        13,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ],
      [
        0,
        10
      ],
      [
        9,
        10
      ],
      [
        25,
        10
      ],
      [
        0,
        11
      ],
      [
        9,
        11
      ],
      [
        16,
        11
      ],
      [
        25,
        11
      ],
      [
        0,
        12
      ],
      [
        9,
        12
      ],
      [
        10,
        12
      ],
      [
        11,
        12
      ],
      [
        12,
        12
      ],
      [
        13,
        12
      ],
      [
        14,
        12
      ],
      [
        15,
        12
      ],
      [
        16,
        12
      ],
      [
        25,
        12
      ],
      [
        0,
        13
      ],
      [
        12,
        13
      ],
      [
        13,
        13
      ],
      [
        25,
        13
      ],
      [
        0,
        14
      ],
      [
        12,
        14
      ],
      [
        13,
        14
      ],
      [
        25,
        14
      ],
      [
        0,
        15
      ],
      [
        12,
        15
      ],
      [
        13,
        15
      ],
      [
        25,
        15
      ],
      [
        0,
        16
      ],
      [
        12,
        16
      ],
      [
        13,
        16
      ],
      [
        25,
        16
      ],
      [
        0,
        17
      ],
      [
        25,
        17
      ],
      [
        25,
        18
      ]
    ]
  },
  {
    "id": "q5",
    "name": "Quest 5: Melar's Maze",
    "intro": "\"Long ago, a powerful wizard by the name of Melar created a Talisman of Lore that enhances the wearer's understanding of magic. It is rumored that Melar hid the talisman in an underground laboratory at the heart of his maze, fearing it might be stolen by the evil minions of Zargon. As you search for the talisman, beware of many traps and deadly monsters.\"",
    "notes": "Wandering Monster: Zombie.\n\n\u2022 A. The first hero to search for treasure finds a half-filled flask sitting on the alchemist's bench. It is a potion of healing that restores up to 2 lost Body Points when consumed.\n\u2022 B. This chamber contains a gargoyle that appears to be a stone statue. The gargoyle does not move at first and only comes to life after one of the heroes opens the door that leads into the next room. The gargoyle cannot be harmed (takes no damage) until it has either moved or attacked a hero.\n\u2022 C. The chest is filled with poisonous gas\u2014it is a trap! If a hero searches for treasure before the trap is disarmed, they lose 2 Body Points. The chest also contains 144 gold coins. There is no other treasure in this room.\n\u2022 D. The first hero who searches for treasure finds the Talisman of Lore. The talisman is a magical artifact. Its use is explained on the matching artifact card.\n\u2022 E. If a hero searches for secret doors, they find nothing on either side of the wall. However, if a hero searches for treasure they find Melar's key. Upon touching it, the key disappears and the throne slides sideways, revealing a secret door!",
    "initialRevealed": [
      "R1"
    ],
    "startHero": {
      "x": 2,
      "y": 2
    },
    "stairs": {
      "x": 3,
      "y": 1,
      "w": 2,
      "h": 2,
      "corner": "NE"
    },
    "rockBlocks": [
      {
        "x": 12,
        "y": 1,
        "w": 2,
        "h": 1
      },
      {
        "x": 14,
        "y": 6,
        "w": 1,
        "h": 1
      },
      {
        "x": 0,
        "y": 8,
        "w": 1,
        "h": 1
      },
      {
        "x": 9,
        "y": 8,
        "w": 1,
        "h": 1
      },
      {
        "x": 8,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 25,
        "y": 10,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 13,
        "w": 2,
        "h": 1
      },
      {
        "x": 11,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 0,
        "y": 2,
        "side": "E"
      },
      {
        "x": 6,
        "y": 0,
        "side": "S"
      },
      {
        "x": 6,
        "y": 3,
        "side": "S"
      },
      {
        "x": 0,
        "y": 7,
        "side": "E"
      },
      {
        "x": 5,
        "y": 8,
        "side": "S"
      },
      {
        "x": 2,
        "y": 9,
        "side": "S"
      },
      {
        "x": 7,
        "y": 9,
        "side": "S"
      },
      {
        "x": 15,
        "y": 6,
        "side": "S"
      },
      {
        "x": 10,
        "y": 12,
        "side": "S"
      },
      {
        "x": 3,
        "y": 13,
        "side": "S"
      },
      {
        "x": 5,
        "y": 17,
        "side": "S"
      },
      {
        "x": 9,
        "y": 17,
        "side": "S"
      },
      {
        "x": 5,
        "y": 7,
        "side": "W",
        "secret": true
      },
      {
        "x": 8,
        "y": 10,
        "side": "E",
        "secret": true
      },
      {
        "x": 7,
        "y": 17,
        "side": "S"
      }
    ],
    "traps": [
      {
        "x": 9,
        "y": 0,
        "kind": "Falling Block"
      },
      {
        "x": 6,
        "y": 2,
        "kind": "Pit Trap"
      },
      {
        "x": 9,
        "y": 11,
        "kind": "Pit Trap"
      },
      {
        "x": 3,
        "y": 14,
        "kind": "Pit Trap"
      },
      {
        "x": 3,
        "y": 15,
        "kind": "Spear Trap"
      },
      {
        "x": 0,
        "y": 16,
        "kind": "Spear Trap"
      },
      {
        "x": 7,
        "y": 17,
        "kind": "Pit Trap"
      }
    ],
    "props": [
      {
        "x": 4,
        "y": 7,
        "w": 1,
        "h": 1,
        "kind": "Throne",
        "note": "Note E: Secret doors search finds nothing! Searching for treasure finds Melar's key \u2014 touching it slides the throne sideways to reveal the secret door!",
        "noteLetter": "E"
      },
      {
        "x": 7,
        "y": 6,
        "w": 2,
        "h": 3,
        "kind": "Alchemist",
        "note": "Note A: First hero to search for treasure finds a half-filled Potion of Healing (restores 2 BP) on the bench.",
        "noteLetter": "A",
        "itemId": "potion_healing"
      },
      {
        "x": 12,
        "y": 8,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "Melar's laboratory table."
      },
      {
        "x": 10,
        "y": 11,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "Note D: Melar's central laboratory \u2014 first hero to search for treasure finds the Talisman of Lore!",
        "noteLetter": "D",
        "itemId": "talisman_of_lore"
      },
      {
        "x": 13,
        "y": 11,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "Arcane bookshelves lining the southern wall."
      },
      {
        "x": 1,
        "y": 17,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note C: Poisonous gas trap (-2 BP if not disarmed). Contains 144 gold coins.",
        "noteLetter": "C",
        "gold": 144,
        "trapped": true,
        "trapDamage": 2
      },
      {
        "x": 6,
        "y": 13,
        "w": 3,
        "h": 2,
        "kind": "Rack",
        "note": "A dust-covered torture rack."
      },
      {
        "x": 11,
        "y": 14,
        "w": 1,
        "h": 3,
        "kind": "Cupboard",
        "note": "A tall wooden cupboard."
      }
    ],
    "monsters": [
      {
        "id": "q5-m1",
        "type": "Orc",
        "x": 5,
        "y": 4
      },
      {
        "id": "q5-m2",
        "type": "Orc",
        "x": 7,
        "y": 4
      },
      {
        "id": "q5-m3",
        "type": "Orc",
        "x": 6,
        "y": 5
      },
      {
        "id": "q5-m4",
        "type": "Zombie",
        "x": 11,
        "y": 7
      },
      {
        "id": "q5-m5",
        "type": "Skeleton",
        "x": 14,
        "y": 7
      },
      {
        "id": "q5-m6",
        "type": "Skeleton",
        "x": 15,
        "y": 8
      },
      {
        "id": "q5-m7",
        "type": "Zombie",
        "x": 15,
        "y": 9
      },
      {
        "id": "q5-m8",
        "type": "Mummy",
        "x": 11,
        "y": 10
      },
      {
        "id": "q5-m9",
        "type": "Gargoyle",
        "x": 4,
        "y": 12,
        "label": "Stone Gargoyle",
        "specialNote": "Note B: Appears to be a stone statue. Comes to life only after a hero opens the next door; cannot be harmed until it moves or attacks!"
      },
      {
        "id": "q5-m10",
        "type": "Zombie",
        "x": 7,
        "y": 12
      },
      {
        "id": "q5-m11",
        "type": "Skeleton",
        "x": 4,
        "y": 15
      },
      {
        "id": "q5-m12",
        "type": "Skeleton",
        "x": 1,
        "y": 16
      },
      {
        "id": "q5-m13",
        "type": "Skeleton",
        "x": 2,
        "y": 17
      },
      {
        "id": "q5-m14",
        "type": "Mummy",
        "x": 23,
        "y": 0
      },
      {
        "id": "q5-m15",
        "type": "Mummy",
        "x": 20,
        "y": 9
      },
      {
        "id": "q5-m16",
        "type": "Skeleton",
        "x": 9,
        "y": 12
      },
      {
        "id": "q5-m17",
        "type": "Zombie",
        "x": 8,
        "y": 18
      }
    ],
    "roomDescriptions": {
      "R1": "Dark walnut parquet timbers lie beneath the spiral stairway descending into Melar's ancient maze. The compact chamber is silent and bare, smelling of cedar dust and forgotten magic.",
      "R2": "Crimson-and-charcoal checkered marble paves this compact, empty northern room. Dust lies thick across the red-and-black tiles, untouched for years.",
      "R4": "Cold slate-blue flagstones stretch across this wide western audience hall. The room is starkly bare save for a single carved throne resting against the eastern wall, gleaming faintly in your torchlight.",
      "R5": "Moss-green flagstones floor this wide inner chamber. A cluttered alchemist's bench covered in dusty glassware lines the eastern wall\u2014one half-filled flask still glints atop it\u2014while three orcs prowl the mossy stone.",
      "R11": "Monumental ash-grey flagstones span Melar's grand central laboratory. A long wooden worktable anchors the middle of the hall with twin bookcases standing along the southern wall, while two zombies, two skeletons, and an ancient mummy shamble between the shelves.",
      "R12": "Warm ochre sandstone flagstones pave this square western chamber. No furniture breaks the bare golden stone\u2014only a towering, lifelike winged gargoyle standing motionless against the eastern wall like a carved statue.",
      "R22": "Pale sage-green stone lines this cramped two-by-three cell. A lone rotting zombie lurches slowly in the tight green gloom.",
      "R14": "Cold slate-blue flagstones chill this square southwestern vault. A stout iron-banded treasure chest rests in the far southwestern corner, guarded by three rattling skeletons.",
      "R15": "Deep burgundy-and-wine checkered tiles span this wide southern chamber. The hall is strangely empty of foes, occupied only by a dust-coated wooden torture rack along the northern side.",
      "R16": "Weathered mustard-ochre flagstones stretch through this narrow southern gallery. A tall wooden cupboard stands quietly against the eastern wall in the dim stillness."
    },
    "blockedRooms": [
      "R3",
      "R6",
      "R7",
      "R8",
      "R9",
      "R10",
      "R13",
      "R17",
      "R18",
      "R19",
      "R20",
      "R21"
    ],
    "blockedCorridors": [
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        12,
        5
      ],
      [
        13,
        5
      ],
      [
        9,
        6
      ],
      [
        10,
        6
      ],
      [
        11,
        6
      ],
      [
        12,
        6
      ],
      [
        13,
        6
      ],
      [
        9,
        7
      ],
      [
        25,
        11
      ],
      [
        25,
        12
      ],
      [
        25,
        13
      ],
      [
        12,
        14
      ],
      [
        13,
        14
      ],
      [
        25,
        14
      ],
      [
        12,
        15
      ],
      [
        13,
        15
      ],
      [
        25,
        15
      ],
      [
        12,
        16
      ],
      [
        13,
        16
      ],
      [
        25,
        16
      ],
      [
        12,
        17
      ],
      [
        13,
        17
      ],
      [
        25,
        17
      ],
      [
        12,
        18
      ],
      [
        13,
        18
      ],
      [
        14,
        18
      ],
      [
        15,
        18
      ],
      [
        16,
        18
      ],
      [
        17,
        18
      ],
      [
        18,
        18
      ],
      [
        19,
        18
      ],
      [
        20,
        18
      ],
      [
        21,
        18
      ],
      [
        22,
        18
      ],
      [
        23,
        18
      ],
      [
        24,
        18
      ],
      [
        25,
        18
      ]
    ],
    "alarms": [
      {
        "id": "q5_stone_gargoyle_ward",
        "triggers": {
          "doors": [
            {
              "x": 3,
              "y": 13,
              "side": "S"
            }
          ]
        },
        "revealAllAndOpenDoors": false,
        "theme": "amber",
        "kicker": "ARCANE WARD TRIGGERED!",
        "title": "THE STONE GARGOYLE AWAKENS!",
        "message": "Opening the southern door breaks Melar's stasis seal \u2014 the Stone Gargoyle grinds to life behind you!",
        "triggerLabel": "Gargoyle Chamber Door Opened \u2022 Quest 5"
      }
    ]
  },
  {
    "id": "q6",
    "name": "Quest 6: Legacy of the Orc Warlord",
    "intro": "\"Ulag's foul offspring, Grak, has sworn revenge on those who killed his father. Although it has taken him several months, he has finally tracked you down and captured you in an ambush. Now you are all held prisoner in his dungeons while he decides when and how you will meet your fate. While the guard sleeps outside your cell, you manage to pick the lock with an old rat bone. You must find your equipment and escape to the stairway.\"",
    "notes": "Wandering Monster: Abomination.\nHeroes begin in the room marked 'Cell' (cannot search for treasure in the cell). All equipment has been taken \u2014 heroes may not use weapons/armor/potions or cast spells until they recover their gear (unarmed: 1 Attack die, 2 Defend dice).\n\n\u2022 A. The heroes' equipment is stored in the cupboard in this room. When the room is searched for treasure, the equipment is found. Each remaining hero must then enter the room to collect their belongings and regain spellcasting.\n\u2022 B. These stairs lead out of the dungeon to freedom. Any hero who moves onto the stairway tile has escaped.\n\u2022 GRAK: Orc boss carrying a Staff and wearing a Wizard's Cloak (Wizard artifact if killed!). Stats \u2014 Movement: 8, Attack: 4, Defend: 4, Body: 3, Mind: 3. Dread Spells (1/turn instead of attacking): Fear, Sleep, Tempest.",
    "initialRevealed": [
      "R13"
    ],
    "startHero": {
      "x": 5,
      "y": 11
    },
    "stairs": {
      "x": 5,
      "y": 13,
      "w": 2,
      "h": 2,
      "corner": "NW"
    },
    "rockBlocks": [
      {
        "x": 12,
        "y": 1,
        "w": 2,
        "h": 1
      },
      {
        "x": 9,
        "y": 7,
        "w": 1,
        "h": 1
      },
      {
        "x": 16,
        "y": 8,
        "w": 1,
        "h": 1
      },
      {
        "x": 16,
        "y": 10,
        "w": 1,
        "h": 1
      },
      {
        "x": 2,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 0,
        "y": 2,
        "side": "E"
      },
      {
        "x": 5,
        "y": 9,
        "side": "S"
      },
      {
        "x": 9,
        "y": 8,
        "side": "E"
      },
      {
        "x": 15,
        "y": 9,
        "side": "E"
      },
      {
        "x": 18,
        "y": 8,
        "side": "S"
      },
      {
        "x": 0,
        "y": 17,
        "side": "E"
      },
      {
        "x": 6,
        "y": 17,
        "side": "S"
      },
      {
        "x": 8,
        "y": 16,
        "side": "E"
      },
      {
        "x": 10,
        "y": 17,
        "side": "S"
      },
      {
        "x": 19,
        "y": 17,
        "side": "S"
      }
    ],
    "traps": [
      {
        "x": 16,
        "y": 12,
        "kind": "Pit Trap"
      },
      {
        "x": 0,
        "y": 18,
        "kind": "Pit Trap"
      },
      {
        "x": 8,
        "y": 18,
        "kind": "Pit Trap"
      }
    ],
    "props": [
      {
        "x": 1,
        "y": 1,
        "w": 3,
        "h": 1,
        "kind": "Cupboard",
        "note": "Note A: All of the heroes' stolen equipment is stored in this cupboard! Searching restores gear and spellcasting.",
        "noteLetter": "A"
      },
      {
        "x": 4,
        "y": 1,
        "w": 1,
        "h": 3,
        "kind": "Weapons Rack",
        "note": "An orc armory rack alongside the equipment cupboard."
      },
      {
        "x": 19,
        "y": 5,
        "w": 2,
        "h": 3,
        "kind": "Rack",
        "note": "A grim torture rack in the eastern hall."
      },
      {
        "x": 12,
        "y": 8,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "A wide mess table surrounded by Grak's guards."
      },
      {
        "x": 5,
        "y": 11,
        "w": 2,
        "h": 1,
        "kind": "Marker",
        "note": "CELL: Heroes begin imprisoned here unarmed (1 Atk, 2 Def, no spells). Pick the lock and escape!",
        "markerText": "CELL"
      },
      {
        "x": 4,
        "y": 15,
        "w": 1,
        "h": 3,
        "kind": "Fireplace",
        "note": "A roaring dungeon fireplace."
      },
      {
        "x": 18,
        "y": 14,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "A heavy wooden table in the southeastern chamber."
      }
    ],
    "monsters": [
      {
        "id": "q6-m1",
        "type": "Goblin",
        "x": 3,
        "y": 2
      },
      {
        "id": "q6-m2",
        "type": "Orc",
        "x": 17,
        "y": 5
      },
      {
        "id": "q6-m3",
        "type": "Abomination",
        "x": 18,
        "y": 6
      },
      {
        "id": "q6-m4",
        "type": "Goblin",
        "x": 20,
        "y": 8
      },
      {
        "id": "q6-m5",
        "type": "Orc",
        "x": 11,
        "y": 8
      },
      {
        "id": "q6-m6",
        "type": "Abomination",
        "x": 11,
        "y": 9
      },
      {
        "id": "q6-m7",
        "type": "Orc",
        "x": 11,
        "y": 10
      },
      {
        "id": "q6-m8",
        "type": "Orc",
        "x": 14,
        "y": 8
      },
      {
        "id": "q6-m9",
        "type": "Abomination",
        "x": 14,
        "y": 9
      },
      {
        "id": "q6-m10",
        "type": "Orc",
        "x": 14,
        "y": 10
      },
      {
        "id": "q6-m11",
        "type": "Orc",
        "x": 3,
        "y": 16
      },
      {
        "id": "q6-m12",
        "type": "Orc",
        "x": 6,
        "y": 15,
        "label": "Grak",
        "isBoss": true,
        "move": 8,
        "atk": 4,
        "def": 4,
        "bp": 3,
        "mp": 3,
        "spells": "Fear, Sleep, Tempest",
        "specialNote": "Ulag's vengeful son! Carries a Staff & wears the Wizard's Cloak (Wizard artifact on defeat). Knows Fear, Sleep & Tempest."
      },
      {
        "id": "q6-m13",
        "type": "Orc",
        "x": 5,
        "y": 16
      },
      {
        "id": "q6-m14",
        "type": "Orc",
        "x": 7,
        "y": 16
      },
      {
        "id": "q6-m15",
        "type": "Orc",
        "x": 7,
        "y": 17
      },
      {
        "id": "q6-m16",
        "type": "Goblin",
        "x": 8,
        "y": 15
      },
      {
        "id": "q6-m17",
        "type": "Goblin",
        "x": 10,
        "y": 16
      },
      {
        "id": "q6-m18",
        "type": "Goblin",
        "x": 9,
        "y": 17
      },
      {
        "id": "q6-m19",
        "type": "Goblin",
        "x": 11,
        "y": 17
      },
      {
        "id": "q6-m20",
        "type": "Orc",
        "x": 25,
        "y": 1
      },
      {
        "id": "q6-m21",
        "type": "Goblin",
        "x": 17,
        "y": 9
      },
      {
        "id": "q6-m22",
        "type": "Goblin",
        "x": 24,
        "y": 9
      },
      {
        "id": "q6-m23",
        "type": "Abomination",
        "x": 12,
        "y": 12
      },
      {
        "id": "q6-m24",
        "type": "Goblin",
        "x": 5,
        "y": 18
      },
      {
        "id": "q6-m25",
        "type": "Orc",
        "x": 19,
        "y": 18
      },
      {
        "id": "q6-m26",
        "type": "Goblin",
        "x": 24,
        "y": 18
      }
    ],
    "roomDescriptions": {
      "R1": "Dark walnut parquet flooring creaks inside this compact northwestern storeroom. Along the eastern wall stand a tall wooden cupboard and a wooden weapons rack\u2014likely where the orcs stashed their captives' gear\u2014guarded by a lone skulking goblin.",
      "R9": "Honey-amber cobblestones pave this square inner torture room. A heavy wooden torture rack stands to the west while an orc, a goblin, and a hulking abomination loiter across the warm yellow bricks.",
      "R11": "Monumental ash-grey flagstones open into the grand Central Sanctum. A large timber feast table sits at the center of the hall, crowded by four snarling orcs and two massive abominations.",
      "R13": "Deep emerald-teal flagstones chill this cramped two-by-three dungeon cell where Grak's guards locked you away. Your weapons, armor, and spell gear have been stripped\u2014only bare stone and a picked cell door stand between you and freedom.",
      "R14": "Cold slate-blue flagstones line this square southwestern chamber. A wide stone fireplace warms the southern wall as a single armed orc stands watch.",
      "R15": "Deep burgundy-and-wine checkered tiles stretch across the southern escape hall, where the stone spiral stairway climbs toward daylight! Blocking your path across the dark red squares stands Grak\u2014Ulag's fierce son clad in a flowing cloak and gripping a staff\u2014backed by three orcs and a goblin.",
      "R16": "Weathered mustard-ochre flagstones pave this bare, narrow southern gallery. Three cackling goblins block the faded golden stone passage.",
      "R20": "Earthy chestnut-brown stone lines this quiet, narrow southeastern room. A solitary wooden table rests against the eastern wall, its surface bare."
    },
    "blockedRooms": [
      "R2",
      "R3",
      "R4",
      "R5",
      "R6",
      "R7",
      "R8",
      "R10",
      "R12",
      "R22",
      "R17",
      "R18",
      "R19",
      "R21"
    ],
    "blockedCorridors": [
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        12,
        5
      ],
      [
        13,
        5
      ],
      [
        9,
        6
      ],
      [
        10,
        6
      ],
      [
        11,
        6
      ],
      [
        12,
        6
      ],
      [
        13,
        6
      ],
      [
        14,
        6
      ],
      [
        15,
        6
      ],
      [
        16,
        6
      ],
      [
        16,
        7
      ]
    ]
  },
  {
    "id": "q7",
    "name": "Quest 7: The Lost Wizard",
    "intro": "\"Wardoz, the King's personal wizard, has disappeared. His Majesty fears the wizard has been murdered or succumbed to the lures of Dread magic. You must find out what happened to Wardoz. You are each to be paid 100 gold coins, upon returning to the stairway.\"",
    "notes": "Wandering Monster: Mummy.\n\n\u2022 A. All the Dread warriors in this quest are made of stone and may roll 1 extra Defend die (Defend: 5).\n\u2022 B. This is the weapons room. The first hero who searches for treasure in this room finds the magical artifact Borin's Armor. Its use is explained on the matching artifact card.\n\u2022 C. This chest has a trap with a poison needle in it. If a hero searches for treasure before the trap is disarmed, they lose 2 Body Points. They then find a flask filled with an unidentifiable purple liquid (if drunk, turns the hero into an unharmable stone statue for 5 turns).\n\u2022 D. Wardoz's treasure chest contains 144 gold coins. The zombie in this room is dressed in wizard's robes\u2014it is Wardoz! After destroying Wardoz, searching finds the coins and papers on his bench proving Dread magic turned him into a mindless zombie.",
    "initialRevealed": [
      "R5"
    ],
    "startHero": {
      "x": 6,
      "y": 6
    },
    "stairs": {
      "x": 7,
      "y": 4,
      "w": 2,
      "h": 2,
      "corner": "NE"
    },
    "rockBlocks": [
      {
        "x": 12,
        "y": 5,
        "w": 2,
        "h": 1
      },
      {
        "x": 1,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 20,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 13,
        "w": 2,
        "h": 1
      },
      {
        "x": 1,
        "y": 18,
        "w": 1,
        "h": 1
      },
      {
        "x": 9,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 4,
        "y": 6,
        "side": "E"
      },
      {
        "x": 3,
        "y": 8,
        "side": "S"
      },
      {
        "x": 5,
        "y": 9,
        "side": "S"
      },
      {
        "x": 4,
        "y": 12,
        "side": "E"
      },
      {
        "x": 2,
        "y": 13,
        "side": "S"
      },
      {
        "x": 2,
        "y": 17,
        "side": "S"
      },
      {
        "x": 7,
        "y": 17,
        "side": "S"
      },
      {
        "x": 18,
        "y": 9,
        "side": "S"
      },
      {
        "x": 17,
        "y": 15,
        "side": "E"
      },
      {
        "x": 19,
        "y": 13,
        "side": "S"
      },
      {
        "x": 20,
        "y": 15,
        "side": "E"
      }
    ],
    "traps": [
      {
        "x": 7,
        "y": 14,
        "kind": "Pit Trap"
      },
      {
        "x": 7,
        "y": 17,
        "kind": "Pit Trap"
      }
    ],
    "props": [
      {
        "x": 1,
        "y": 5,
        "w": 1,
        "h": 3,
        "kind": "Fireplace",
        "note": "A cold stone hearth."
      },
      {
        "x": 7,
        "y": 13,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note C: Poison needle trap (-2 BP if not disarmed). Contains a mysterious purple flask (turns drinker into a stone statue for 5 turns).",
        "noteLetter": "C",
        "trapped": true,
        "trapDamage": 2
      },
      {
        "x": 14,
        "y": 13,
        "w": 2,
        "h": 3,
        "kind": "Alchemist",
        "note": "Wardoz's alchemist bench covered in Dread magic papers."
      },
      {
        "x": 14,
        "y": 17,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note D: Wardoz's treasure chest \u2014 contains 144 gold coins and papers proving Wardoz was consumed by Dread magic.",
        "noteLetter": "D",
        "gold": 144
      },
      {
        "x": 19,
        "y": 10,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "A heavy oak table."
      },
      {
        "x": 24,
        "y": 14,
        "w": 1,
        "h": 3,
        "kind": "Weapons Rack",
        "note": "Note B: Weapons room \u2014 first hero who searches for treasure finds Borin's Armor!",
        "noteLetter": "B",
        "itemId": "borins_armor"
      }
    ],
    "monsters": [
      {
        "id": "q7-m1",
        "type": "Skeleton",
        "x": 3,
        "y": 6
      },
      {
        "id": "q7-m2",
        "type": "Skeleton",
        "x": 4,
        "y": 7
      },
      {
        "id": "q7-m3",
        "type": "Skeleton",
        "x": 1,
        "y": 11
      },
      {
        "id": "q7-m4",
        "type": "Skeleton",
        "x": 2,
        "y": 12
      },
      {
        "id": "q7-m5",
        "type": "Skeleton",
        "x": 3,
        "y": 13
      },
      {
        "id": "q7-m6",
        "type": "Skeleton",
        "x": 1,
        "y": 16
      },
      {
        "id": "q7-m7",
        "type": "Skeleton",
        "x": 2,
        "y": 17
      },
      {
        "id": "q7-m8",
        "type": "Dread Warrior",
        "x": 9,
        "y": 6,
        "label": "Stone Dread Warrior",
        "def": 5,
        "specialNote": "Note A: Made of living stone \u2014 rolls 1 extra Defend die (Defend: 5)!"
      },
      {
        "id": "q7-m9",
        "type": "Dread Warrior",
        "x": 16,
        "y": 6,
        "label": "Stone Dread Warrior",
        "def": 5,
        "specialNote": "Note A: Made of living stone \u2014 rolls 1 extra Defend die (Defend: 5)!"
      },
      {
        "id": "q7-m10",
        "type": "Dread Warrior",
        "x": 9,
        "y": 12,
        "label": "Stone Dread Warrior",
        "def": 5,
        "specialNote": "Note A: Made of living stone \u2014 rolls 1 extra Defend die (Defend: 5)!"
      },
      {
        "id": "q7-m11",
        "type": "Dread Warrior",
        "x": 16,
        "y": 12,
        "label": "Stone Dread Warrior",
        "def": 5,
        "specialNote": "Note A: Made of living stone \u2014 rolls 1 extra Defend die (Defend: 5)!"
      },
      {
        "id": "q7-m12",
        "type": "Zombie",
        "x": 16,
        "y": 14,
        "label": "Wardoz",
        "specialNote": "Note D: Dressed in wizard's robes \u2014 this mindless zombie is Wardoz!"
      },
      {
        "id": "q7-m13",
        "type": "Skeleton",
        "x": 18,
        "y": 13
      },
      {
        "id": "q7-m14",
        "type": "Gargoyle",
        "x": 19,
        "y": 17
      },
      {
        "id": "q7-m15",
        "type": "Skeleton",
        "x": 22,
        "y": 14
      },
      {
        "id": "q7-m16",
        "type": "Mummy",
        "x": 22,
        "y": 15
      },
      {
        "id": "q7-m17",
        "type": "Skeleton",
        "x": 22,
        "y": 16
      }
    ],
    "roomDescriptions": {
      "R4": "Cold slate-blue flagstones chill this wide western room. A cold stone fireplace dominates the northern wall while two skeletons clatter forward across the blue-grey stone.",
      "R5": "Moss-green flagstones welcome you at the foot of the spiral stairway. The wide inner chamber is quiet and bare, damp moss clinging to the stone seams as your search for Wardoz begins.",
      "R12": "Warm ochre sandstone flagstones pave this bare square western chamber. Three bleached skeletons turn hollow eye sockets toward the doorway, rusty blades raised.",
      "R13": "Deep emerald-teal flagstones darken this cramped, empty two-by-three alcove. Only cold drafts stir the dust.",
      "R14": "Cold slate-blue flagstones line this bare square southwestern room. Two silent skeletons stand sentinel across the pale blue-grey blocks.",
      "R15": "Deep burgundy-and-wine checkered tiles span this wide southern chamber. The hall is eerily devoid of guards\u2014only a single stout treasure chest rests invitingly near the southeastern corner.",
      "R17": "Dusty rose-crimson flagstones floor Wardoz's tragic workshop! An alchemist's bench strewn with scorched papers lines the northern wall beside an iron-bound treasure chest, and shambling slowly across the reddish stone is a zombie draped in tattered wizard's robes\u2014Wardoz himself!",
      "R18": "Cobalt-blue and navy checkered tiles gleam across this L-shaped chamber. A solitary wooden table sits against the eastern wall while a lone skeleton patrols the royal blue squares.",
      "R20": "Earthy chestnut-brown flagstones floor this narrow southeastern chamber. A hulking horned gargoyle looms across the dark umber stone, ready to strike.",
      "R21": "Moss-green flagstones pave this square southeastern weapons vault. A tall wooden weapons rack stands along the northern wall, fiercely guarded by two skeletons and a bandage-wrapped mummy."
    },
    "blockedRooms": [
      "R1",
      "R2",
      "R3",
      "R6",
      "R7",
      "R8",
      "R9",
      "R10",
      "R11",
      "R22",
      "R16",
      "R19"
    ],
    "blockedCorridors": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        11,
        0
      ],
      [
        12,
        0
      ],
      [
        13,
        0
      ],
      [
        14,
        0
      ],
      [
        15,
        0
      ],
      [
        16,
        0
      ],
      [
        17,
        0
      ],
      [
        18,
        0
      ],
      [
        19,
        0
      ],
      [
        20,
        0
      ],
      [
        21,
        0
      ],
      [
        22,
        0
      ],
      [
        23,
        0
      ],
      [
        24,
        0
      ],
      [
        25,
        0
      ],
      [
        0,
        1
      ],
      [
        12,
        1
      ],
      [
        13,
        1
      ],
      [
        25,
        1
      ],
      [
        0,
        2
      ],
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        25,
        2
      ],
      [
        0,
        3
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        25,
        3
      ],
      [
        0,
        4
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        25,
        4
      ],
      [
        0,
        5
      ],
      [
        25,
        5
      ],
      [
        0,
        6
      ],
      [
        25,
        6
      ],
      [
        0,
        7
      ],
      [
        25,
        7
      ],
      [
        0,
        8
      ],
      [
        25,
        8
      ],
      [
        0,
        9
      ],
      [
        21,
        9
      ],
      [
        22,
        9
      ],
      [
        23,
        9
      ],
      [
        24,
        9
      ],
      [
        25,
        9
      ],
      [
        0,
        10
      ],
      [
        25,
        10
      ],
      [
        0,
        11
      ],
      [
        25,
        11
      ],
      [
        0,
        12
      ],
      [
        25,
        12
      ],
      [
        0,
        13
      ],
      [
        25,
        13
      ],
      [
        0,
        14
      ],
      [
        12,
        14
      ],
      [
        13,
        14
      ],
      [
        25,
        14
      ],
      [
        0,
        15
      ],
      [
        12,
        15
      ],
      [
        13,
        15
      ],
      [
        25,
        15
      ],
      [
        0,
        16
      ],
      [
        12,
        16
      ],
      [
        13,
        16
      ],
      [
        25,
        16
      ],
      [
        0,
        17
      ],
      [
        12,
        17
      ],
      [
        13,
        17
      ],
      [
        25,
        17
      ],
      [
        0,
        18
      ],
      [
        10,
        18
      ],
      [
        11,
        18
      ],
      [
        12,
        18
      ],
      [
        13,
        18
      ],
      [
        14,
        18
      ],
      [
        15,
        18
      ],
      [
        16,
        18
      ],
      [
        17,
        18
      ],
      [
        18,
        18
      ],
      [
        19,
        18
      ],
      [
        20,
        18
      ],
      [
        21,
        18
      ],
      [
        22,
        18
      ],
      [
        23,
        18
      ],
      [
        24,
        18
      ],
      [
        25,
        18
      ]
    ]
  },
  {
    "id": "q8",
    "name": "Quest 8: The Fire Mage",
    "intro": "\"The orcs of the Dark Mountains have been using Elemental fire magic in their raids. Balur, the fire mage, is thought to be responsible for helping them. No fire magic can harm Balur and the King's wizards are unable to counter his spells. You have therefore been chosen to enter his lair, deep beneath Darkfire Crag. His Majesty offers each hero a reward of 100 gold coins for Balur's destruction.\"",
    "notes": "Wandering Monster: Abomination.\n\n\u2022 A. The treasure chest contains 150 gold coins and the artifact called the Wand of Magic. Its use is explained on the matching artifact card.\n\u2022 BALUR: Use the Dread sorcerer figure. Fire spells do NOT affect him! Stats \u2014 Movement: 8, Attack: 2, Defend: 5, Body: 3, Mind: 7. Spells (1 use each): Ball of Flame, Firestorm, Tempest, Summon Orcs, Fear, and Escape (teleports Balur to square 'XX' in the middle room \u2014 do not place him there until heroes open the door).",
    "initialRevealed": [
      "R10"
    ],
    "startHero": {
      "x": 23,
      "y": 6
    },
    "stairs": {
      "x": 21,
      "y": 7,
      "w": 2,
      "h": 2,
      "corner": "SW"
    },
    "rockBlocks": [
      {
        "x": 0,
        "y": 1,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 1,
        "w": 2,
        "h": 1
      },
      {
        "x": 11,
        "y": 6,
        "w": 1,
        "h": 1
      },
      {
        "x": 15,
        "y": 6,
        "w": 2,
        "h": 1
      },
      {
        "x": 1,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 8,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 25,
        "y": 8,
        "w": 1,
        "h": 1
      },
      {
        "x": 6,
        "y": 18,
        "w": 1,
        "h": 1
      },
      {
        "x": 9,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 24,
        "y": 6,
        "side": "E"
      },
      {
        "x": 24,
        "y": 11,
        "side": "E"
      },
      {
        "x": 19,
        "y": 9,
        "side": "S"
      },
      {
        "x": 19,
        "y": 13,
        "side": "S"
      },
      {
        "x": 19,
        "y": 17,
        "side": "S"
      },
      {
        "x": 15,
        "y": 17,
        "side": "S"
      },
      {
        "x": 15,
        "y": 9,
        "side": "E"
      },
      {
        "x": 2,
        "y": 0,
        "side": "S"
      },
      {
        "x": 0,
        "y": 6,
        "side": "E"
      },
      {
        "x": 2,
        "y": 8,
        "side": "S"
      },
      {
        "x": 4,
        "y": 9,
        "side": "S"
      },
      {
        "x": 3,
        "y": 13,
        "side": "S"
      },
      {
        "x": 2,
        "y": 17,
        "side": "S"
      },
      {
        "x": 5,
        "y": 17,
        "side": "S"
      },
      {
        "x": 7,
        "y": 17,
        "side": "S"
      },
      {
        "x": 7,
        "y": 10,
        "side": "N",
        "secret": true
      },
      {
        "x": 9,
        "y": 12,
        "side": "W",
        "secret": true
      },
      {
        "x": 3,
        "y": 3,
        "side": "S"
      }
    ],
    "traps": [
      {
        "x": 1,
        "y": 0,
        "kind": "Pit Trap"
      },
      {
        "x": 0,
        "y": 5,
        "kind": "Spear Trap"
      },
      {
        "x": 0,
        "y": 12,
        "kind": "Spear Trap"
      },
      {
        "x": 0,
        "y": 18,
        "kind": "Spear Trap"
      },
      {
        "x": 9,
        "y": 6,
        "kind": "Pit Trap"
      },
      {
        "x": 16,
        "y": 8,
        "kind": "Spear Trap"
      },
      {
        "x": 6,
        "y": 17,
        "kind": "Pit Trap"
      },
      {
        "x": 7,
        "y": 18,
        "kind": "Pit Trap"
      },
      {
        "x": 25,
        "y": 9,
        "kind": "Spear Trap"
      },
      {
        "x": 25,
        "y": 10,
        "kind": "Spear Trap"
      }
    ],
    "props": [
      {
        "x": 10,
        "y": 8,
        "w": 2,
        "h": 3,
        "kind": "Sorcerer's Table",
        "note": "Balur's arcane sanctuary table."
      },
      {
        "x": 13,
        "y": 7,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "Shelves of charred pyromancy grimoires."
      },
      {
        "x": 13,
        "y": 11,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "Heavy bookshelves lining the south wall."
      },
      {
        "x": 12,
        "y": 9,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "XX: Balur's Escape spell teleports him here (do not place him until heroes open the door).",
        "markerText": "XX"
      },
      {
        "x": 14,
        "y": 14,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "An orc garrison table."
      },
      {
        "x": 21,
        "y": 11,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note A: Contains 150 gold coins and the Wand of Magic artifact!",
        "noteLetter": "A",
        "gold": 150,
        "itemId": "wand_of_magic"
      }
    ],
    "monsters": [
      {
        "id": "q8-m1",
        "type": "Skeleton",
        "x": 1,
        "y": 2
      },
      {
        "id": "q8-m2",
        "type": "Skeleton",
        "x": 2,
        "y": 2
      },
      {
        "id": "q8-m3",
        "type": "Skeleton",
        "x": 3,
        "y": 2
      },
      {
        "id": "q8-m4",
        "type": "Skeleton",
        "x": 4,
        "y": 2
      },
      {
        "id": "q8-m5",
        "type": "Dread Boss",
        "x": 2,
        "y": 3,
        "label": "Balur",
        "isBoss": true,
        "move": 8,
        "atk": 2,
        "def": 5,
        "bp": 3,
        "mp": 7,
        "spells": "Ball of Flame, Firestorm, Tempest, Summon Orcs, Fear, Escape",
        "specialNote": "The Fire Mage! Fire spells do NOT harm him. Escape teleports him to square XX in the middle room."
      },
      {
        "id": "q8-m6",
        "type": "Zombie",
        "x": 3,
        "y": 6
      },
      {
        "id": "q8-m7",
        "type": "Mummy",
        "x": 12,
        "y": 8
      },
      {
        "id": "q8-m8",
        "type": "Mummy",
        "x": 12,
        "y": 10
      },
      {
        "id": "q8-m9",
        "type": "Zombie",
        "x": 15,
        "y": 8
      },
      {
        "id": "q8-m10",
        "type": "Zombie",
        "x": 15,
        "y": 10
      },
      {
        "id": "q8-m11",
        "type": "Skeleton",
        "x": 4,
        "y": 10
      },
      {
        "id": "q8-m12",
        "type": "Skeleton",
        "x": 3,
        "y": 13
      },
      {
        "id": "q8-m13",
        "type": "Skeleton",
        "x": 3,
        "y": 14
      },
      {
        "id": "q8-m14",
        "type": "Skeleton",
        "x": 2,
        "y": 17
      },
      {
        "id": "q8-m15",
        "type": "Skeleton",
        "x": 6,
        "y": 16
      },
      {
        "id": "q8-m16",
        "type": "Orc",
        "x": 15,
        "y": 13
      },
      {
        "id": "q8-m17",
        "type": "Orc",
        "x": 16,
        "y": 16
      },
      {
        "id": "q8-m18",
        "type": "Orc",
        "x": 22,
        "y": 11
      },
      {
        "id": "q8-m19",
        "type": "Orc",
        "x": 23,
        "y": 12
      },
      {
        "id": "q8-m20",
        "type": "Orc",
        "x": 19,
        "y": 15
      },
      {
        "id": "q8-m21",
        "type": "Orc",
        "x": 20,
        "y": 16
      },
      {
        "id": "q8-m22",
        "type": "Zombie",
        "x": 0,
        "y": 0
      },
      {
        "id": "q8-m23",
        "type": "Zombie",
        "x": 24,
        "y": 0
      },
      {
        "id": "q8-m24",
        "type": "Skeleton",
        "x": 16,
        "y": 12
      },
      {
        "id": "q8-m25",
        "type": "Skeleton",
        "x": 5,
        "y": 18
      }
    ],
    "roomDescriptions": {
      "R1": "Dark walnut parquet timbers crackle with dry heat inside this compact northwestern sanctum! Four rattling skeletons form a shield wall around Balur the Fire Mage\u2014a Dread sorcerer wreathed in shimmering crimson embers.",
      "R4": "Cold slate-blue flagstones chill this wide, bare western chamber. A lone decaying zombie shambles aimlessly across the blue-grey stone.",
      "R10": "Olive-moss flagstones lie beneath the spiral stairway descending into Darkfire Crag. This square eastern entry chamber is empty and still, smelling faintly of woodsmoke and sulfur.",
      "R11": "Monumental ash-grey flagstones span the grand Central Sanctum. Twin tall bookcases flank the northern and southern walls while an arcane sorcerer's table stands to the east\u2014and two mummies and two zombies patrol the shadowed stone.",
      "R12": "Warm ochre sandstone tiles pave this bare square western room. Two armed skeletons advance silently over the dusty golden blocks.",
      "R22": "Pale sage-green stone lines this cramped, empty two-by-three inner cell. A dry draft whispers along the pale green walls.",
      "R14": "Cold slate-blue flagstones cover this bare square southwestern chamber. Two skeletons stand guard amidst the cold stone shadows.",
      "R15": "Deep burgundy-and-wine checkered tiles span this wide southern hall. No furniture remains\u2014only a solitary skeleton patrolling the dark crimson checkerboard.",
      "R17": "Dusty rose-crimson flagstones pave this wide southern chamber. A heavy timber table occupies the center of the reddish stone floor, guarded by two battle-ready orcs.",
      "R18": "Cobalt-blue and navy checkered tiles gleam across this empty L-shaped chamber. The bold royal blue floor stands bare and silent.",
      "R19": "Warm ochre-sandstone flagstones line this square eastern watchpost. A stout treasure chest rests against the northern wall, fiercely watched by two snarling orcs.",
      "R20": "Earthy chestnut-brown stone paves this bare, narrow southeastern barracks. Two armed orcs block the umber flagstones with raised swords."
    },
    "blockedRooms": [
      "R2",
      "R3",
      "R5",
      "R6",
      "R7",
      "R8",
      "R9",
      "R13",
      "R16",
      "R21"
    ],
    "blockedCorridors": [
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        12,
        5
      ],
      [
        13,
        5
      ],
      [
        12,
        6
      ],
      [
        13,
        6
      ],
      [
        14,
        6
      ],
      [
        1,
        18
      ]
    ]
  },
  {
    "id": "q9",
    "name": "Quest 9: Race Against Time",
    "intro": "\"A guide has led you into an underground maze that is rumored to hold a great secret. He has led you down many dark corridors and finally you find yourself in a room with three doors. Suddenly the guide puts out his torch and in darkness you hear him laugh. 'Farewell, my heroes,' he taunts as he makes his escape. You realize to your horror that it is a trap! You must escape (make it back to the stairway) or perish in this dark, forgotten hole.\"",
    "notes": "Wandering Monster: Abomination.\n\n\u2022 A. This is the room where the heroes begin their quest.\n\u2022 B. These treasure chests each contain 100 gold coins.\n\u2022 C. This chest has a trap with poisonous gas. If a hero searches for treasure before the trap is disarmed, they lose 3 Body Points. Inside the chest is the artifact called the Elixir of Life. Its use is explained on the matching artifact card.",
    "initialRevealed": [
      "R20"
    ],
    "startHero": {
      "x": 19,
      "y": 15
    },
    "stairs": {
      "x": 7,
      "y": 4,
      "w": 2,
      "h": 2,
      "corner": "NE"
    },
    "rockBlocks": [
      {
        "x": 5,
        "y": 0,
        "w": 1,
        "h": 1
      },
      {
        "x": 5,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 13,
        "w": 2,
        "h": 1
      },
      {
        "x": 21,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 2,
        "y": 0,
        "side": "S"
      },
      {
        "x": 3,
        "y": 3,
        "side": "S"
      },
      {
        "x": 4,
        "y": 5,
        "side": "E"
      },
      {
        "x": 4,
        "y": 8,
        "side": "S"
      },
      {
        "x": 4,
        "y": 11,
        "side": "E"
      },
      {
        "x": 2,
        "y": 13,
        "side": "S"
      },
      {
        "x": 4,
        "y": 15,
        "side": "E"
      },
      {
        "x": 8,
        "y": 15,
        "side": "E"
      },
      {
        "x": 11,
        "y": 14,
        "side": "E"
      },
      {
        "x": 19,
        "y": 13,
        "side": "S"
      },
      {
        "x": 17,
        "y": 16,
        "side": "E"
      },
      {
        "x": 20,
        "y": 16,
        "side": "E"
      },
      {
        "x": 7,
        "y": 11,
        "side": "W",
        "secret": true
      },
      {
        "x": 19,
        "y": 18,
        "side": "N",
        "secret": true
      }
    ],
    "traps": [],
    "props": [
      {
        "x": 6,
        "y": 10,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note B: Contains 100 gold coins.",
        "noteLetter": "B",
        "gold": 100
      },
      {
        "x": 6,
        "y": 12,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note B: Contains 100 gold coins.",
        "noteLetter": "B",
        "gold": 100
      },
      {
        "x": 8,
        "y": 11,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note C: Poisonous gas trap (-3 BP if not disarmed). Contains the Elixir of Life artifact!",
        "noteLetter": "C",
        "itemId": "elixir_of_life",
        "trapped": true,
        "trapDamage": 3
      },
      {
        "x": 1,
        "y": 15,
        "w": 1,
        "h": 3,
        "kind": "Fireplace",
        "note": "A cold stone hearth."
      },
      {
        "x": 5,
        "y": 16,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "A rough wooden table."
      },
      {
        "x": 19,
        "y": 16,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Note A: Starting chamber \u2014 three doors surround you in the darkness (plus a hidden secret door south!).",
        "markerText": "A"
      }
    ],
    "monsters": [
      {
        "id": "q9-m1",
        "type": "Orc",
        "x": 1,
        "y": 0
      },
      {
        "id": "q9-m2",
        "type": "Orc",
        "x": 4,
        "y": 9
      },
      {
        "id": "q9-m3",
        "type": "Orc",
        "x": 13,
        "y": 14
      },
      {
        "id": "q9-m4",
        "type": "Goblin",
        "x": 2,
        "y": 4
      },
      {
        "id": "q9-m5",
        "type": "Goblin",
        "x": 4,
        "y": 4
      },
      {
        "id": "q9-m6",
        "type": "Goblin",
        "x": 3,
        "y": 5
      },
      {
        "id": "q9-m7",
        "type": "Goblin",
        "x": 2,
        "y": 6
      },
      {
        "id": "q9-m8",
        "type": "Orc",
        "x": 5,
        "y": 10
      },
      {
        "id": "q9-m9",
        "type": "Orc",
        "x": 5,
        "y": 12
      },
      {
        "id": "q9-m10",
        "type": "Dread Warrior",
        "x": 7,
        "y": 12
      },
      {
        "id": "q9-m11",
        "type": "Abomination",
        "x": 7,
        "y": 14
      },
      {
        "id": "q9-m12",
        "type": "Abomination",
        "x": 7,
        "y": 15
      },
      {
        "id": "q9-m13",
        "type": "Goblin",
        "x": 10,
        "y": 14
      },
      {
        "id": "q9-m14",
        "type": "Dread Warrior",
        "x": 9,
        "y": 15
      },
      {
        "id": "q9-m15",
        "type": "Goblin",
        "x": 10,
        "y": 15
      },
      {
        "id": "q9-m16",
        "type": "Goblin",
        "x": 17,
        "y": 15
      },
      {
        "id": "q9-m17",
        "type": "Orc",
        "x": 16,
        "y": 16
      },
      {
        "id": "q9-m18",
        "type": "Goblin",
        "x": 17,
        "y": 17
      },
      {
        "id": "q9-m19",
        "type": "Orc",
        "x": 18,
        "y": 12
      },
      {
        "id": "q9-m20",
        "type": "Orc",
        "x": 19,
        "y": 12
      },
      {
        "id": "q9-m21",
        "type": "Orc",
        "x": 20,
        "y": 12
      },
      {
        "id": "q9-m22",
        "type": "Goblin",
        "x": 21,
        "y": 15
      },
      {
        "id": "q9-m23",
        "type": "Orc",
        "x": 22,
        "y": 16
      },
      {
        "id": "q9-m24",
        "type": "Goblin",
        "x": 21,
        "y": 17
      }
    ],
    "roomDescriptions": {
      "R1": "Dark walnut parquet flooring spans this quiet, empty northwestern room. Dust coats the dark wooden squares in total stillness.",
      "R4": "Cold slate-blue flagstones chill this bare, wide western hall. Four cackling goblins swarm across the blue-grey stone, daggers flashing in your torchlight.",
      "R5": "Moss-green flagstones open around the stone spiral stairway leading back up to safety! The wide chamber stands empty and unguarded\u2014freedom is right before you.",
      "R12": "Warm ochre sandstone flagstones pave this empty square western room. Bare golden stone stretches from wall to wall.",
      "R13": "Deep emerald-teal flagstones darken this cramped two-by-three treasury alcove. Twin iron-banded treasure chests sit against the southern wall, guarded closely by two armored orcs.",
      "R22": "Pale sage-green stone lines this tight two-by-three inner vault. A solitary treasure chest sits along the northern wall behind an imposing black-armored Dread warrior.",
      "R14": "Cold slate-blue flagstones floor this square southwestern chamber. A cold stone fireplace dominates the northern wall, its hearth choked with grey ash\u2014no foes lurk here.",
      "R15": "Deep burgundy-and-wine checkered tiles span this wide southern mess hall. A long wooden table sits near the western wall while two hulking scaled abominations block the dark red squares.",
      "R16": "Weathered mustard-ochre flagstones stretch through this bare, narrow southern gallery. Two goblins dart beside a towering black-armored Dread warrior.",
      "R17": "Dusty rose-crimson flagstones pave this bare, wide southern chamber. Two goblins and a burly orc prowl across the faded reddish stone.",
      "R18": "Cobalt-blue and navy checkered tiles gleam beneath your boots in this bare L-shaped chamber. Three armed orcs stand ready across the vivid royal blue squares.",
      "R20": "Earthy chestnut-brown stone chills this narrow, bare southeastern chamber with three doorways\u2014the dark trap where your treacherous guide snuffed out his torch and abandoned you! You must fight your way to the stairway to survive.",
      "R21": "Moss-green flagstones cover this bare square southeastern room. Two goblins and an orc spring forward across the damp green stone."
    },
    "blockedRooms": [
      "R2",
      "R3",
      "R6",
      "R7",
      "R8",
      "R9",
      "R10",
      "R11",
      "R19"
    ],
    "blockedCorridors": [
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        11,
        0
      ],
      [
        12,
        0
      ],
      [
        13,
        0
      ],
      [
        14,
        0
      ],
      [
        15,
        0
      ],
      [
        16,
        0
      ],
      [
        17,
        0
      ],
      [
        18,
        0
      ],
      [
        19,
        0
      ],
      [
        20,
        0
      ],
      [
        21,
        0
      ],
      [
        22,
        0
      ],
      [
        23,
        0
      ],
      [
        24,
        0
      ],
      [
        25,
        0
      ],
      [
        12,
        1
      ],
      [
        13,
        1
      ],
      [
        25,
        1
      ],
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        25,
        2
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        25,
        3
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        25,
        4
      ],
      [
        12,
        5
      ],
      [
        13,
        5
      ],
      [
        25,
        5
      ],
      [
        9,
        6
      ],
      [
        10,
        6
      ],
      [
        11,
        6
      ],
      [
        12,
        6
      ],
      [
        13,
        6
      ],
      [
        14,
        6
      ],
      [
        15,
        6
      ],
      [
        16,
        6
      ],
      [
        25,
        6
      ],
      [
        9,
        7
      ],
      [
        16,
        7
      ],
      [
        25,
        7
      ],
      [
        9,
        8
      ],
      [
        16,
        8
      ],
      [
        25,
        8
      ],
      [
        6,
        9
      ],
      [
        7,
        9
      ],
      [
        8,
        9
      ],
      [
        9,
        9
      ],
      [
        16,
        9
      ],
      [
        17,
        9
      ],
      [
        18,
        9
      ],
      [
        19,
        9
      ],
      [
        20,
        9
      ],
      [
        21,
        9
      ],
      [
        22,
        9
      ],
      [
        23,
        9
      ],
      [
        24,
        9
      ],
      [
        25,
        9
      ],
      [
        9,
        10
      ],
      [
        16,
        10
      ],
      [
        25,
        10
      ],
      [
        9,
        11
      ],
      [
        16,
        11
      ],
      [
        25,
        11
      ],
      [
        9,
        12
      ],
      [
        10,
        12
      ],
      [
        11,
        12
      ],
      [
        12,
        12
      ],
      [
        13,
        12
      ],
      [
        14,
        12
      ],
      [
        15,
        12
      ],
      [
        16,
        12
      ],
      [
        25,
        12
      ],
      [
        25,
        13
      ],
      [
        25,
        14
      ],
      [
        25,
        15
      ],
      [
        25,
        16
      ],
      [
        25,
        17
      ],
      [
        22,
        18
      ],
      [
        23,
        18
      ],
      [
        24,
        18
      ],
      [
        25,
        18
      ]
    ]
  },
  {
    "id": "q10",
    "name": "Quest 10: Castle of Mystery",
    "intro": "\"Long ago, a wizard named Ollar discovered the entrance to a gold mine. Using his great powers, he built a magic castle above the mine to protect it. The lower chamber of the castle has many magical doors and is guarded by a host of monsters who were trapped in time. Can you find the entrance to the gold mine? Others have tried, but the castle thwarted them every time.\"",
    "notes": "Wandering Monster: Ollar's ghost appears, chuckles wildly, and disappears.\nAs soon as a hero moves through ANY door, they stop immediately and roll 2 red dice, teleporting to the square matching the dice total (2/12, 3..11). If occupied, the occupant loses 1 BP and rolls 2 red dice to teleport! Heroes may pass through only 1 door per turn.\n\n\u2022 A. If both of these Dread warriors are defeated, the first hero to search for treasure finds the magical artifact Ring of Return.\n\u2022 B. Mine Entrance: Any player entering may take 5,000 gold coins (cannot attack or defend while carrying; disappears if put down). When the quest ends (all monsters killed or all heroes exit via roll of 2 or 12), tell them it is FOOL'S GOLD and worthless!",
    "initialRevealed": [
      "R14"
    ],
    "startHero": {
      "x": 3,
      "y": 15
    },
    "stairs": {
      "x": 1,
      "y": 16,
      "w": 2,
      "h": 2,
      "corner": "SW"
    },
    "rockBlocks": [],
    "doors": [
      {
        "x": 4,
        "y": 13,
        "side": "S"
      },
      {
        "x": 8,
        "y": 2,
        "side": "E"
      },
      {
        "x": 4,
        "y": 6,
        "side": "E"
      },
      {
        "x": 6,
        "y": 11,
        "side": "E"
      },
      {
        "x": 8,
        "y": 15,
        "side": "E"
      },
      {
        "x": 15,
        "y": 9,
        "side": "E"
      },
      {
        "x": 16,
        "y": 2,
        "side": "E"
      },
      {
        "x": 17,
        "y": 16,
        "side": "E"
      },
      {
        "x": 22,
        "y": 13,
        "side": "S"
      },
      {
        "x": 22,
        "y": 4,
        "side": "S"
      }
    ],
    "traps": [],
    "props": [
      {
        "x": 4,
        "y": 14,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 2/12 \u2014 Stepping through any door and rolling 2 or 12 returns you to the stairs!",
        "markerText": "2/12"
      },
      {
        "x": 9,
        "y": 2,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 3",
        "markerText": "3"
      },
      {
        "x": 4,
        "y": 6,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 4",
        "markerText": "4"
      },
      {
        "x": 6,
        "y": 11,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 5",
        "markerText": "5"
      },
      {
        "x": 9,
        "y": 15,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 6",
        "markerText": "6"
      },
      {
        "x": 15,
        "y": 9,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 7",
        "markerText": "7"
      },
      {
        "x": 16,
        "y": 2,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 8",
        "markerText": "8"
      },
      {
        "x": 14,
        "y": 4,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Note B: Entrance to Ollar's Gold Mine! 5,000 Fool's Gold (carrier cannot attack/defend; revealed worthless when quest ends!).",
        "markerText": "B"
      },
      {
        "x": 17,
        "y": 16,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 9",
        "markerText": "9"
      },
      {
        "x": 22,
        "y": 13,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 10",
        "markerText": "10"
      },
      {
        "x": 23,
        "y": 11,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Note A: Defeat both Dread Warriors and search to claim the Ring of Return artifact!",
        "markerText": "A",
        "itemId": "ring_of_return"
      },
      {
        "x": 22,
        "y": 4,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Teleport Square 11",
        "markerText": "11"
      }
    ],
    "monsters": [
      {
        "id": "q10-m1",
        "type": "Skeleton",
        "x": 10,
        "y": 1
      },
      {
        "id": "q10-m2",
        "type": "Zombie",
        "x": 10,
        "y": 3
      },
      {
        "id": "q10-m3",
        "type": "Zombie",
        "x": 9,
        "y": 4
      },
      {
        "id": "q10-m4",
        "type": "Orc",
        "x": 3,
        "y": 5
      },
      {
        "id": "q10-m5",
        "type": "Orc",
        "x": 2,
        "y": 6
      },
      {
        "id": "q10-m6",
        "type": "Dread Warrior",
        "x": 5,
        "y": 10
      },
      {
        "id": "q10-m7",
        "type": "Mummy",
        "x": 10,
        "y": 16
      },
      {
        "id": "q10-m8",
        "type": "Goblin",
        "x": 13,
        "y": 8
      },
      {
        "id": "q10-m9",
        "type": "Goblin",
        "x": 12,
        "y": 9
      },
      {
        "id": "q10-m10",
        "type": "Goblin",
        "x": 11,
        "y": 10
      },
      {
        "id": "q10-m11",
        "type": "Goblin",
        "x": 13,
        "y": 11
      },
      {
        "id": "q10-m12",
        "type": "Mummy",
        "x": 16,
        "y": 13
      },
      {
        "id": "q10-m13",
        "type": "Skeleton",
        "x": 15,
        "y": 15
      },
      {
        "id": "q10-m14",
        "type": "Skeleton",
        "x": 14,
        "y": 16
      },
      {
        "id": "q10-m15",
        "type": "Skeleton",
        "x": 16,
        "y": 17
      },
      {
        "id": "q10-m16",
        "type": "Dread Warrior",
        "x": 22,
        "y": 11,
        "specialNote": "Note A: Defeat both Dread Warriors to find the Ring of Return!"
      },
      {
        "id": "q10-m17",
        "type": "Dread Warrior",
        "x": 24,
        "y": 12,
        "specialNote": "Note A: Defeat both Dread Warriors to find the Ring of Return!"
      },
      {
        "id": "q10-m18",
        "type": "Orc",
        "x": 22,
        "y": 1
      },
      {
        "id": "q10-m19",
        "type": "Orc",
        "x": 21,
        "y": 2
      },
      {
        "id": "q10-m20",
        "type": "Orc",
        "x": 24,
        "y": 3
      }
    ],
    "roomDescriptions": {
      "R3": "Weathered verdigris-teal flagstones stretch through this bare, narrow chamber sealed by Ollar's magic. A glowing numeral '3' shimmers beside the western door while a skeleton and two shambling zombies lurch across the sea-green stone.",
      "R4": "Cold slate-blue flagstones chill this bare, wide western chamber. A glowing numeral '4' pulses by the eastern doorway, watched closely by two startled orcs.",
      "R6": "Deep brick-red flagstones give way to a jagged mine opening carved straight into the western wall of this narrow chamber! A glowing numeral '8' gleams by the eastern door, and glittering mounds of bright gold coins spill invitingly from the dark shaft.",
      "R8": "Warm golden cobblestones pave this square northeastern vault. A glowing numeral '11' shines beside the southern doorway while three snarling orcs guard the bright amber bricks.",
      "R11": "Monumental ash-grey flagstones span the grand Central Sanctum of Ollar's castle. The vast stone hall is completely bare save for a glowing numeral '7' beside the eastern doorway\u2014and four chittering goblins racing across the grey stone.",
      "R13": "Deep emerald-teal flagstones darken this cramped two-by-three alcove. A glowing numeral '5' shines by the eastern door, where a lone black-armored Dread warrior fills the tight emerald space.",
      "R14": "Cold slate-blue flagstones welcome you at the base of the spiral stairway into Ollar's Castle of Mystery. Beside the eastern door glows the arcane mark '2/12'\u2014stepping through any doorway here bends space itself.",
      "R16": "Weathered mustard-ochre flagstones stretch across this bare, narrow southern gallery. A glowing numeral '6' flickers near the western door as an ancient mummy stalks silently across the faded gold stone.",
      "R17": "Dusty rose-crimson flagstones floor this bare, wide southern tomb-chamber. A glowing numeral '9' shimmers beside the eastern door while a mummy commands three rattling skeletons across the rose-hued blocks.",
      "R19": "Warm ochre-sandstone flagstones pave this square eastern watchpost. A glowing numeral '10' shines at the southern door, and two towering black-armored Dread warriors stand sentinel over the center of the golden stone."
    },
    "blockedRooms": [
      "R1",
      "R2",
      "R5",
      "R7",
      "R9",
      "R10",
      "R12",
      "R22",
      "R15",
      "R18",
      "R20",
      "R21"
    ],
    "blockedCorridors": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        11,
        0
      ],
      [
        12,
        0
      ],
      [
        13,
        0
      ],
      [
        14,
        0
      ],
      [
        15,
        0
      ],
      [
        16,
        0
      ],
      [
        17,
        0
      ],
      [
        18,
        0
      ],
      [
        19,
        0
      ],
      [
        20,
        0
      ],
      [
        21,
        0
      ],
      [
        22,
        0
      ],
      [
        23,
        0
      ],
      [
        24,
        0
      ],
      [
        25,
        0
      ],
      [
        0,
        1
      ],
      [
        12,
        1
      ],
      [
        13,
        1
      ],
      [
        25,
        1
      ],
      [
        0,
        2
      ],
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        25,
        2
      ],
      [
        0,
        3
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        25,
        3
      ],
      [
        0,
        4
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        25,
        4
      ],
      [
        0,
        5
      ],
      [
        12,
        5
      ],
      [
        13,
        5
      ],
      [
        25,
        5
      ],
      [
        0,
        6
      ],
      [
        9,
        6
      ],
      [
        10,
        6
      ],
      [
        11,
        6
      ],
      [
        12,
        6
      ],
      [
        13,
        6
      ],
      [
        14,
        6
      ],
      [
        15,
        6
      ],
      [
        16,
        6
      ],
      [
        25,
        6
      ],
      [
        0,
        7
      ],
      [
        9,
        7
      ],
      [
        16,
        7
      ],
      [
        25,
        7
      ],
      [
        0,
        8
      ],
      [
        9,
        8
      ],
      [
        16,
        8
      ],
      [
        25,
        8
      ],
      [
        0,
        9
      ],
      [
        1,
        9
      ],
      [
        2,
        9
      ],
      [
        3,
        9
      ],
      [
        4,
        9
      ],
      [
        5,
        9
      ],
      [
        6,
        9
      ],
      [
        7,
        9
      ],
      [
        8,
        9
      ],
      [
        9,
        9
      ],
      [
        17,
        9
      ],
      [
        18,
        9
      ],
      [
        19,
        9
      ],
      [
        20,
        9
      ],
      [
        21,
        9
      ],
      [
        22,
        9
      ],
      [
        23,
        9
      ],
      [
        24,
        9
      ],
      [
        25,
        9
      ],
      [
        0,
        10
      ],
      [
        9,
        10
      ],
      [
        16,
        10
      ],
      [
        25,
        10
      ],
      [
        0,
        11
      ],
      [
        9,
        11
      ],
      [
        16,
        11
      ],
      [
        25,
        11
      ],
      [
        0,
        12
      ],
      [
        9,
        12
      ],
      [
        10,
        12
      ],
      [
        11,
        12
      ],
      [
        12,
        12
      ],
      [
        13,
        12
      ],
      [
        14,
        12
      ],
      [
        15,
        12
      ],
      [
        16,
        12
      ],
      [
        25,
        12
      ],
      [
        0,
        13
      ],
      [
        12,
        13
      ],
      [
        13,
        13
      ],
      [
        25,
        13
      ],
      [
        0,
        14
      ],
      [
        12,
        14
      ],
      [
        13,
        14
      ],
      [
        25,
        14
      ],
      [
        0,
        15
      ],
      [
        12,
        15
      ],
      [
        13,
        15
      ],
      [
        25,
        15
      ],
      [
        0,
        16
      ],
      [
        12,
        16
      ],
      [
        13,
        16
      ],
      [
        25,
        16
      ],
      [
        0,
        17
      ],
      [
        12,
        17
      ],
      [
        13,
        17
      ],
      [
        25,
        17
      ],
      [
        0,
        18
      ],
      [
        1,
        18
      ],
      [
        2,
        18
      ],
      [
        3,
        18
      ],
      [
        4,
        18
      ],
      [
        5,
        18
      ],
      [
        6,
        18
      ],
      [
        7,
        18
      ],
      [
        8,
        18
      ],
      [
        9,
        18
      ],
      [
        10,
        18
      ],
      [
        11,
        18
      ],
      [
        12,
        18
      ],
      [
        13,
        18
      ],
      [
        14,
        18
      ],
      [
        15,
        18
      ],
      [
        16,
        18
      ],
      [
        17,
        18
      ],
      [
        18,
        18
      ],
      [
        19,
        18
      ],
      [
        20,
        18
      ],
      [
        21,
        18
      ],
      [
        22,
        18
      ],
      [
        23,
        18
      ],
      [
        24,
        18
      ],
      [
        25,
        18
      ]
    ]
  },
  {
    "id": "q11",
    "name": "Quest 11: Bastion of Dread",
    "intro": "\"Lands to the east have been plagued by marauding orcs and goblins who have allied themselves with Zargon. The King has ordered that a band of worthy heroes should be sent forth to destroy them. The orcs are well-protected in a strong underground fortress known as the Bastion of Dread. They are led by a small group of Dread warriors. You must fight your way in and kill all of the monsters you find. A hero earns a bounty of 10 gold coins for each goblin killed; 20 gold coins for each orc killed; 30 gold coins for each abomination killed; and 50 gold coins for each Dread warrior killed.\"",
    "notes": "Wandering Monster: Abomination.\nBounties: 10g/Goblin, 20g/Orc, 30g/Abomination, 50g/Dread Warrior!\n\n\u2022 A. This is the armory. The first hero to search for treasure finds a shield exactly like the one described in the armory. All the other weapons here are unusable.\n\u2022 B. The gargoyle appears to be a stone statue that does not move. The treasure chest is a trap. If a hero searches for treasure before the trap is disarmed, the gargoyle springs to life and immediately attacks. The gargoyle cannot be harmed until it has either moved or attacked a hero.\n\u2022 C. This Dread warrior has a magic sword. Whoever kills the Dread warrior may take the sword as a prize. The sword is the artifact known as Orc's Bane.",
    "initialRevealed": [
      "R22"
    ],
    "startHero": {
      "x": 7,
      "y": 12
    },
    "stairs": {
      "x": 7,
      "y": 10,
      "w": 2,
      "h": 2,
      "corner": "NW"
    },
    "rockBlocks": [
      {
        "x": 0,
        "y": 3,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 5,
        "w": 1,
        "h": 2
      },
      {
        "x": 9,
        "y": 7,
        "w": 1,
        "h": 1
      },
      {
        "x": 16,
        "y": 8,
        "w": 1,
        "h": 1
      },
      {
        "x": 25,
        "y": 8,
        "w": 1,
        "h": 1
      },
      {
        "x": 1,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 16,
        "w": 2,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 0,
        "y": 5,
        "side": "E"
      },
      {
        "x": 4,
        "y": 7,
        "side": "E"
      },
      {
        "x": 8,
        "y": 4,
        "side": "E"
      },
      {
        "x": 9,
        "y": 5,
        "side": "S"
      },
      {
        "x": 11,
        "y": 6,
        "side": "S"
      },
      {
        "x": 9,
        "y": 8,
        "side": "E"
      },
      {
        "x": 13,
        "y": 11,
        "side": "S"
      },
      {
        "x": 18,
        "y": 9,
        "side": "S"
      },
      {
        "x": 2,
        "y": 9,
        "side": "S"
      },
      {
        "x": 7,
        "y": 12,
        "side": "S"
      },
      {
        "x": 4,
        "y": 16,
        "side": "E"
      },
      {
        "x": 2,
        "y": 17,
        "side": "S"
      },
      {
        "x": 8,
        "y": 16,
        "side": "E"
      },
      {
        "x": 19,
        "y": 17,
        "side": "S"
      },
      {
        "x": 22,
        "y": 17,
        "side": "S"
      },
      {
        "x": 24,
        "y": 15,
        "side": "E"
      },
      {
        "x": 5,
        "y": 11,
        "side": "W",
        "secret": true
      }
    ],
    "traps": [
      {
        "x": 9,
        "y": 12,
        "kind": "Pit Trap"
      },
      {
        "x": 12,
        "y": 13,
        "kind": "Pit Trap"
      },
      {
        "x": 13,
        "y": 13,
        "kind": "Pit Trap"
      },
      {
        "x": 25,
        "y": 18,
        "kind": "Pit Trap"
      }
    ],
    "props": [
      {
        "x": 9,
        "y": 1,
        "w": 3,
        "h": 2,
        "kind": "Rack",
        "note": "A brutal torture rack in the northern chamber."
      },
      {
        "x": 4,
        "y": 4,
        "w": 1,
        "h": 3,
        "kind": "Bookcase",
        "note": "A dusty bookcase dividing the western rooms."
      },
      {
        "x": 5,
        "y": 4,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "A sturdy war table."
      },
      {
        "x": 12,
        "y": 8,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "The central command table of the Bastion."
      },
      {
        "x": 15,
        "y": 9,
        "w": 1,
        "h": 1,
        "kind": "Throne",
        "note": "The commander's iron throne (Note C champion stands directly before it!)."
      },
      {
        "x": 1,
        "y": 12,
        "w": 3,
        "h": 2,
        "kind": "Alchemist",
        "note": "An alchemist's bench."
      },
      {
        "x": 5,
        "y": 10,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note B: Trapped chest! Searching before disarming awakens the Stone Gargoyle to attack immediately.",
        "noteLetter": "B",
        "empty": true,
        "trapped": true
      },
      {
        "x": 9,
        "y": 13,
        "w": 3,
        "h": 1,
        "kind": "Fireplace",
        "note": "A wide stone fireplace."
      },
      {
        "x": 20,
        "y": 10,
        "w": 1,
        "h": 3,
        "kind": "Cupboard",
        "note": "A tall cupboard along the eastern wall."
      },
      {
        "x": 18,
        "y": 14,
        "w": 1,
        "h": 3,
        "kind": "Weapons Rack",
        "note": "Note A: Bastion Armory \u2014 first hero to search finds a Shield. All other weapons are unusable.",
        "noteLetter": "A",
        "itemId": "shield"
      }
    ],
    "monsters": [
      {
        "id": "q11-m1",
        "type": "Orc",
        "x": 10,
        "y": 3
      },
      {
        "id": "q11-m2",
        "type": "Abomination",
        "x": 3,
        "y": 7
      },
      {
        "id": "q11-m3",
        "type": "Abomination",
        "x": 7,
        "y": 6
      },
      {
        "id": "q11-m4",
        "type": "Goblin",
        "x": 13,
        "y": 7
      },
      {
        "id": "q11-m5",
        "type": "Orc",
        "x": 14,
        "y": 8
      },
      {
        "id": "q11-m6",
        "type": "Dread Warrior",
        "x": 14,
        "y": 9,
        "label": "Champion (Orc's Bane)",
        "isBoss": true,
        "specialNote": "Note C: Wields the magic sword Orc's Bane! Whoever kills him claims the artifact."
      },
      {
        "id": "q11-m7",
        "type": "Orc",
        "x": 14,
        "y": 10
      },
      {
        "id": "q11-m8",
        "type": "Goblin",
        "x": 14,
        "y": 11
      },
      {
        "id": "q11-m9",
        "type": "Dread Warrior",
        "x": 2,
        "y": 11
      },
      {
        "id": "q11-m10",
        "type": "Gargoyle",
        "x": 5,
        "y": 12,
        "label": "Stone Gargoyle",
        "specialNote": "Note B: Appears to be a stone statue; springs to life if Chest B is searched without disarming!"
      },
      {
        "id": "q11-m11",
        "type": "Goblin",
        "x": 6,
        "y": 15
      },
      {
        "id": "q11-m12",
        "type": "Goblin",
        "x": 7,
        "y": 15
      },
      {
        "id": "q11-m13",
        "type": "Goblin",
        "x": 10,
        "y": 15
      },
      {
        "id": "q11-m14",
        "type": "Goblin",
        "x": 10,
        "y": 16
      },
      {
        "id": "q11-m15",
        "type": "Orc",
        "x": 11,
        "y": 16
      },
      {
        "id": "q11-m16",
        "type": "Goblin",
        "x": 10,
        "y": 17
      },
      {
        "id": "q11-m17",
        "type": "Dread Warrior",
        "x": 18,
        "y": 11
      },
      {
        "id": "q11-m18",
        "type": "Dread Warrior",
        "x": 19,
        "y": 15
      },
      {
        "id": "q11-m19",
        "type": "Orc",
        "x": 20,
        "y": 16
      },
      {
        "id": "q11-m20",
        "type": "Orc",
        "x": 22,
        "y": 15
      },
      {
        "id": "q11-m21",
        "type": "Orc",
        "x": 23,
        "y": 16
      },
      {
        "id": "q11-m22",
        "type": "Goblin",
        "x": 12,
        "y": 17
      },
      {
        "id": "q11-m23",
        "type": "Goblin",
        "x": 13,
        "y": 17
      }
    ],
    "roomDescriptions": {
      "R3": "Weathered verdigris-teal flagstones line this narrow northern chamber. A brutal wooden torture rack occupies the northern end, guarded by a single sneering orc.",
      "R4": "Cold slate-blue flagstones chill this wide western room. A tall dusty bookcase stands against the eastern wall, where a hulking scaled abomination prowls the cold blue-grey stone.",
      "R5": "Moss-green flagstones span this wide inner barracks. A sturdy wooden war table dominates the northern half of the chamber, defended by a snarling abomination.",
      "R11": "Monumental ash-grey flagstones open into the Bastion's grand command hall! A heavy timber table anchors the center before an iron-studded throne on the eastern side, where an elite Dread warrior champion grips a gleaming enchanted blade alongside two orcs and two goblins.",
      "R12": "Warm ochre sandstone tiles floor this square western room. A cluttered alchemist's bench rests along the southern wall while a black-armored Dread warrior stands watch across the golden stone.",
      "R13": "Deep emerald-teal flagstones darken this cramped two-by-three alcove. An iron-bound treasure chest sits against the northern wall beneath the motionless gaze of a carved stone gargoyle standing to the south.",
      "R22": "Pale sage-green stone welcomes you at the foot of the spiral stairway descending into the Bastion of Dread. This tight two-by-three entry cell is bare and quiet\u2014beyond the door await Zargon's raiders and the King's bounties.",
      "R14": "Cold slate-blue flagstones pave this bare, empty square southwestern chamber. Silence fills the weathered grey-blue blocks.",
      "R15": "Deep burgundy-and-wine checkered tiles span this bare, wide southern hall. Two sharp-eyed goblins dart across the dark crimson squares.",
      "R16": "Weathered mustard-ochre flagstones stretch through this narrow southern gallery. A wide stone fireplace occupies the northern wall while three goblins and a burly orc crowd the warm golden stone.",
      "R18": "Cobalt-blue and navy checkered tiles gleam across this L-shaped eastern chamber. A tall wooden cupboard stands flush against the eastern wall, guarded by a formidable black-armored Dread warrior.",
      "R20": "Earthy chestnut-brown flagstones floor the Bastion's narrow southeastern armory. A tall wooden weapons rack stands along the western wall\u2014most blades are battered, though one sturdy shield catches the torchlight\u2014defended by a Dread warrior and an orc.",
      "R21": "Moss-green flagstones cover this bare square southeastern chamber. Two armed orcs block the damp mossy stone."
    },
    "blockedRooms": [
      "R1",
      "R2",
      "R6",
      "R7",
      "R8",
      "R9",
      "R10",
      "R17",
      "R19"
    ],
    "blockedCorridors": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        11,
        0
      ],
      [
        12,
        0
      ],
      [
        13,
        0
      ],
      [
        14,
        0
      ],
      [
        15,
        0
      ],
      [
        16,
        0
      ],
      [
        17,
        0
      ],
      [
        18,
        0
      ],
      [
        19,
        0
      ],
      [
        20,
        0
      ],
      [
        21,
        0
      ],
      [
        22,
        0
      ],
      [
        23,
        0
      ],
      [
        24,
        0
      ],
      [
        25,
        0
      ],
      [
        0,
        1
      ],
      [
        12,
        1
      ],
      [
        13,
        1
      ],
      [
        25,
        1
      ],
      [
        0,
        2
      ],
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        25,
        2
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        25,
        3
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        25,
        4
      ],
      [
        13,
        5
      ],
      [
        25,
        5
      ],
      [
        13,
        6
      ],
      [
        14,
        6
      ],
      [
        15,
        6
      ],
      [
        16,
        6
      ],
      [
        25,
        6
      ],
      [
        16,
        7
      ],
      [
        25,
        7
      ]
    ],
    "alarms": [
      {
        "id": "q11_trapped_chest_gargoyle",
        "triggers": {
          "chests": [
            "5,10"
          ]
        },
        "triggerOnlyOnHazard": true,
        "revealAllAndOpenDoors": false,
        "theme": "amber",
        "kicker": "TRAP ALARM TRIGGERED!",
        "title": "GARGOYLE AMBUSH!",
        "message": "Searching the trapped chest springs an arcane ward \u2014 the Stone Gargoyle springs to life and immediately attacks!",
        "triggerLabel": "Trapped Chest B Sprung \u2022 Quest 11"
      }
    ]
  },
  {
    "id": "q12",
    "name": "Quest 12: Barak Tor\u2014Barrow of the Witch Lord",
    "intro": "\"War with the eastern orcs is brewing and the King needs to unite the lands for the conflict to come. To do this, you must find the ancient Star of the West as worn by the Rulers of Legend in ages past. A reward of 200 gold coins is offered (to be divided evenly among all heroes) when the Star of the West is returned to safety. The Star of the West lies in Barak Tor, the resting place of the evil Witch Lord. He was defeated by the magical Spirit Blade long ago. This blade is the only weapon that could harm him.\"",
    "notes": "Wandering Monster: Skeleton.\n\n\u2022 A. These are false doors and cannot be opened at all.\n\u2022 B. The Star of the West is in the zombie's hand.\n\u2022 C. This is a special falling-block trap that collapses automatically after the last hero passes by it. After it falls, it forever blocks that path back to the stairs.\n\u2022 D. Tomb of the Witch Lord! Entering releases him \u2014 read aloud: \"You have broken the magic seal that kept the Witch Lord imprisoned. Now he has awoken, and you must run. Only the Spirit Blade can harm him.\"\n\u2022 E. The first hero to search for treasure finds the magical artifact Wizard's Staff hidden behind the bookcase.\n\u2022 THE WITCH LORD: Not affected by ANY weapon or spell! Only the Spirit Blade (Quest 13) can harm him. Moves 1 space per turn, rolls 2 Attack dice. Spells: Summon Undead, Fear, Command, Ball of Flame.",
    "initialRevealed": [
      "R14"
    ],
    "startHero": {
      "x": 3,
      "y": 15
    },
    "stairs": {
      "x": 1,
      "y": 14,
      "w": 2,
      "h": 2,
      "corner": "NW"
    },
    "rockBlocks": [
      {
        "x": 9,
        "y": 0,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 3,
        "w": 2,
        "h": 1
      },
      {
        "x": 10,
        "y": 6,
        "w": 1,
        "h": 1
      },
      {
        "x": 14,
        "y": 6,
        "w": 1,
        "h": 1
      },
      {
        "x": 25,
        "y": 8,
        "w": 1,
        "h": 1
      },
      {
        "x": 1,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 16,
        "y": 10,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 13,
        "w": 2,
        "h": 1
      },
      {
        "x": 0,
        "y": 18,
        "w": 1,
        "h": 1
      },
      {
        "x": 9,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 3,
        "y": 0,
        "side": "S"
      },
      {
        "x": 7,
        "y": 0,
        "side": "S"
      },
      {
        "x": 8,
        "y": 3,
        "side": "E"
      },
      {
        "x": 11,
        "y": 2,
        "side": "E"
      },
      {
        "x": 12,
        "y": 6,
        "side": "S"
      },
      {
        "x": 9,
        "y": 9,
        "side": "E"
      },
      {
        "x": 6,
        "y": 9,
        "side": "S"
      },
      {
        "x": 4,
        "y": 11,
        "side": "E"
      },
      {
        "x": 6,
        "y": 12,
        "side": "E"
      },
      {
        "x": 4,
        "y": 13,
        "side": "E"
      },
      {
        "x": 0,
        "y": 17,
        "side": "E"
      },
      {
        "x": 10,
        "y": 17,
        "side": "S"
      },
      {
        "x": 18,
        "y": 0,
        "side": "S",
        "falseDoor": true
      },
      {
        "x": 22,
        "y": 0,
        "side": "S",
        "falseDoor": true
      },
      {
        "x": 24,
        "y": 7,
        "side": "E",
        "falseDoor": true
      },
      {
        "x": 12,
        "y": 4,
        "side": "W",
        "secret": true
      },
      {
        "x": 15,
        "y": 6,
        "side": "S",
        "secret": true
      },
      {
        "x": 5,
        "y": 16,
        "side": "W",
        "secret": true
      },
      {
        "x": 9,
        "y": 16,
        "side": "W",
        "secret": true
      }
    ],
    "traps": [
      {
        "x": 0,
        "y": 0,
        "kind": "Falling Block",
        "note": "Note C: Collapses automatically AFTER the last hero passes, sealing the path back to the stairs!"
      },
      {
        "x": 15,
        "y": 0,
        "kind": "Spear Trap"
      },
      {
        "x": 17,
        "y": 0,
        "kind": "Spear Trap"
      },
      {
        "x": 20,
        "y": 0,
        "kind": "Spear Trap"
      },
      {
        "x": 25,
        "y": 6,
        "kind": "Pit Trap"
      },
      {
        "x": 16,
        "y": 12,
        "kind": "Pit Trap"
      }
    ],
    "props": [
      {
        "x": 12,
        "y": 8,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "A weathered stone slab inside the central chamber."
      },
      {
        "x": 1,
        "y": 11,
        "w": 3,
        "h": 2,
        "kind": "Tomb",
        "note": "Note D: Tomb of the Witch Lord! Entering awakens him \u2014 ONLY the Spirit Blade can harm him!",
        "noteLetter": "D"
      },
      {
        "x": 6,
        "y": 13,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "A dusty crypt bookcase."
      },
      {
        "x": 6,
        "y": 17,
        "w": 3,
        "h": 1,
        "kind": "Bookcase",
        "note": "Note E: First hero to search for treasure finds the Wizard's Staff hidden behind the bookcase!",
        "noteLetter": "E",
        "itemId": "wizards_staff"
      }
    ],
    "monsters": [
      {
        "id": "q12-m1",
        "type": "Mummy",
        "x": 3,
        "y": 2
      },
      {
        "id": "q12-m2",
        "type": "Zombie",
        "x": 5,
        "y": 2
      },
      {
        "id": "q12-m3",
        "type": "Zombie",
        "x": 7,
        "y": 2
      },
      {
        "id": "q12-m4",
        "type": "Skeleton",
        "x": 8,
        "y": 2
      },
      {
        "id": "q12-m5",
        "type": "Skeleton",
        "x": 7,
        "y": 3
      },
      {
        "id": "q12-m6",
        "type": "Zombie",
        "x": 11,
        "y": 9,
        "label": "Star Bearer Zombie",
        "specialNote": "Note B: The ancient Star of the West is clutched in this zombie's hand!"
      },
      {
        "id": "q12-m7",
        "type": "Dread Boss",
        "x": 1,
        "y": 10,
        "label": "Witch Lord",
        "isBoss": true,
        "move": 1,
        "atk": 2,
        "def": 6,
        "bp": 4,
        "mp": 6,
        "spells": "Summon Undead, Fear, Command, Ball of Flame",
        "specialNote": "Note D: IMMUNE to all weapons & spells! Moves 1 sq/turn, rolls 2 Attack dice. Flee to the stairs!"
      },
      {
        "id": "q12-m8",
        "type": "Zombie",
        "x": 3,
        "y": 10
      },
      {
        "id": "q12-m9",
        "type": "Zombie",
        "x": 3,
        "y": 13
      },
      {
        "id": "q12-m10",
        "type": "Skeleton",
        "x": 5,
        "y": 12
      },
      {
        "id": "q12-m11",
        "type": "Skeleton",
        "x": 8,
        "y": 10
      },
      {
        "id": "q12-m12",
        "type": "Skeleton",
        "x": 8,
        "y": 11
      },
      {
        "id": "q12-m13",
        "type": "Mummy",
        "x": 7,
        "y": 15
      },
      {
        "id": "q12-m14",
        "type": "Gargoyle",
        "x": 12,
        "y": 15
      }
    ],
    "roomDescriptions": {
      "R1": "Dark walnut parquet timbers groan softly in this compact, bare northwestern crypt of Barak Tor. An ancient bandage-wrapped mummy turns slowly across the dark wooden floor.",
      "R2": "Crimson-and-charcoal checkered marble paves this compact northern burial guardroom. Two rotting zombies and two rattling skeletons crowd the dark red-and-black tiles.",
      "R3": "Weathered verdigris-teal flagstones stretch through this bare, narrow northern gallery. Heavy dust and tomb-chill fill the empty sea-green stone.",
      "R11": "Monumental ash-grey flagstones open into the hushed Central Sanctum of Barak Tor. A weathered stone table rests at the center of the hall, and clutching a glittering star-shaped jewel in its dead hand stands a lone zombie.",
      "R12": "Warm ochre sandstone flagstones surround a massive, rune-carved stone tomb at the center of this square western burial vault! Cold dread surges from the cracking seal as the Witch Lord rises in dark sorcerous robes, flanked by two shambling zombies.",
      "R13": "Deep emerald-teal flagstones darken this cramped two-by-three antechamber. A lone skeleton stands rigid guard in the shadowed green alcove.",
      "R22": "Pale sage-green stone lines this narrow two-by-three cell. Two bleached skeletons block the tight pale-green passage.",
      "R14": "Cold slate-blue flagstones lie beneath the spiral stairway descending into Barak Tor, Barrow of the Witch Lord. The square chamber is bare and freezing\u2014ancient evil slumbers deeper in these halls.",
      "R15": "Deep burgundy-and-wine checkered tiles span this wide southern crypt library. Two tall wooden bookcases stand along the northern and southern walls, watched silently by a slow-moving mummy.",
      "R16": "Weathered mustard-ochre flagstones pave this bare, empty narrow southern shrine. The stale air smells of centuries-old dust."
    },
    "blockedRooms": [
      "R4",
      "R5",
      "R6",
      "R7",
      "R8",
      "R9",
      "R10",
      "R17",
      "R18",
      "R19",
      "R20",
      "R21"
    ],
    "blockedCorridors": [
      [
        1,
        18
      ],
      [
        2,
        18
      ],
      [
        3,
        18
      ],
      [
        4,
        18
      ],
      [
        5,
        18
      ],
      [
        6,
        18
      ],
      [
        7,
        18
      ],
      [
        8,
        18
      ]
    ],
    "alarms": [
      {
        "id": "q12_witch_lord_seal_broken",
        "triggers": {
          "doors": [
            {
              "x": 4,
              "y": 11,
              "side": "E"
            },
            {
              "x": 4,
              "y": 13,
              "side": "E"
            }
          ],
          "rooms": [
            "R12"
          ]
        },
        "revealAllAndOpenDoors": false,
        "theme": "violet",
        "kicker": "MAGIC SEAL BROKEN!",
        "title": "THE WITCH LORD AWAKENS!",
        "message": "\"You have broken the magic seal that kept the Witch Lord imprisoned. Now he has awoken, and you must run. Only the Spirit Blade can harm him!\"",
        "triggerLabel": "Tomb of the Witch Lord Entered \u2022 Quest 12"
      }
    ]
  },
  {
    "id": "q13",
    "name": "Quest 13: Quest for the Spirit Blade",
    "intro": "\"You have awoken the Witch Lord! He poses a most serious threat to the King in the coming war. The Witch Lord must be destroyed before he can bring his army of undead to attack His Majesty's forces. Your goal in this quest is to find the Spirit Blade and return it to safety. Only this ancient weapon can harm the Witch Lord. The Spirit Blade was forged by the dwarves of the World End Mountain and cooled in the elven Fountain of Leben. The sword now lies somewhere in an ancient ruined temple.\"",
    "notes": "Wandering Monster: Dread Warrior.\nSPECIAL FALLING-BLOCK RULE: In this quest, any hero stepping on a falling-block square rolls 1 red die (4, 5, or 6 = lose 1 BP; with a Helmet, only on a 6). Monsters are unaffected. Do NOT block these squares with rubble tiles \u2014 heroes are not blocked by them in this quest!\n\n\u2022 A. The first hero who searches for treasure finds the Spirit Blade. It is a magical artifact. Its use is explained on the matching artifact card.\n\u2022 B. The treasure chest contains 200 gold coins.",
    "initialRevealed": [
      "R11"
    ],
    "startHero": {
      "x": 12,
      "y": 9
    },
    "stairs": {
      "x": 14,
      "y": 7,
      "w": 2,
      "h": 2,
      "corner": "NE"
    },
    "fallingBlocksNonBlocking": true,
    "rockBlocks": [
      {
        "x": 12,
        "y": 5,
        "w": 2,
        "h": 1
      },
      {
        "x": 0,
        "y": 7,
        "w": 1,
        "h": 1
      },
      {
        "x": 6,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 20,
        "y": 9,
        "w": 1,
        "h": 1
      },
      {
        "x": 0,
        "y": 11,
        "w": 1,
        "h": 1
      },
      {
        "x": 1,
        "y": 18,
        "w": 1,
        "h": 1
      },
      {
        "x": 24,
        "y": 18,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 12,
        "y": 6,
        "side": "S"
      },
      {
        "x": 9,
        "y": 9,
        "side": "E"
      },
      {
        "x": 15,
        "y": 9,
        "side": "E"
      },
      {
        "x": 12,
        "y": 11,
        "side": "S"
      },
      {
        "x": 19,
        "y": 8,
        "side": "S"
      },
      {
        "x": 2,
        "y": 9,
        "side": "S"
      },
      {
        "x": 7,
        "y": 9,
        "side": "S"
      },
      {
        "x": 4,
        "y": 11,
        "side": "E"
      },
      {
        "x": 2,
        "y": 13,
        "side": "S"
      },
      {
        "x": 4,
        "y": 17,
        "side": "E"
      },
      {
        "x": 3,
        "y": 17,
        "side": "S"
      },
      {
        "x": 19,
        "y": 17,
        "side": "S"
      },
      {
        "x": 22,
        "y": 17,
        "side": "S"
      }
    ],
    "traps": [
      {
        "x": 11,
        "y": 6,
        "kind": "Spear Trap"
      },
      {
        "x": 14,
        "y": 6,
        "kind": "Spear Trap"
      },
      {
        "x": 0,
        "y": 9,
        "kind": "Falling Block",
        "note": "Crumbling Temple Ceiling: Roll 1 red die (4-6 = -1 BP, or 6 only with Helmet). Does NOT block path!"
      },
      {
        "x": 19,
        "y": 9,
        "kind": "Falling Block",
        "note": "Crumbling Temple Ceiling: Roll 1 red die (4-6 = -1 BP, or 6 only with Helmet). Does NOT block path!"
      },
      {
        "x": 9,
        "y": 11,
        "kind": "Falling Block",
        "note": "Crumbling Temple Ceiling: Roll 1 red die (4-6 = -1 BP, or 6 only with Helmet). Does NOT block path!"
      },
      {
        "x": 12,
        "y": 14,
        "kind": "Falling Block",
        "note": "Crumbling Temple Ceiling: Roll 1 red die (4-6 = -1 BP, or 6 only with Helmet). Does NOT block path!"
      },
      {
        "x": 13,
        "y": 16,
        "kind": "Falling Block",
        "note": "Crumbling Temple Ceiling: Roll 1 red die (4-6 = -1 BP, or 6 only with Helmet). Does NOT block path!"
      },
      {
        "x": 19,
        "y": 17,
        "kind": "Falling Block",
        "note": "Crumbling Temple Ceiling: Roll 1 red die (4-6 = -1 BP, or 6 only with Helmet). Does NOT block path!"
      }
    ],
    "props": [
      {
        "x": 6,
        "y": 11,
        "w": 1,
        "h": 1,
        "kind": "Chest",
        "note": "Note B: The treasure chest contains 200 gold coins.",
        "noteLetter": "B",
        "gold": 200
      },
      {
        "x": 3,
        "y": 14,
        "w": 2,
        "h": 3,
        "kind": "Table",
        "note": "A cracked temple table."
      },
      {
        "x": 6,
        "y": 13,
        "w": 3,
        "h": 2,
        "kind": "Table",
        "note": "A dusty stone table."
      },
      {
        "x": 23,
        "y": 15,
        "w": 1,
        "h": 1,
        "kind": "Marker",
        "note": "Note A: First hero who searches for treasure here finds the legendary Spirit Blade artifact!",
        "markerText": "A",
        "itemId": "spirit_blade"
      }
    ],
    "monsters": [
      {
        "id": "q13-m1",
        "type": "Orc",
        "x": 2,
        "y": 11
      },
      {
        "id": "q13-m2",
        "type": "Dread Warrior",
        "x": 3,
        "y": 11
      },
      {
        "id": "q13-m3",
        "type": "Abomination",
        "x": 3,
        "y": 12
      },
      {
        "id": "q13-m4",
        "type": "Orc",
        "x": 1,
        "y": 15
      },
      {
        "id": "q13-m5",
        "type": "Orc",
        "x": 2,
        "y": 15
      },
      {
        "id": "q13-m6",
        "type": "Abomination",
        "x": 2,
        "y": 17
      },
      {
        "id": "q13-m7",
        "type": "Goblin",
        "x": 6,
        "y": 15
      },
      {
        "id": "q13-m8",
        "type": "Goblin",
        "x": 6,
        "y": 16
      },
      {
        "id": "q13-m9",
        "type": "Orc",
        "x": 7,
        "y": 16
      },
      {
        "id": "q13-m10",
        "type": "Goblin",
        "x": 7,
        "y": 17
      },
      {
        "id": "q13-m11",
        "type": "Mummy",
        "x": 20,
        "y": 17
      },
      {
        "id": "q13-m12",
        "type": "Skeleton",
        "x": 21,
        "y": 15
      },
      {
        "id": "q13-m13",
        "type": "Dread Warrior",
        "x": 22,
        "y": 15
      },
      {
        "id": "q13-m14",
        "type": "Skeleton",
        "x": 24,
        "y": 15
      },
      {
        "id": "q13-m15",
        "type": "Skeleton",
        "x": 22,
        "y": 16
      },
      {
        "id": "q13-m16",
        "type": "Skeleton",
        "x": 23,
        "y": 16
      },
      {
        "id": "q13-m17",
        "type": "Orc",
        "x": 16,
        "y": 12
      },
      {
        "id": "q13-m18",
        "type": "Orc",
        "x": 12,
        "y": 13
      },
      {
        "id": "q13-m19",
        "type": "Orc",
        "x": 13,
        "y": 13
      },
      {
        "id": "q13-m20",
        "type": "Abomination",
        "x": 12,
        "y": 18
      }
    ],
    "roomDescriptions": {
      "R9": "Honey-amber cobblestones pave this quiet, bare square chamber. Dust coats the warm yellow bricks in unbroken stillness.",
      "R11": "Monumental ash-grey flagstones welcome you at the foot of the spiral stairway inside the ruined dwarven halls. The grand Central Sanctum stands bare and silent\u2014somewhere in these crumbling caverns lies the legendary Spirit Blade.",
      "R12": "Warm ochre sandstone tiles floor this bare square western chamber. A brutal ambush waits across the golden stone: an orc, a hulking abomination, and a black-armored Dread warrior.",
      "R13": "Deep emerald-teal flagstones darken this cramped two-by-three vault. No monsters lurk here\u2014only a stout iron-bound treasure chest resting against the western wall.",
      "R22": "Pale sage-green stone lines this cramped, completely empty two-by-three cell.",
      "R14": "Cold slate-blue flagstones chill this square southwestern guardroom. A heavy wooden table sits against the eastern wall while two snarling orcs and a scaled abomination block the blue-grey floor.",
      "R15": "Deep burgundy-and-wine checkered tiles span this wide southern hall. A sturdy timber table occupies the eastern side, guarded by three goblins and an armed orc.",
      "R20": "Earthy chestnut-brown stone paves this bare, narrow southeastern passage-room. A lone bandage-wrapped mummy stalks across the dark umber flagstones.",
      "R21": "Moss-green flagstones cover this square southeastern vault\u2014the ancient dwarven resting place of the Spirit Blade! Four rattling skeletons and a black-armored Dread warrior guard the damp green stone where the fabled weapon lies waiting."
    },
    "blockedRooms": [
      "R1",
      "R2",
      "R3",
      "R4",
      "R5",
      "R6",
      "R7",
      "R8",
      "R10",
      "R16",
      "R17",
      "R18",
      "R19"
    ],
    "blockedCorridors": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        9,
        0
      ],
      [
        10,
        0
      ],
      [
        11,
        0
      ],
      [
        12,
        0
      ],
      [
        13,
        0
      ],
      [
        14,
        0
      ],
      [
        15,
        0
      ],
      [
        16,
        0
      ],
      [
        17,
        0
      ],
      [
        18,
        0
      ],
      [
        19,
        0
      ],
      [
        20,
        0
      ],
      [
        21,
        0
      ],
      [
        22,
        0
      ],
      [
        23,
        0
      ],
      [
        24,
        0
      ],
      [
        25,
        0
      ],
      [
        0,
        1
      ],
      [
        12,
        1
      ],
      [
        13,
        1
      ],
      [
        25,
        1
      ],
      [
        0,
        2
      ],
      [
        12,
        2
      ],
      [
        13,
        2
      ],
      [
        25,
        2
      ],
      [
        0,
        3
      ],
      [
        12,
        3
      ],
      [
        13,
        3
      ],
      [
        25,
        3
      ],
      [
        0,
        4
      ],
      [
        12,
        4
      ],
      [
        13,
        4
      ],
      [
        25,
        4
      ],
      [
        0,
        5
      ],
      [
        25,
        5
      ],
      [
        0,
        6
      ],
      [
        25,
        6
      ],
      [
        25,
        7
      ],
      [
        25,
        8
      ],
      [
        21,
        9
      ],
      [
        22,
        9
      ],
      [
        23,
        9
      ],
      [
        24,
        9
      ],
      [
        25,
        9
      ],
      [
        25,
        10
      ],
      [
        25,
        11
      ],
      [
        0,
        12
      ],
      [
        25,
        12
      ],
      [
        0,
        13
      ],
      [
        25,
        13
      ],
      [
        0,
        14
      ],
      [
        25,
        14
      ],
      [
        0,
        15
      ],
      [
        25,
        15
      ],
      [
        0,
        16
      ],
      [
        25,
        16
      ],
      [
        0,
        17
      ],
      [
        25,
        17
      ],
      [
        0,
        18
      ],
      [
        25,
        18
      ]
    ]
  },
  {
    "id": "q14",
    "name": "Quest 14: Return to Barak Tor",
    "intro": "\"Now that you have found the Spirit Blade, you must return to Barak Tor and defeat the Witch Lord. The King has ridden forth to meet the eastern orcs at Darkfire Pass. If you fail, the Witch Lord will lead his army of undead and attack His Majesty's forces from the rear. Then nothing remains to prevent the forces of Dread from overrunning the land!\"",
    "notes": "Wandering Monster: Mummy.\n\n\u2022 A. The Witch Lord's tomb is now empty.\n\u2022 THE WITCH LORD: Use the Dread sorcerer figure. NOT affected by any weapon or spell other than the Spirit Blade! Stats \u2014 Movement: 10, Attack: 5, Defend: 6, Body: 4, Mind: 6. Spells: Summon Undead, Fear (can cast TWICE!), Ball of Flame, Command, Tempest.\n\u2022 Victory: When defeated, the Witch Lord vanishes in foul black smoke and drops the Spell Ring artifact. Surviving heroes are awarded the title of 'Champion' by the King!",
    "initialRevealed": [
      "R14"
    ],
    "startHero": {
      "x": 3,
      "y": 15
    },
    "stairs": {
      "x": 1,
      "y": 14,
      "w": 2,
      "h": 2,
      "corner": "NW"
    },
    "rockBlocks": [
      {
        "x": 0,
        "y": 0,
        "w": 1,
        "h": 1
      },
      {
        "x": 7,
        "y": 0,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 3,
        "w": 2,
        "h": 1
      },
      {
        "x": 11,
        "y": 6,
        "w": 1,
        "h": 1
      },
      {
        "x": 14,
        "y": 6,
        "w": 1,
        "h": 1
      },
      {
        "x": 25,
        "y": 10,
        "w": 1,
        "h": 1
      },
      {
        "x": 12,
        "y": 13,
        "w": 2,
        "h": 1
      },
      {
        "x": 0,
        "y": 17,
        "w": 1,
        "h": 1
      }
    ],
    "doors": [
      {
        "x": 3,
        "y": 0,
        "side": "S"
      },
      {
        "x": 6,
        "y": 0,
        "side": "S"
      },
      {
        "x": 18,
        "y": 0,
        "side": "S"
      },
      {
        "x": 22,
        "y": 0,
        "side": "S"
      },
      {
        "x": 8,
        "y": 3,
        "side": "E"
      },
      {
        "x": 11,
        "y": 2,
        "side": "E"
      },
      {
        "x": 12,
        "y": 6,
        "side": "S"
      },
      {
        "x": 9,
        "y": 9,
        "side": "E"
      },
      {
        "x": 20,
        "y": 3,
        "side": "E"
      },
      {
        "x": 7,
        "y": 9,
        "side": "S"
      },
      {
        "x": 4,
        "y": 11,
        "side": "E"
      },
      {
        "x": 6,
        "y": 11,
        "side": "E"
      },
      {
        "x": 0,
        "y": 16,
        "side": "E"
      },
      {
        "x": 12,
        "y": 4,
        "side": "W",
        "secret": true
      },
      {
        "x": 0,
        "y": 2,
        "side": "E"
      }
    ],
    "traps": [
      {
        "x": 19,
        "y": 1,
        "kind": "Pit Trap"
      },
      {
        "x": 22,
        "y": 1,
        "kind": "Pit Trap"
      }
    ],
    "props": [
      {
        "x": 1,
        "y": 11,
        "w": 3,
        "h": 2,
        "kind": "Tomb",
        "note": "Note A: The Witch Lord's tomb is now empty.",
        "noteLetter": "A"
      },
      {
        "x": 24,
        "y": 3,
        "w": 1,
        "h": 1,
        "kind": "Throne",
        "note": "The Witch Lord's throne of bones in the northeastern vault."
      }
    ],
    "monsters": [
      {
        "id": "q14-m1",
        "type": "Skeleton",
        "x": 1,
        "y": 2
      },
      {
        "id": "q14-m2",
        "type": "Mummy",
        "x": 3,
        "y": 2
      },
      {
        "id": "q14-m3",
        "type": "Zombie",
        "x": 10,
        "y": 2
      },
      {
        "id": "q14-m4",
        "type": "Skeleton",
        "x": 10,
        "y": 3
      },
      {
        "id": "q14-m5",
        "type": "Zombie",
        "x": 10,
        "y": 4
      },
      {
        "id": "q14-m6",
        "type": "Skeleton",
        "x": 18,
        "y": 2
      },
      {
        "id": "q14-m7",
        "type": "Skeleton",
        "x": 19,
        "y": 2
      },
      {
        "id": "q14-m8",
        "type": "Zombie",
        "x": 19,
        "y": 3
      },
      {
        "id": "q14-m9",
        "type": "Mummy",
        "x": 23,
        "y": 2
      },
      {
        "id": "q14-m10",
        "type": "Skeleton",
        "x": 22,
        "y": 3
      },
      {
        "id": "q14-m11",
        "type": "Dread Boss",
        "x": 23,
        "y": 3,
        "label": "The Witch Lord",
        "isBoss": true,
        "move": 10,
        "atk": 5,
        "def": 6,
        "bp": 4,
        "mp": 6,
        "spells": "Summon Undead, Fear (\u00d72), Ball of Flame, Command, Tempest",
        "specialNote": "Final Boss! Immune to all weapons & spells EXCEPT the Spirit Blade! Drops the Spell Ring artifact on defeat."
      },
      {
        "id": "q14-m12",
        "type": "Mummy",
        "x": 21,
        "y": 4
      },
      {
        "id": "q14-m13",
        "type": "Mummy",
        "x": 11,
        "y": 8
      },
      {
        "id": "q14-m14",
        "type": "Zombie",
        "x": 12,
        "y": 9
      },
      {
        "id": "q14-m15",
        "type": "Skeleton",
        "x": 5,
        "y": 11
      },
      {
        "id": "q14-m16",
        "type": "Skeleton",
        "x": 7,
        "y": 11
      },
      {
        "id": "q14-m17",
        "type": "Skeleton",
        "x": 8,
        "y": 11
      },
      {
        "id": "q14-m18",
        "type": "Skeleton",
        "x": 0,
        "y": 3
      },
      {
        "id": "q14-m19",
        "type": "Skeleton",
        "x": 12,
        "y": 1
      },
      {
        "id": "q14-m20",
        "type": "Skeleton",
        "x": 13,
        "y": 1
      },
      {
        "id": "q14-m21",
        "type": "Skeleton",
        "x": 25,
        "y": 7
      },
      {
        "id": "q14-m22",
        "type": "Skeleton",
        "x": 1,
        "y": 9
      },
      {
        "id": "q14-m23",
        "type": "Skeleton",
        "x": 0,
        "y": 15
      }
    ],
    "roomDescriptions": {
      "R1": "Dark walnut parquet flooring creaks in this bare, compact northwestern crypt. A skeleton and an ancient mummy lurch forward across the scarred dark timber.",
      "R2": "Crimson-and-charcoal checkered marble paves this compact, empty northern room. Dust settles quietly across the red-and-black tiles.",
      "R3": "Weathered verdigris-teal flagstones stretch through this bare, narrow northern gallery. Two rotting zombies and a skeleton block the damp sea-green stone.",
      "R7": "Pale ice-blue flagstones chill this bare square chamber. Two rattling skeletons and a shambling zombie guard the cold silver-blue stone.",
      "R8": "Warm golden cobblestones blaze under eerie dark fire in this square northeastern throne vault! Before a high throne against the eastern wall stands the Witch Lord himself\u2014surrounded by two mummies and a skeleton\u2014ready for the final battle of Barak Tor!",
      "R11": "Monumental ash-grey flagstones span the bare, cavernous Central Sanctum. A bandage-wrapped mummy and a rotting zombie patrol the vast shadowed floor.",
      "R12": "Warm ochre sandstone flagstones surround the massive stone tomb at the heart of this square western chamber. Its heavy lid lies pushed aside\u2014the Witch Lord's tomb stands empty!",
      "R13": "Deep emerald-teal flagstones darken this cramped two-by-three alcove. A solitary skeleton raises a rusted sword in the narrow green shadows.",
      "R22": "Pale sage-green stone lines this tight two-by-three inner cell. Two rattling skeletons crowd the narrow pale-green room.",
      "R14": "Cold slate-blue flagstones welcome you back to the spiral stairway of Barak Tor. The bare southwestern chamber chills your bones\u2014with the Spirit Blade in hand, only the Witch Lord's destruction remains."
    },
    "blockedRooms": [
      "R4",
      "R5",
      "R6",
      "R9",
      "R10",
      "R15",
      "R16",
      "R17",
      "R18",
      "R19",
      "R20",
      "R21"
    ],
    "blockedCorridors": [
      [
        25,
        11
      ],
      [
        25,
        12
      ],
      [
        25,
        13
      ],
      [
        12,
        14
      ],
      [
        13,
        14
      ],
      [
        25,
        14
      ],
      [
        12,
        15
      ],
      [
        13,
        15
      ],
      [
        25,
        15
      ],
      [
        12,
        16
      ],
      [
        13,
        16
      ],
      [
        25,
        16
      ],
      [
        12,
        17
      ],
      [
        13,
        17
      ],
      [
        25,
        17
      ],
      [
        0,
        18
      ],
      [
        1,
        18
      ],
      [
        2,
        18
      ],
      [
        3,
        18
      ],
      [
        4,
        18
      ],
      [
        5,
        18
      ],
      [
        6,
        18
      ],
      [
        7,
        18
      ],
      [
        8,
        18
      ],
      [
        9,
        18
      ],
      [
        10,
        18
      ],
      [
        11,
        18
      ],
      [
        12,
        18
      ],
      [
        13,
        18
      ],
      [
        14,
        18
      ],
      [
        15,
        18
      ],
      [
        16,
        18
      ],
      [
        17,
        18
      ],
      [
        18,
        18
      ],
      [
        19,
        18
      ],
      [
        20,
        18
      ],
      [
        21,
        18
      ],
      [
        22,
        18
      ],
      [
        23,
        18
      ],
      [
        24,
        18
      ],
      [
        25,
        18
      ]
    ]
  }
];

  global.HQ_BASE_QUESTS = BASE_QUESTS;
})(window);
