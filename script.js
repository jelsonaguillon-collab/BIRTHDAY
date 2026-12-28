const letterText = `Nineteen years of a beautiful you.
May this year be gentle with your heart,
generous with happy moments,
and full of dreams coming true.
You are appreciated more than you know.
Enjoy your special day! 🤍`;
const total = 19;
const cheers = ["And so it begins! 🐚", "Too slow! 🐠", "Catch me! 🌊", "Nice try! 🐢", "5 already! 🎉",
    "Keep going! ⭐", "You're quick! 🐬", "Not yet! 🐙", "Almost halfway! ✨", "10! Amazing! 🎊",
    "Don't give up! 🤍", "Faster! 🐟", "Lucky 13! 🍀", "So close... 🌸", "15! Wow! 🎆",
    "Feel that wish? 💫", "Two more after this! 🎀", "ONE MORE! 🎂"];

const cake = document.getElementById("cake");
const button = document.getElementById("blowBtn");
const countText = document.getElementById("count");
const message = document.getElementById("message");
const surprise = document.getElementById("surprise");
const letter = document.getElementById("letter");
let attempts = 0;
let night;

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function make(className, parent = document.body) {
    const element = document.createElement("div");
    element.className = className;
    parent.appendChild(element);
    return element;
}

// One animated effect that removes itself
function fx(text, x, y, css, frames, time, delay = 0, easing = "ease-out") {
    const element = make("fx");
    element.textContent = text;
    element.style.cssText = `left:${x}px; top:${y}px; ${css}`;
    element.animate(frames, { duration: time, delay, easing, fill: "both" })
        .onfinish = () => element.remove();
}

const move = (x, y, opacity = 1) => ({ transform: `translate(${x}px, ${y}px)`, opacity });

// Background, 19 shells and frosting sparkles
make("beach");

