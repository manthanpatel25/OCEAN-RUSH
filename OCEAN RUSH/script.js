// ============= badha button je aapde page change karva use karsu tee ================= 

const start_btn = document.querySelector("#start_btn");
const game_btn = document.querySelector("#game_btn");


// amuk message je aapde print karva hoi screen par tena mate 
let username = " ";
const warning = document.querySelector(".warning");
const message = document.querySelector(".message");

// HTML NA SECTION SELECT KARVA MEANS AAPDA JUDA JUDA PADE 
const intro_page = document.querySelector(".intro_page");
const level_page = document.querySelector(".level_page");
const game_page = document.querySelector(".game_page");

// aa DEV_MODE je che te temporary che ke jethi jyare hu screeen develop karu next page mate to hu dirctly jump kari saku aena par mare pachi aagad ni screen repet nai karvi pade 

const DEV_MODE = true;      // change to false (or delete this block) when finished
// if (DEV_MODE) {
//     intro_page.classList.add("hidden");
//     level_page.classList.add("hidden");
//     game_page.classList.remove("hidden");
// }




start_btn.addEventListener('click', function call(e) {

    e.preventDefault();

    username = document.querySelector("#username").value.trim();

    if (username == "") {
        warning.innerHTML = "<I>*PLEASE WRITE A USERNAME </I>";
        return;
    }

    // console.log(username);

    // classList is a property that lets JavaScript add or remove CSS classes on an HTML element while the page is running


    intro_page.classList.add("hidden");
    level_page.classList.remove("hidden");

    message.innerHTML = `${username}`;


});


const level_select = document.querySelector("#levels");
let level_name = "";

game_btn.addEventListener("click", (e) => {

    e.preventDefault();

    level_name = level_select.value;
    time_left = level[level_name].time;
    show_time.textContent = time_left;

    level_page.classList.add("hidden");
    game_page.classList.remove("hidden");

})

const start_the_game = document.querySelector("#start_the_game");

let show_time = document.querySelector(".show_time");
let show_score = document.querySelector(".show_score");

const pause = document.querySelector("#pause");
const reset = document.querySelector("#reset");


// will hold the timer's "ticket number"
// (outside functions, so every function can use it)
const level = {

    easy: {
        time: 30,
        spawn_time: 1200,
        stay_time: 3000
    },
    medium: {
        time: 25,
        spawn_time: 900,
        stay_time: 2500
    },
    hard: {
        time: 20,
        spawn_time: 600,
        stay_time: 2000
    }
}


let score = 0;
let time_left = 0;
let count_timer = null;
let spawn_timer = null;
let is_running = false;   // true while a game is on (even if paused)
let is_paused = false;


show_time.textContent = time_left;
show_score.textContent = score;

const fish_type = [

    {
        name: "fish1",
        src: "images/fish1.svg",
        points: 1
    },
    {
        name: "fish2",
        src: "images/fish2.svg",
        points: 1
    },
    {
        name: "fish3",
        src: "images/fish3.svg",
        points: 2
    },
    {
        name: "starfish",
        src: "images/starfish.svg",
        points: 2
    },
    {
        name: "jellyfish",
        src: "images/jellyfish.svg",
        points: 3
    },
    {
        name: "octopus",
        src: "images/octopus.svg",
        points: 3
    },
    {
        name: "crab",
        src: "images/crab.svg",
        points: 4
    },
    {
        name: "shrimp",
        src: "images/shrimp.svg",
        points: 4
    },
    {
        name: "dolphin",
        src: "images/dolphin.svg",
        points: 5
    },
    {
        name: "whale",
        src: "images/whale.svg",
        points: 5
    }
];


const game_arena = document.querySelector(".game_play");
const pause_message = document.querySelector("#pause_message");

// screen 4 (scorecard)
const score_page = document.querySelector(".score_page");
const result_name = document.querySelector("#result_name");
const result_level = document.querySelector("#result_level");
const result_score = document.querySelector("#result_score");
const play_again = document.querySelector("#play_again");

// background music (put your file at sounds/bg_music.mp3)
const bg_music = new Audio("sounds/bg_music.mp3");
bg_music.loop = true;      // start again when the song ends
bg_music.volume = 0.4;     // 0 = silent, 1 = full volume

// short sounds (put the files in the sounds folder)
const click_sound = new Audio("sounds/click.mp3");         // every button
const end_sound = new Audio("sounds/game_over.mp3");       // when the scorecard opens
let end_sound_timer = null;     // will stop the game over sound after 15 seconds

