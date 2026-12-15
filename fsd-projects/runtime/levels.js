// === LEVELS DEFINITIONS ===
// TODOs 7, 11, and 12 will require changes to this section
let currentLevelIndex = 0;
let currentLevel;

const LEVELS = [
  {
    name: "Level 1",
    speed: 2,
    gameObjects: [
      { type: "platform", kind: "basicPlatform", x: 500, y: groundY - 60 },
      { type: "platform", kind: "basicPlatform", x: 750, y: groundY - 100 },
      { type: "platform", kind: "basicPlatform", x: 1050, y: groundY - 70 },

      { type: "obstacle", kind: "spikes", x: 650, y: groundY },
      { type: "obstacle", kind: "spikes", x: 980, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1450, y: groundY },

      { type: "enemy", kind: "bug", x: 820, y: groundY - 75, speedX: -1 },
      { type: "enemy", kind: "bug", x: 1220, y: groundY - 75, speedX: -1.5 },
      { type: "enemy", kind: "bug", x: 1650, y: groundY - 75, speedX: -1.5 },

      { type: "powerup", kind: "healthUp", x: 780, y: groundY - 140 },
      { type: "powerup", kind: "healthUp", x: 1350, y: groundY - 60 },

      { type: "goal", kind: "flag", x: 2000, y: groundY },
    ],
  },
  {
    name: "Level 2",
    speed: 3,
    gameObjects: [
      { type: "platform", kind: "basicPlatform", x: 500, y: groundY - 60 },
      { type: "platform", kind: "basicPlatform", x: 800, y: groundY - 110 },
      { type: "platform", kind: "basicPlatform", x: 1150, y: groundY - 75 },
      { type: "platform", kind: "basicPlatform", x: 1500, y: groundY - 120 },

      { type: "obstacle", kind: "spikes", x: 650, y: groundY },
      { type: "obstacle", kind: "spikes", x: 980, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1320, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1680, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1980, y: groundY },

      { type: "enemy", kind: "bug", x: 830, y: groundY - 75, speedX: -1.5 },
      { type: "enemy", kind: "bug", x: 1180, y: groundY - 75, speedX: -2 },
      { type: "enemy", kind: "bug", x: 1530, y: groundY - 75, speedX: -2 },
      { type: "enemy", kind: "bug", x: 1850, y: groundY - 75, speedX: -2.2 },
      { type: "enemy", kind: "bug", x: 2120, y: groundY - 75, speedX: -2 },

      { type: "powerup", kind: "healthUp", x: 830, y: groundY - 150 },
      { type: "powerup", kind: "healthUp", x: 1530, y: groundY - 160 },
      { type: "powerup", kind: "healthUp", x: 2050, y: groundY - 60 },

      { type: "goal", kind: "flag", x: 2450, y: groundY },
    ],
  },
  {
    name: "Level 3: The Final Challenge",
    speed: 4,
    gameObjects: [
      { type: "platform", kind: "basicPlatform", x: 500, y: groundY - 65 },
      { type: "platform", kind: "basicPlatform", x: 850, y: groundY - 115 },
      { type: "platform", kind: "basicPlatform", x: 1220, y: groundY - 80 },
      { type: "platform", kind: "basicPlatform", x: 1600, y: groundY - 130 },
      { type: "platform", kind: "basicPlatform", x: 1980, y: groundY - 90 },

      { type: "obstacle", kind: "spikes", x: 680, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1020, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1380, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1750, y: groundY },
      { type: "obstacle", kind: "spikes", x: 2150, y: groundY },
      { type: "obstacle", kind: "spikes", x: 2450, y: groundY },
      { type: "obstacle", kind: "spikes", x: 2700, y: groundY },

      { type: "enemy", kind: "bug", x: 880, y: groundY - 75, speedX: -2 },
      { type: "enemy", kind: "bug", x: 1250, y: groundY - 75, speedX: -2.2 },
      { type: "enemy", kind: "bug", x: 1630, y: groundY - 75, speedX: -2.5 },
      { type: "enemy", kind: "bug", x: 2010, y: groundY - 75, speedX: -2.5 },
      { type: "enemy", kind: "bug", x: 2320, y: groundY - 75, speedX: -2.8 },
      { type: "enemy", kind: "bug", x: 2600, y: groundY - 75, speedX: -2.5 },

      { type: "powerup", kind: "healthUp", x: 890, y: groundY - 155 },
      { type: "powerup", kind: "healthUp", x: 1640, y: groundY - 170 },
      { type: "powerup", kind: "healthUp", x: 2020, y: groundY - 130 },
      { type: "powerup", kind: "healthUp", x: 2540, y: groundY - 60 },

      { type: "goal", kind: "flag", x: 2950, y: groundY },
    ],
  },
];

currentLevel = LEVELS[currentLevelIndex];