// Photos in the background
const photoSize = "clamp(75px, min(15vw, 30vh), 290px)"; // bigger numbers = bigger photos
const album = make("album");
album.style.cssText = "position:fixed; inset:0; z-index:-1; pointer-events:none; overflow:hidden;";
[
    ["bg1.jpg", "left:2%; top:3%;", -7, "Happy 19th 🤍"],
    ["bg2.jpg", "right:2%; top:3%;", 6, "keep smiling ✨"],
    ["bg3.jpg", "left:17%; top:28%;", 5, "stay blessed 🌊"],
    ["bg4.jpg", "right:17%; top:28%;", -6, "shine always 💫"],
    ["bg5.jpg", "left:2%; top:53%;", -4, "sunshine girl 🌿"],
    ["bg6.jpg", "right:2%; top:53%;", 5, "good vibes only 🌙"]
].forEach(([file, spot, tilt, note], i) => {
    const frame = make("", album);
    frame.style.cssText = `position:absolute; ${spot} width:${photoSize};
        padding:8px 8px 4px; background:#fffaf0; border-radius:6px;
        box-shadow:0 10px 25px rgba(36,59,90,.3); rotate:${tilt}deg; opacity:.95;`;
    frame.innerHTML = `<img src="${file}" alt="" style="display:block; width:100%; aspect-ratio:3/4; object-fit:cover;">
        <p style="margin:4px 0 0; text-align:center; color:#3d5a7c;
            font:700 clamp(.6rem, 1.3vw, 1.4rem)/1.4 'Dancing Script', cursive;">${note}</p>`;
    frame.animate([{ translate: "0 -6px" }, { translate: "0 6px" }],
        { duration: 3000 + i * 300, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
});

const dots = make("dots");
countText.after(dots);
for (let i = 0; i < total; i++) {
    dots.appendChild(document.createElement("span")).textContent = "🐚";
}

// Counter design
const counterStyle = document.createElement("style");
counterStyle.textContent = `
    #count {
        zoom: 0.65;
        font-family: 'Dancing Script', cursive !important;
        font-size: 2.4rem !important;
        font-weight: 700 !important;
        color: #243b5a !important;
        text-shadow: 0 2px 0 #fff, 0 0 12px #ffd86b;
        background: radial-gradient(closest-side, #fffdf6 76%, transparent 78%),
                    conic-gradient(#e3b84f var(--p, 0%), #dbe7f6 0) !important;
        border-radius: 50% !important;
        box-shadow: 0 0 0 4px #fff, 0 6px 18px rgba(36,59,90,.3) !important;
    }`;
document.head.appendChild(counterStyle);

// Keeps the counter in front of the flying emojis
if (getComputedStyle(countText).position === "static") countText.style.position = "relative";
countText.style.zIndex = 60;

for (let i = 0; i < 70; i++) {
    const t = Math.random();
    document.getElementById("speckles").insertAdjacentHTML("beforeend",
        `<circle cx="${420 - 220 * t * t + rand(-15, 5)}" cy="${200 + 230 * t + rand(-15, 15)}" r="${rand(0.5, 2.3)}"/>`);
}

// Raining greetings
function rain() {
    const drop = make("rain");
    drop.textContent = pick(["Happy Birthday owmary_chris 🐚", "Happy 19th ✨", "Best wishes 💙"]);
    drop.style.left = rand(0, 75) + "vw";
    drop.style.animationDuration = rand(9, 13) + "s";
    drop.addEventListener("animationend", () => drop.remove());
}
rain();
setInterval(rain, 1800);

// Button
button.addEventListener("click", (event) => {
    if (attempts === total) {
        location.reload();
        return;
    }

    attempts++;
    countText.textContent = attempts;
    countText.style.setProperty("--p", `${(attempts / total) * 100}%`);
    countText.animate([{ scale: 1, rotate: "0deg" }, { scale: 1.2, rotate: "10deg" }, { scale: 1, rotate: "0deg" }], 350);
    dots.children[attempts - 1].className = "on";

    if (attempts === total) {
        finale();
        return;
    }

    playClick();
    message.textContent = cheers[attempts - 1];
    message.animate([{ scale: 0.7 }, { scale: 1.15 }, { scale: 1 }], 350);
    effects(event.clientX || innerWidth / 2, event.clientY || innerHeight / 2);

    button.textContent = `♡ ${total - attempts} more to go ♡`;
    button.classList.add("run");
    button.style.left = rand(10, innerWidth - button.offsetWidth - 10) + "px";
    button.style.top = rand(10, innerHeight - button.offsetHeight - 16) + "px";
});

// Sounds for attempts 1 to 18
let clickAudio;
const tune = [392, 392, 440, 392, 523, 494, 392, 392, 440, 392, 587, 523, 392, 392, 784, 659, 523, 494];

function playClick() {
    clickAudio = clickAudio || new (window.AudioContext || window.webkitAudioContext)();
    clickAudio.resume();
    const now = clickAudio.currentTime;

    function tone(pitch, delay, length, loud, slideTo = pitch) {
        const wave = clickAudio.createOscillator();
        const volume = clickAudio.createGain();
        wave.frequency.setValueAtTime(pitch, now + delay);
        wave.frequency.exponentialRampToValueAtTime(slideTo, now + delay + length);
        volume.gain.setValueAtTime(0.0001, now + delay);
        volume.gain.exponentialRampToValueAtTime(loud, now + delay + 0.01);
        volume.gain.exponentialRampToValueAtTime(0.0001, now + delay + length);
        wave.connect(volume).connect(clickAudio.destination);
        wave.start(now + delay);
        wave.stop(now + delay + length);
    }

    const note = tune[attempts - 1] * 2;

    // Bubble pop
    tone(300, 0, 0.09, 0.15, 900);

    // Music box note
    tone(note, 0.03, 1.2, 0.2);
    tone(note * 2, 0.03, 0.6, 0.05);
    tone(note / 2, 0.03, 0.9, 0.08);

    // Soft twinkle
    [2637, 3136, 3951].forEach((pitch, i) => tone(pitch, 0.15 + i * 0.06, 0.25, 0.03));

    // Extra sparkle every 5th click
    if (attempts % 5 === 0) {
        [1047, 1319, 1568, 2093].forEach((pitch, i) => tone(pitch, 0.25 + i * 0.07, 0.5, 0.07));
    }

    // Rising flourish before the last click
    if (attempts === 18) {
        [523, 659, 784, 1047, 1319, 1568].forEach((pitch, i) => tone(pitch, 0.4 + i * 0.09, 1, 0.09));
    }
}

function burst(x, y, amount = 16, icons = ["🐚", "✨", "🤍", "⭐", "💙"]) {
    for (let i = 0; i < amount; i++) {
        const angle = (i / amount) * Math.PI * 2;
        const distance = rand(70, 170);
        fx(icons[i % icons.length], x, y, "font-size:1.4rem;",
            [move(0, 0), move(Math.cos(angle) * distance, Math.sin(angle) * distance, 0)], 900);
    }
}

function effects(x, y) {
    const W = innerWidth;
    const H = innerHeight;

    // Color flash and ripples
    fx("", W / 2, H / 2, `width:100vw; height:100vh; background:hsl(${attempts * 40}, 90%, 80%);`,
        [{ opacity: 0.45 }, { opacity: 0 }], 400);
    for (let i = 0; i < 3; i++) {
        fx("", x, y, "width:50px; height:50px; border:3px solid #fff; border-radius:50%; box-shadow:0 0 12px #7fe3ff;",
            [{ transform: "scale(0.2)", opacity: 1 }, { transform: `scale(${3 + i * 2})`, opacity: 0 }], 500 + i * 250);
    }

    // Floating number
    fx(attempts, x, y,
        `font:700 3.5rem/1.1 'Dancing Script', cursive; padding:0 8px; z-index:70; color:transparent;
         background:linear-gradient(#6f93b8, #243b5a 75%); -webkit-background-clip:text; background-clip:text;
         filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 2px #fff) drop-shadow(0 3px 5px rgba(36,59,90,.35));`,
        [{ transform: "translateY(0) scale(0.4)", opacity: 0 },
         { transform: "translateY(-40px) scale(1.1)", opacity: 1, offset: 0.25 },
         { transform: "translateY(-55px) scale(1)", opacity: 1, offset: 0.7 },
         { transform: "translateY(-100px) scale(0.9)", opacity: 0 }],
        1200);
    burst(x, y);

    // A different show for each attempt
    const show = attempts % 5;
    const amount = 14 + attempts * 2;

    for (let i = 0; i < amount; i++) {
        const angle = (i / amount) * Math.PI * 2;

        if (show === 1) { // fountain
            const dx = rand(-180, 180);
            fx(pick(["💧", "🤍", "✨"]), x, y, "font-size:1.5rem;",
                [move(0, 0), move(dx, -rand(120, 320)), move(dx * 1.6, H * 0.4, 0)], 1300);
        } else if (show === 2) { // spiral
            fx(pick(["💫", "⭐", "🌸"]), x, y, "font-size:1.5rem;",
                [move(0, 0), move(Math.cos(angle) * 100, Math.sin(angle) * 100),
                 move(Math.cos(angle + 2) * 260, Math.sin(angle + 2) * 260, 0)], 1400);
        } else if (show === 3) { // shower
            fx(pick(["🎀", "🤍", "🌸", "🎊"]), rand(0, W), -40, "font-size:1.6rem;",
                [move(0, 0), move(rand(-60, 60), H + 100)], rand(1400, 2200), rand(0, 500));
        } else if (show === 4) { // school of fish
            fx(pick(["🐠", "🐟", "🐬", "🐢"]), -60, rand(0, H), "font-size:2rem; scale:-1 1;",
                [move(0, 0), move(-W - 140, rand(-60, 60))], rand(1500, 2500), rand(0, 400));
        }
    }

    if (show === 0) { // fireworks
        for (let i = 0; i < 4; i++) {
            setTimeout(() => burst(rand(W * 0.1, W * 0.9), rand(H * 0.1, H * 0.7), 22), i * 220);
        }
    }

    // Wind bends the flames
    document.querySelectorAll(".flame").forEach((flame) =>
        flame.animate([{ rotate: "0deg" }, { rotate: "-55deg" }, { rotate: "25deg" }, { rotate: "0deg" }], 500));
    cake.animate([{ rotate: "0deg", scale: 1 }, { rotate: "-5deg", scale: 1.08 }, { rotate: "5deg" }, { rotate: "0deg", scale: 1 }], 400);
}

// All the sounds of the 19th attempt
function playSong() {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const start = audio.currentTime;

    // Keeps overlapping sounds from distorting
    const master = audio.createDynamicsCompressor();
    master.connect(audio.destination);

    // Soft echo for a dreamy feel
    const echo = audio.createDelay();
    const fade = audio.createGain();
    echo.delayTime.value = 0.28;
    fade.gain.value = 0.25;
    echo.connect(fade).connect(echo);
    echo.connect(master);

    // One note with a quick start and a gentle fade
    function tone(pitch, at, length, loud, type = "sine") {
        const wave = audio.createOscillator();
        const volume = audio.createGain();
        wave.type = type;
        wave.frequency.value = pitch;
        volume.gain.setValueAtTime(0.0001, start + at);
        volume.gain.exponentialRampToValueAtTime(loud, start + at + 0.015);
        volume.gain.exponentialRampToValueAtTime(0.0001, start + at + length);
        wave.connect(volume).connect(master);
        volume.connect(echo);
        wave.start(start + at);
        wave.stop(start + at + length);
    }

    // Layered notes that ring like a music box
    function bell(pitch, at, length, loud) {
        tone(pitch, at, length, loud);
        tone(pitch * 2, at, length * 0.6, loud * 0.3);
        tone(pitch * 3, at, length * 0.3, loud * 0.12);
    }

    // Filtered noise for puffs, whooshes and fireworks
    const noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    function hiss(at, length, from, to, loud, type, attack) {
        const source = audio.createBufferSource();
        const filter = audio.createBiquadFilter();
        const volume = audio.createGain();
        source.buffer = noise;
        filter.type = type;
        filter.frequency.setValueAtTime(from, start + at);
        filter.frequency.exponentialRampToValueAtTime(to, start + at + length);
        volume.gain.setValueAtTime(0.0001, start + at);
        volume.gain.exponentialRampToValueAtTime(loud, start + at + attack);
        volume.gain.exponentialRampToValueAtTime(0.0001, start + at + length);
        source.connect(filter).connect(volume).connect(master);
        source.start(start + at);
        source.stop(start + at + length);
    }

    // Candles blown out
    [0, 0.5, 1].forEach((at) => hiss(at, 0.45, 1800, 300, 0.4, "lowpass", 0.08));

    // Night falls
    [523, 659, 784, 1047, 1319].forEach((pitch, i) => bell(pitch, 1.6 + i * 0.12, 1.2, 0.08));

    // Happy Birthday melody
    const notes = [[392, .75], [392, .25], [440, 1], [392, 1], [523, 1], [494, 2],
        [392, .75], [392, .25], [440, 1], [392, 1], [587, 1], [523, 2],
        [392, .75], [392, .25], [784, 1], [659, 1], [523, 1], [494, 1], [440, 2],
        [698, .75], [698, .25], [659, 1], [523, 1], [587, 1], [523, 2]];
    let time = 2.8;
    notes.forEach(([pitch, beats]) => {
        bell(pitch * 2, time, beats * 0.42 + 0.7, 0.2);
        time += beats * 0.42;
    });

    // Soft chords under the melody
    const C = [262, 330, 392], G = [196, 247, 294], F = [175, 220, 262];
    [[1, C, 3], [4, G, 3], [7, G, 3], [10, C, 3], [13, C, 3], [16, F, 4], [20, C, 2], [22, G, 1], [23, C, 4]]
        .forEach(([beat, chord, beats]) => chord.forEach((pitch) =>
            tone(pitch, 2.8 + beat * 0.42, beats * 0.42 + 0.2, 0.05, "triangle")));

    // Whoosh and sparkle for each photo
    for (let i = 0; i < 6; i++) {
        const at = 2.8 + i * 1.75;
        hiss(at, 0.55, 400, 4000, 0.15, "bandpass", 0.35);
        bell(2093, at + 0.5, 0.6, 0.06);
    }

    // Fireworks: thump, boom and crackle
    for (let i = 0; i < 8; i++) {
        const at = 13.3 + i * 0.25;
        tone(110, at, 0.35, 0.3);
        hiss(at, 0.9, 1500, 100, 0.5, "lowpass", 0.02);
        for (let j = 0; j < 6; j++) {
            hiss(at + 0.2 + Math.random() * 0.6, 0.04, 6000, 4000, 0.12, "highpass", 0.005);
        }
    }

    // Final chime as the letter opens
    [1047, 1319, 1568, 2093].forEach((pitch, i) => bell(pitch, 17 + i * 0.14, 2, 0.15));
}

// The 19th attempt
function finale() {
    countText.style.zIndex = ""; // so the counter doesn't cover the photos
    button.disabled = true;
    button.classList.remove("run");
    button.textContent = "✨ Your wish is flying ✨";
    message.textContent = "19! Close your eyes... 🤍";
    playSong();

    // Candles go out one by one with smoke
    document.querySelectorAll(".flame").forEach((flame, i) => setTimeout(() => {
        const box = flame.getBoundingClientRect();
        flame.style.display = "none";
        for (let p = 0; p < 6; p++) {
            fx("", box.x + box.width / 2, box.y, "width:14px; height:14px; border-radius:50%; background:#aab;",
                [move(0, 0, 0.8), { transform: `translate(${rand(-30, 30)}px, -90px) scale(2.5)`, opacity: 0 }], 900 + p * 150);
        }
    }, i * 500));

    // Night falls, then the photos
    setTimeout(() => {
        night = make("night");
        night.animate([{ opacity: 0 }, { opacity: 1 }], 1200);
        showPhotos();
    }, 1600);

    // Fireworks once all six are in place
    setTimeout(() => {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => burst(rand(0, innerWidth), rand(0, innerHeight), 24), i * 250);
        }
    }, 13300);

    setTimeout(showSurprise, 17000);
}

