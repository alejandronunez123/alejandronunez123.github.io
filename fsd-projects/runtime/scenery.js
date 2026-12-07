// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 100, width: 120, height: 240, speedX: -1.2 },
      { x: 400, width: 100, height: 300, speedX: -2 },
      { x: 720, width: 150, height: 360, speedX: -2.4 },
      { x: 1080, width: 110, height: 210, speedX: -1.5 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 250, width: 50, height: 150, speedX: -3 },
      { x: 700, width: 50, height: 150, speedX: -3.2 },
      { x: 1150, width: 50, height: 150, speedX: -3.5 },
    ],
  },
};