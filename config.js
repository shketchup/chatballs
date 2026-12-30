const FLOOR_THICKNESS = 90; // How thick the floor is
const SHOW_FLOOR = false; // Whether or not the floor is moved below the window
const WALL_THICKNESS = 300; // How thick the walls are
const SHOW_WALLS = false; // Whether or not the walls are moved outside the window
const WALL_BOUNCINESS = 0.85; // How bouncy the balls are from 0 (not bouncy) to 1 (completely bouncy)
const WALL_BONUS_HEIGHT = 2000; // Extra height given to the walls to prevent balls from going over the top of them offscreen
const SPAWN_BUFFER = 200; // The distance from either edge of the screen that balls cannot spawn in
const SPAWN_HEIGHT = 0; // The top of the screen is 0, probably leave this one alone
const CIRCLE_MAX = 30; // The maximum radius that the ball can be
const CIRCLE_MIN = 15; // The minimum radius that the ball can be

const STATIC_DELAY = 3; // The minimum length of time that a message stays on screen before being deleted in seconds
const VARIABLE_DELAY = 0.4; // The amount of time that is added per word in seconds
const MAX_X_SPEED = 20; // The maximum horizontal speed that a ball will gain when a chat message is sent
const MAX_Y_SPEED = 30; // The maximum vertical speed that a ball will gain when a chat message is sent
const MIN_Y_SPEED = 10; // The minimum vertical speed that a ball will gain when a chat message is sent