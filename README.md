# OCEAN RUSH

A pixel art underwater arcade game built with HTML, CSS and vanilla JavaScript. Tap the sea creatures before the time runs out and score as many points as you can.

I built this project to strengthen my front end fundamentals: structuring a page with HTML, styling and making it responsive with CSS, and handling game logic, timers and events with JavaScript.

**Play it here:** https://ocean-rush.vercel.app/

![Ocean Rush screenshot](images/screenshot.png)

## How to play

1. Enter your name.
2. Choose a level: easy, medium or hard.
3. Press START THE GAME.
4. Tap the sea creatures as they pop up. Each one gives different points, and the bigger ones give more.
5. When the time ends, you see your scorecard. Press PLAY AGAIN to try again.

You can pause or reset the game any time with the buttons below the game box.

## Levels

| Level | Time | New creature every | Creature stays for |
|-------|------|--------------------|--------------------|
| Easy | 30 seconds | 1.2 seconds | 3 seconds |
| Medium | 25 seconds | 0.9 seconds | 2.5 seconds |
| Hard | 20 seconds | 0.6 seconds | 2 seconds |

## Features

- 4 screens: name, level select, game and scorecard
- 12 different creatures worth 1 to 5 points
- Countdown timer, live score, pause, resume and reset
- Background music, button click sound, a sound when you tap a creature, and a game over sound
- Responsive layout for phone and desktop screens

## Tech used

- HTML5
- CSS3 (flexbox, `clamp()` for responsive sizes, media queries)
- JavaScript (no libraries or frameworks)
- Font: Press Start 2P (Google Fonts)

## Concepts used

- **Arrays and objects:** the creature list and the settings for each level
- **DOM manipulation:** creating creature images in JavaScript and placing them at random positions
- **Event handling:** clicks on buttons and taps on creatures
- **Timers:** `setInterval` for the countdown and spawning, `setTimeout` for making creatures disappear
- **Functions and state:** separate functions for start, pause, reset and game over, with flags to track the game state

## Problems I faced and how I solved them

- **Creatures were cut off at the edge of the game box.** I was measuring the image size right after adding it to the page, before the image had loaded, so its height was still 0. I fixed it by calculating the position inside the image's `load` event.
- **Creatures flashed in the top-left corner before jumping to their place.** I set them to `visibility: hidden` in CSS and made them visible only after they were positioned. I used `visibility` and not `display: none`, because a `display: none` element has no size to measure.
- **The game crashed when the page loaded.** I was reading the level settings before the player had chosen a level, so I moved that step into the level button's click handler.
- **Pause needed to stop two timers at once.** The countdown and the creature spawner each run on their own timer. I stored both timer ids and put start and stop into separate functions, so pause, resume, reset and game over can all reuse them.
- **Creatures appeared late on mobile.** My background GIF was 13.5 MB, and on mobile data it delayed the small creature images, which were only downloaded the first time each one appeared. I replaced the GIF with a 1.6 MB animated WebP with the same look and loop, shrank the favicon and logo, and added a small preload loop in JavaScript so all the creature images download as soon as the page opens. I also cut the two long music files down to the part the game actually plays, so they load much faster on mobile data.
- **Some taps on creatures did not count on mobile.** The `click` event can get cancelled if the finger moves a little, so I changed it to `pointerdown`, which fires the moment the finger touches the screen. I also made the smallest creature size a bit bigger.
- **Creatures jumped to a new place right after appearing.** After I started reusing the preloaded images, the position code ran twice for each creature (once straight away and once from the `load` event). I added a flag so each creature is placed only one time.

## Credits

- Music: "Pixelland" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/). [Source](https://youtu.be/HUCjaaQR6cs)
- Music: ["The Nokia Tune, but It Breaks Everything"](https://youtu.be/x6M2x3FjIe8) by Pix
- Sound effect: [Game Start](https://pixabay.com/sound-effects/film-special-effects-game-start-6104/) by plasterbrain (Freesound), via Pixabay
- Sound effect: [90s Game UI 6](https://pixabay.com/sound-effects/film-special-effects-90s-game-ui-6-185099/) by floraphonic, via Pixabay (also used for the creature tap sound)
- Pixel art images: [SVG Repo](https://www.svgrepo.com)
- Background: [found on Pinterest](https://www.pinterest.com/pin/ocean-floor-animation-pixel-art-inspiration--113082640637350920/), original artist unknown

## Made by

Manthan Patel
[GitHub](https://github.com/manthanpatel25) | [LinkedIn](https://www.linkedin.com/in/manthan-patel-56aa32345)
