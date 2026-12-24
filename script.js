// ============= button je aapde page change karva use karsu tee ================= 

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

start_btn.addEventListener('click', function call(e) {

    e.preventDefault();

    username = document.querySelector("#username").value.trim();

    if (username == "") {
        warning.innerHTML = "<I>*PLEASE WRITE A USERNAME </I>";
        return;
    }

    // classList is a property that lets JavaScript add or remove CSS classes on an HTML element while the page is running

    intro_page.classList.add("hidden");
    level_page.classList.remove("hidden");

    message.innerHTML = `${username}`;
});

// ======== LEVEL SELECT KARVA , level_name JE CHE TE EMPTY RAKHIYE KAMKE HAJU CODE LOAD NAI THAYO HOI ======

const level_select = document.querySelector("#levels");
let level_name = "";

game_btn.addEventListener("click", (e) => {

    e.preventDefault();

    // ====== time_left je tene use kaiyre che aahiye just level_name maa level_select ni value LIDHA PACHI BECAUSE time_left je che te kayo level che tena par depend kare , easy hoi to 30 sec , medium hoi to 25 sec , hard hoi to 20 sec 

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


// level naam no object banaviye because aema thi aapde level wise time , spawn_time , ne ketli time creature screeen par rei te aapde use karisu 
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

// fish_type ARRAY NI ANDAR BADHI FISH ,TEMNA SVG NO PATH NE TE KETLA POINTS AAPE TE DECIDE KARISU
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
        name: "fish4",
        src: "images/fish4.svg",
        points: 1
    },
    {
        name: "fish5",
        src: "images/fish5.svg",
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

// page load thay tyare j badhi fish ni image download kari le, jethi fish spawn thay tyare delay na thay
// images ne object ma save kariye chiye, nahi to phone memory ma thi kadhi nakhe che
const fish_images = {};

fish_type.forEach((type) => {
    const img = new Image();
    img.src = type.src;
    fish_images[type.name] = img;
});

// game_arena maa basically aapda creature spawn thase 
const game_arena = document.querySelector(".game_play");
// game pause kariye tyare game paused te message show karva mate
const pause_message = document.querySelector("#pause_message");

// scorecard ni details badhi store karva mate
const score_page = document.querySelector(".score_page");
const result_name = document.querySelector("#result_name");
const result_level = document.querySelector("#result_level");
const result_score = document.querySelector("#result_score");
const play_again = document.querySelector("#play_again");

// background music start karva jyare aapde START THE GAME button dabaviye
const bg_music = new Audio("sounds/bg_music.mp3");
// bg_music.loop = true; ae music band thai pachi pachu restart kare loop ma rakhe basically
bg_music.loop = true;
bg_music.volume = 0.25;
// bg_music.volume = 0.25; je che te volume decide kare 0 thi 1 vacche value hoi teni

// badha button par click karsu tyre sfx aapva
const click_sound = new Audio("sounds/click.mp3");

// fish par tap kariye tyare sound aapva, jethi user ne khabar pade ke tap count thayo
const fish_click_sound = new Audio("sounds/fish_click.mp3");
fish_click_sound.preload = "auto";
fish_click_sound.volume = 0.3;

// game over ne scorecard aave tyare music aapva
const end_sound = new Audio("sounds/game_over.mp3");
end_sound.volume = 0.3;
let end_sound_timer = null;     // aana lidhe song 15 sec pachi band thai jase aeno logic niche aapelo che 


// fish spwan karva noo aakho logic
function spwan_fish() {

    // random fish pick kare aapda fish_type object mathi
    const type = fish_type[Math.floor(Math.random() * fish_type.length)];

    // js DOM Ni madad thi object banave img no
    // preload kareli image ni copy banavi, aa image already download thayeli hoy che
    const fish = fish_images[type.name].cloneNode();

    // 3. place it randomly, but only AFTER the image has loaded,
    //    because only then do we know its real height
    let is_placed = false;   // fish ek j var place thay te mate, nahi to load event ne lidhe biji var position change thay
    
    function place_fish() {
        if (is_placed) return;
        is_placed = true;

        const max_left = game_arena.clientWidth - fish.offsetWidth;
        const max_top = game_arena.clientHeight - fish.offsetHeight;
        fish.style.left = Math.random() * max_left + "px";
        fish.style.top = Math.random() * max_top + "px";

        fish.style.visibility = "visible";
        // fish.style.visibility = "visible"; aa nai lakhiye to fish je che te spwan thai tyare 0.5 milisecond mate flick karti hati lag marti hati, because teni position fully load nai thati hati , aana lidhe fully load thai fish tyare pachi j screeen par batave atle problem slove thai aee
    }

    // image haju load thati hoy to load thai pachi place karse
    fish.addEventListener("load", place_fish);

    // jayare aapde fish par click kasru tyare tena points update thase , ae point aapde screen par batavsu aena pachi fish ne screen parthi remove kari desu
    fish.addEventListener("pointerdown", () => {
        play_sound(fish_click_sound);
        score += type.points;
        show_score.textContent = score;
        fish.remove();
    });

    // 5. class lagavi ne fish ne game box ma muki daiye
    fish.classList.add("fish");
    game_arena.appendChild(fish);

    // image already loaded hoy to load event nai aave, etle direct position set kari daiye
    if (fish.complete && fish.naturalWidth > 0) {
        place_fish();
    }

    //   fish je che amuk perticluar time screen par rahya baad remove thai jaay
    setTimeout(() => {
        fish.remove();
    }, level[level_name].stay_time);
}

// ================= SMALL HELPER FUNCTIONS =================

// play athava contiunue karava music neee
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

// music ne stop kare ne rewind kare start thi
function stop_music() {
    bg_music.pause();
    bg_music.currentTime = 0;
}

// game pate aena pachi screen par jetli fish hoi tene remove kare
function clear_fish() {
    game_arena.querySelectorAll(".fish").forEach((fish) => {
        fish.remove();
    });
}

// spwan_timer ne count_timer ne start kare 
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

// banne timer ne stop kare
function stop_timers() {
    clearInterval(count_timer);
    clearInterval(spawn_timer);
}

// time over thai tyare badhi condition apply karva
function end_game() {
    stop_timers();
    clear_fish();
    is_running = false;
    stop_music();
    play_sound(end_sound);       // scorecard sound

    // game over no sound 15 sec pachi band kare 
    clearTimeout(end_sound_timer);
    end_sound_timer = setTimeout(() => {
        end_sound.pause();
        end_sound.currentTime = 0;
    }, 15000);

    // scorecard par result batava
    result_name.textContent = username;
    result_level.textContent = level_name.toUpperCase();
    result_score.textContent = score;

    game_page.classList.add("hidden");
    score_page.classList.remove("hidden");
}

// game reset karva 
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
        // pause kare game ne
        stop_timers();
        bg_music.pause();
        // khali song pause thai jethi resume kariye atle song contiune thai
        clear_fish();
        pause_message.classList.remove("hidden");
        pause.textContent = "RESUME";
        is_paused = true;
    } else {
        // resume karva game ne
        pause_message.classList.add("hidden");
        pause.textContent = "PAUSE";
        start_timers();
        play_music();
        is_paused = false;
    }
})

reset.addEventListener("click", reset_game);

// game reset karva
play_again.addEventListener("click", () => {

    reset_game();                                         // score, time, timers, buttons

    document.querySelector("#username").value = "";       // empty the name box
    warning.innerHTML = "";                               // remove old warning text

    score_page.classList.add("hidden");
    intro_page.classList.remove("hidden");
})

// game na badha button par SFX aapva
document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
        play_sound(click_sound);
    });
})