// Each photo pops up big, then drops into a collage
function showPhotos() {
    const captions = ["look who's 19 🐚", "hello, birthday girl 🤍", "that smile ✨",
        "blue skies for you 🌊", "keep shining 💫", "cheers to 19! 🎂"];
    const cols = innerWidth > innerHeight ? 3 : 2;
    const rows = captions.length / cols;
    const size = Math.min(innerWidth * 0.8, innerHeight * 0.65);
    const small = Math.min(innerWidth / cols / size, innerHeight / rows / (size + 60)) * 0.9;
    const place = (x, y, scale, turn) =>
        `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale}) rotate(${turn}deg)`;

    captions.forEach((caption, i) => {
        const photo = make("photo", night);
        photo.innerHTML = `<img src="photo${i + 1}.jpg" alt="" style="display:block; width:100%; aspect-ratio:1; object-fit:cover;">
            <p style="font:700 1.5rem/1.8 'Dancing Script'; color:#3d5a7c;">${caption}</p>`;
        photo.style.cssText = `position:fixed; left:50%; top:50%; width:${size}px; padding:10px 10px 4px;
            background:#fffaf0; box-shadow:0 0 35px rgba(255,216,107,.7);`;

        const x = (i % cols + 0.5) * innerWidth / cols - innerWidth / 2;
        const y = (Math.floor(i / cols) + 0.5) * innerHeight / rows - innerHeight / 2;

        photo.animate([
            { opacity: 0, transform: place(0, innerHeight, 0.4, -20) },
            { opacity: 1, transform: place(0, 0, 1, 0), offset: 0.3 },
            { opacity: 1, transform: place(0, 0, 1.03, 0), offset: 0.75 },
            { opacity: 1, transform: place(x, y, small, rand(-6, 6)) }
        ], { duration: 1750, delay: 1200 + i * 1750, easing: "ease-in-out", fill: "both" });
    });
}

function showSurprise() {
    surprise.hidden = false;
    button.disabled = false;
    button.textContent = "Play again";
    message.textContent = "Happy 19th, owmary_chris! 🤍";

    const characters = Array.from(letterText);
    let index = 0;
    const typing = setInterval(() => {
        letter.textContent += characters[index++];
        if (index === characters.length) clearInterval(typing);
    }, 50);

    for (let i = 0; i < 10; i++) {
        setTimeout(() => burst(rand(0, innerWidth), rand(0, innerHeight * 0.7), 20), i * 500);
    }
}

document.getElementById("closeBtn").addEventListener("click", () => {
    surprise.hidden = true;
    night.remove();
});