function spwan_fish() {

    // 1. pick a random fish type
    const type = fish_type[Math.floor(Math.random() * fish_type.length)];

    // 2. create the image element
    const fish = document.createElement("img");

    // 3. place it randomly, but only AFTER the image has loaded,
    //    because only then do we know its real height
    fish.addEventListener("load", () => {
        const max_left = game_arena.clientWidth - fish.offsetWidth;
        const max_top = game_arena.clientHeight - fish.offsetHeight;
        fish.style.left = Math.random() * max_left + "px";
        fish.style.top = Math.random() * max_top + "px";

        // now it is in its final place, so it can be shown
        fish.style.visibility = "visible";
    });

    // 4. clicking the fish: add its points, show the score, remove it
    fish.addEventListener("click", () => {
        score += type.points;
        show_score.textContent = score;
        fish.remove();
    });

    // 5. set the picture and class, then put it in the game box
    //    (the load listener above must exist BEFORE src is set)
    fish.src = type.src;
    fish.classList.add("fish");
    game_arena.appendChild(fish);

    // 6. the fish vanishes by itself after stay_time milliseconds
    //    (does nothing if the player already clicked it)
    setTimeout(() => {
        fish.remove();
    }, level[level_name].stay_time);
}

// ================= SMALL HELPER FUNCTIONS =================

// play (or continue) the music
function play_music() {
    bg_music.play().catch((err) => {
        console.log("music could not play:", err);    // e.g. wrong file path
    });
}

// play a short sound from the beginning (works even if clicked quickly again)
function play_sound(sound) {
    sound.currentTime = 0;
    sound.play().catch((err) => {
        console.log("sound could not play:", err);
    });
}

// stop the music and rewind it to the beginning
function stop_music() {
    bg_music.pause();
    bg_music.currentTime = 0;
}

// remove every fish that is currently on the screen
function clear_fish() {
    game_arena.querySelectorAll(".fish").forEach((fish) => {
        fish.remove();
    });
}

// start both timers (the fish creator and the countdown)
function start_timers() {
    spawn_timer = setInterval(spwan_fish, level[level_name].spawn_time);

    count_timer = setInterval(() => {
        time_left--;
        show_time.textContent = time_left;

        if (time_left <= 0) {
            end_game();
        }
    }, 1000);
}

// stop both timers
function stop_timers() {
    clearInterval(count_timer);
    clearInterval(spawn_timer);
}

// time is over
function end_game() {
    stop_timers();
    clear_fish();
    is_running = false;
    stop_music();
    play_sound(end_sound);       // scorecard sound

    // stop the game over sound after 15 seconds (15000 ms)
    clearTimeout(end_sound_timer);
    end_sound_timer = setTimeout(() => {
        end_sound.pause();
        end_sound.currentTime = 0;
    }, 15000);

    // fill the scorecard with this game's result
    result_name.textContent = username;
    result_level.textContent = level_name.toUpperCase();
    result_score.textContent = score;

    // switch screens: game -> scorecard
    game_page.classList.add("hidden");
    score_page.classList.remove("hidden");
}

// bring everything back to the starting state
function reset_game() {
    stop_timers();
    clear_fish();
    stop_music();
    clearTimeout(end_sound_timer);     // cancel the 15 second stop, the sound is stopped here
    end_sound.pause();
    end_sound.currentTime = 0;

    is_running = false;
    is_paused = false;

    score = 0;
    time_left = level[level_name].time;
    show_score.textContent = score;
    show_time.textContent = time_left;

    pause.textContent = "PAUSE";
    pause_message.classList.add("hidden");
    start_the_game.classList.remove("hidden");
}

// ================= BUTTONS =================

start_the_game.addEventListener("click", () => {

    start_the_game.classList.add("hidden");

    is_running = true;
    is_paused = false;
    start_timers();
    play_music();
})

pause.addEventListener("click", () => {

    if (!is_running) return;          // no game going on, nothing to pause

    if (!is_paused) {
        // pause the game
        stop_timers();
        bg_music.pause();                  // pause only (no rewind), so RESUME continues the song
        clear_fish();
        pause_message.classList.remove("hidden");
        pause.textContent = "RESUME";
        is_paused = true;
    } else {
        // resume the game
        pause_message.classList.add("hidden");
        pause.textContent = "PAUSE";
        start_timers();
        play_music();
        is_paused = false;
    }
})

reset.addEventListener("click", reset_game);

// PLAY AGAIN: go back to the first screen with a clean game
play_again.addEventListener("click", () => {

    reset_game();                                         // score, time, timers, buttons

    document.querySelector("#username").value = "";       // empty the name box
    warning.innerHTML = "";                               // remove old warning text

    score_page.classList.add("hidden");
    intro_page.classList.remove("hidden");
})

// click sound on EVERY button of the game
document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
        play_sound(click_sound);
    });
})