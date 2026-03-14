// Configuration
const CONFIG = {
    friendName: 'Chaitalee', // Fixed name
    starCount: 10,
    particleCount: 50,
    balloonInterval: 3000,
    backgroundStarCount: 100
};

// Star content data
const starContents = [
    { type: 'photo', image: 'assets/images/placeholder-1.jpg', text: "You're Amazing!" },
    { type: 'photo', image: 'assets/images/placeholder-2.jpg', text: "You're One in a Million!" },
    { type: 'photo', image: 'assets/images/placeholder-3.jpg', text: "You Light Up My Life!" },
    { type: 'message', text: "Wishing you endless happiness and joy! ✨" },
    { type: 'message', text: "May all your dreams come true this year! 🌟" },
    { type: 'message', text: "You deserve the world and so much more! 💝" },
    { type: 'message', text: "Thank you for being the amazing person you are! 🌸" },
    { type: 'message', text: "Here's to another year of wonderful memories! 🎉" },
    { type: 'message', text: "You make every day brighter! ☀️" },
    { type: 'message', text: "Cheers to you and all the joy you bring! 🥳" }
];

// State
let clickedStars = 0;
let musicPlaying = false;
let starPositions = [];
let currentScene = 'gift';
let emojiCollected = 0;
let currentSticker = 0;

// DOM Elements
const giftScene = document.getElementById('giftScene');
const nameReveal = document.getElementById('nameReveal');
const messagesScene = document.getElementById('messagesScene');
const mainScene = document.getElementById('mainScene');
const finaleScene = document.getElementById('finaleScene');
const giftBoxV2 = document.getElementById('giftBoxV2');
const starsContainer = document.getElementById('starsContainer');
const starContent = document.getElementById('starContent');
const contentInner = document.getElementById('contentInner');
const progressText = document.getElementById('progressText');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const btnReplay = document.getElementById('btnReplay');
const btnSave = document.getElementById('btnSave');
const btnShare = document.getElementById('btnShare');
const hintArrow = document.getElementById('hintArrow');
const progressBarFill = document.getElementById('progressBarFill');

// Initialize
document.addEventListener('DOMContentLoaded', init);

function init() {
    // Set friend name in all places
    document.getElementById('friendName').textContent = CONFIG.friendName;
    document.getElementById('finaleName').textContent = CONFIG.friendName;
    
    // Create background elements
    createBackgroundStars();
    startParticles();
    startBalloons();
    
    // Event listeners
    giftBoxV2.addEventListener('click', openGift);
    musicToggle.addEventListener('click', toggleMusic);
    btnReplay.addEventListener('click', replay);
    btnSave.addEventListener('click', saveScreenshot);
    btnShare.addEventListener('click', shareWebsite);
    
    // Make balloons clickable
    document.addEventListener('click', handleBalloonClick);
    
    // Cursor sparkle trail
    let lastSparkleTime = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkleTime < 50) return;
        lastSparkleTime = now;
        
        const sparkle = document.createElement('div');
        sparkle.className = 'cursor-sparkle';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.textContent = '✨';
        document.body.appendChild(sparkle);
        
        gsap.to(sparkle, {
            y: -30,
            x: (Math.random() - 0.5) * 20,
            opacity: 0,
            scale: 0,
            duration: 0.8,
            ease: 'power2.out',
            onComplete: () => sparkle.remove()
        });
    });
}

// Background Stars
function createBackgroundStars() {
    const container = document.getElementById('backgroundStars');
    for (let i = 0; i < CONFIG.backgroundStarCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = (Math.random() * 3 + 1) + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(star);
    }
}

// Particles System
function startParticles() {
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    
    for (let i = 0; i < CONFIG.particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            color: ['#FFB6C1', '#DDA0DD', '#FFD700'][Math.floor(Math.random() * 3)]
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.6;
            ctx.fill();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Shooting stars
    setInterval(() => {
        createShootingStar(ctx, canvas);
    }, 5000);
}

function createShootingStar(ctx, canvas) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height / 2;
    let length = 0;
    
    function draw() {
        if (length > 100) return;
        
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + length, y + length);
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 2;
        ctx.globalAlpha = 1 - (length / 100);
        ctx.stroke();
        
        x += 2;
        y += 2;
        length += 2;
        
        requestAnimationFrame(draw);
    }
    
    draw();
}

// Balloons
function startBalloons() {
    const container = document.getElementById('balloonsContainer');
    const colors = ['#FFB6C1', '#FF69B4', '#DDA0DD', '#FFD700'];
    
    function createBalloon() {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.animationDuration = (Math.random() * 5 + 10) + 's';
        balloon.style.animationDelay = Math.random() * 2 + 's';
        balloon.style.cursor = 'pointer';
        balloon.style.pointerEvents = 'auto';
        container.appendChild(balloon);
        
        setTimeout(() => balloon.remove(), 15000);
    }
    
    setInterval(createBalloon, CONFIG.balloonInterval);
    for (let i = 0; i < 5; i++) {
        setTimeout(createBalloon, i * 500);
    }
}

// Act 1: Gift Opening
async function openGift() {
    // Play music
    backgroundMusic.play().catch(e => console.log('Audio play failed:', e));
    musicPlaying = true;
    
    // Animate gift box
    gsap.to(giftBoxV2, {
        scale: 10,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.in'
    });
    
    createConfetti();
    
    // Go directly to name reveal
    setTimeout(() => {
        showNameReveal();
    }, 800);
}

// Name Reveal Scene
function showNameReveal() {
    giftScene.classList.add('hidden');
    nameReveal.classList.remove('hidden');
    
    gsap.fromTo(nameReveal, 
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 1, ease: 'elastic.out' }
    );
    
    // Create extra confetti
    setTimeout(() => createConfetti(), 500);
    
    // Transition to messages scene
    setTimeout(() => {
        gsap.to(nameReveal, {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                nameReveal.classList.add('hidden');
                showMessagesScene();
            }
        });
    }, 3000);
}

// Act 2: Messages Scene
function showMessagesScene() {
    giftScene.classList.add('hidden');
    nameReveal.classList.add('hidden');
    messagesScene.classList.remove('hidden');
    
    gsap.fromTo(messagesScene,
        { opacity: 0 },
        { opacity: 1, duration: 1, onComplete: () => {
            // Initialize messages from messages.js
            initMessagesScene();
            setTimeout(showMessagesSceneContent, 500);
        }}
    );
}

let messageStep = 0;
let messageBoxClickable = false;

function startMessageSequence() {
    // Message 1: "Happy Birthday, gorgeous! Today is all about celebrating you."
    new TypeIt("#typedMessage", {
        strings: ["Happy Birthday, gorgeous! Today is all about celebrating you."],
        speed: 20,
        cursor: false,
        waitUntilVisible: true,
        lifelike: true,
        afterComplete: function() {
            messageStep = 1;
            showTapPrompt();
        }
    }).go();
}

function showTapPrompt() {
    const tapPrompt = document.getElementById('tapPrompt');
    tapPrompt.classList.remove('hidden');
    gsap.to(tapPrompt, { opacity: 0.8, duration: 0.3 });
    messageBoxClickable = true;
}

function hideTapPrompt() {
    const tapPrompt = document.getElementById('tapPrompt');
    gsap.to(tapPrompt, { 
        opacity: 0, 
        duration: 0.3,
        onComplete: () => tapPrompt.classList.add('hidden')
    });
}

// Message box click handler
document.getElementById('messageBox').addEventListener('click', function() {
    if (!messageBoxClickable) return;
    
    messageBoxClickable = false;
    hideTapPrompt();
    
    if (messageStep === 1) {
        // Show emoji selector
        setTimeout(showEmojiMessage, 400);
    } else if (messageStep === 2) {
        // After emojis collected, show next messages
        setTimeout(showMessage2and3, 400);
    } else if (messageStep === 3) {
        setTimeout(showMessage4, 400);
    } else if (messageStep === 4) {
        setTimeout(showMessage5, 400);
    } else if (messageStep === 5) {
        setTimeout(showMessage6, 400);
    }
});

function showEmojiMessage() {
    gsap.to('#typedMessage', { opacity: 0, duration: 0.4, onComplete: () => {
        document.getElementById('typedMessage').innerHTML = "Tap here for your birthday surprise! 🎉";
        gsap.to('#typedMessage', { opacity: 1, duration: 0.4 });
        
        const emojiSelector = document.getElementById('emojiSelector');
        emojiSelector.classList.remove('hidden');
        gsap.fromTo(emojiSelector, 
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.5 }
        );
    }});
}

function showEmojiSelector() {
    const emojiItems = document.querySelectorAll('.emoji-item');
    emojiItems.forEach(item => {
        item.addEventListener('click', function() {
            if (!this.classList.contains('collected')) {
                this.classList.add('collected');
                emojiCollected++;
                playPopSound();
                createSparklesAt(this);
                
                // Change sticker on each emoji collection
                changeSticker();
                
                if (emojiCollected === 4) {
                    setTimeout(hideEmojisAndContinue, 500);
                }
            }
        });
    });
}

// Initialize emoji selector on load
setTimeout(showEmojiSelector, 1000);

function hideEmojisAndContinue() {
    const emojiSelector = document.getElementById('emojiSelector');
    gsap.to(emojiSelector, {
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
        onComplete: () => {
            emojiSelector.classList.add('hidden');
            emojiSelector.style.display = 'none';
            messageStep = 2;
            messageBoxClickable = true;
            showTapPrompt();
        }
    });
}

function showMessage2and3() {
    gsap.to('#typedMessage', { opacity: 0, duration: 0.4, onComplete: () => {
        document.getElementById('typedMessage').innerHTML = "";
        
        new TypeIt("#typedMessage", {
            strings: [
                "You shine brighter every year! ✨",
                "Do you know what makes today extra special?"
            ],
            speed: 30,
            cursor: true,
            deleteSpeed: 30,
            breakLines: false,
            waitUntilVisible: true,
            lifelike: true,
            afterComplete: function() {
                document.getElementById('typedMessage').innerHTML = "Do you know what makes today extra special?";
                messageStep = 3;
                setTimeout(() => {
                    messageBoxClickable = true;
                    showTapPrompt();
                }, 700);
            }
        }).go();
    }});
}

function showMessage4() {
    // Change sticker
    changeSticker();
    
    gsap.to('#typedMessage', { opacity: 0, duration: 0.4, onComplete: () => {
        document.getElementById('typedMessage').innerHTML = "";
        
        const msg2 = document.getElementById('typedMessage2');
        msg2.classList.remove('hidden');
        
        new TypeIt("#typedMessage2", {
            strings: ["It's your birthday!"],
            speed: 52,
            cursor: true,
            waitUntilVisible: true,
            lifelike: true,
            afterComplete: function() {
                msg2.innerHTML = "It's your birthday!";
                messageStep = 4;
                setTimeout(() => {
                    messageBoxClickable = true;
                    showTapPrompt();
                }, 700);
            }
        }).go();
    }});
}

function showMessage5() {
    // Change sticker
    changeSticker();
    
    const msg3 = document.getElementById('typedMessage3');
    msg3.classList.remove('hidden');
    
    new TypeIt("#typedMessage3", {
        strings: ["Today, I wish you a year filled with laughter, love, and unforgettable moments."],
        speed: 52,
        cursor: true,
        waitUntilVisible: true,
        lifelike: true,
        afterComplete: function() {
            msg3.innerHTML = "Today, I wish you a year filled with laughter, love, and unforgettable moments. 😊";
            messageStep = 5;
            setTimeout(() => {
                messageBoxClickable = true;
                showTapPrompt();
            }, 700);
        }
    }).go();
}

function showMessage6() {
    // Change sticker
    changeSticker();
    
    const msg4 = document.getElementById('typedMessage4');
    msg4.classList.remove('hidden');
    
    new TypeIt("#typedMessage4", {
        strings: ["Remember, you deserve every happiness in the world. Celebrate big and enjoy every moment!"],
        speed: 52,
        cursor: true,
        waitUntilVisible: true,
        lifelike: true,
        afterComplete: function() {
            msg4.innerHTML = "Remember, you deserve every happiness in the world. Celebrate big and enjoy every moment!";
            setTimeout(showFinalButton, 400);
        }
    }).go();
}

function changeSticker() {
    // Hide current sticker
    const currentStickerEl = document.getElementById(`messageSticker${currentSticker}`);
    if (currentStickerEl) {
        gsap.to(currentStickerEl, {
            scale: 0.1,
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                currentStickerEl.classList.add('hidden');
            }
        });
    }
    
    // Show next sticker
    currentSticker++;
    if (currentSticker <= 5) {
        const nextStickerEl = document.getElementById(`messageSticker${currentSticker}`);
        if (nextStickerEl) {
            nextStickerEl.classList.remove('hidden');
            gsap.fromTo(nextStickerEl,
                { scale: 0.1, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5 }
            );
        }
    }
}

function showFinalButton() {
    hideTapPrompt();
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.classList.remove('hidden');
    gsap.fromTo(continueBtn,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5 }
    );
    
    // Add click handler
    continueBtn.addEventListener('click', () => {
        // Change background to purple
        document.body.classList.add('purple-bg');
        
        gsap.to(messagesScene, {
            opacity: 0,
            duration: 1,
            onComplete: showMainScene
        });
    }, { once: true });
}

// Act 3: Main Constellation Scene
function showMainScene() {
    messagesScene.classList.add('hidden');
    mainScene.classList.remove('hidden');
    
    gsap.fromTo(mainScene,
        { opacity: 0 },
        { opacity: 1, duration: 1 }
    );
    
    createInteractiveStars();
}

// Create Interactive Stars
function createInteractiveStars() {
    const positions = generateStarPositions();
    
    positions.forEach((pos, index) => {
        const star = document.createElement('div');
        star.className = 'interactive-star unclicked';
        star.style.left = pos.x + '%';
        star.style.top = pos.y + '%';
        star.innerHTML = `
            <svg class="star-icon" viewBox="0 0 51 48">
                <path d="M25.5 0l7.854 16.18L51 18.873 38.25 31.82l3.004 17.18L25.5 40.5 9.746 49l3.004-17.18L0 18.873l17.646-2.693z"/>
            </svg>
        `;
        star.dataset.index = index;
        star.addEventListener('click', () => onStarClick(index, star));
        starsContainer.appendChild(star);
        starPositions.push(pos);
    });
}

function generateStarPositions() {
    // Heart shape positions
    const heartPositions = [
        { x: 50, y: 30 },
        { x: 35, y: 25 },
        { x: 65, y: 25 },
        { x: 22, y: 35 },
        { x: 78, y: 35 },
        { x: 18, y: 50 },
        { x: 82, y: 50 },
        { x: 28, y: 65 },
        { x: 72, y: 65 },
        { x: 50, y: 82 }
    ];
    
    return heartPositions;
}

// Star Click Handler
function onStarClick(index, starElement) {
    if (starElement.classList.contains('clicked')) return;
    
    starElement.classList.remove('unclicked');
    starElement.classList.add('clicked');
    clickedStars++;
    
    // Update progress
    progressText.textContent = `${clickedStars}/10 wishes unlocked ✨`;
    progressBarFill.style.width = `${(clickedStars / CONFIG.starCount) * 100}%`;
    
    if (clickedStars === CONFIG.starCount) {
        createConfetti();
    }
    
    if (clickedStars === 1) {
        hintArrow.classList.add('hidden');
    }
    
    showStarContent(index);
    
    if (clickedStars > 1) {
        drawConstellationLine(clickedStars - 2, clickedStars - 1);
    }
    
    playPopSound();
    createSparkles(starElement);
}

// Show Star Content
function showStarContent(index) {
    const content = starContents[index];

    if (content.type === 'photo') {
        contentInner.innerHTML = `
            <img src="${content.image}" alt="Memory" style="display: block; width: 100%; height: auto;">
            <p>${content.text}</p>
        `;
    } else {
        contentInner.innerHTML = `<p>${content.text}</p>`;
    }

    starContent.classList.remove('hidden');
    gsap.fromTo(contentInner,
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out' }
    );

    setTimeout(() => {
        gsap.to(starContent, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                starContent.classList.add('hidden');
                starContent.style.opacity = 1;
                
                if (clickedStars === CONFIG.starCount) {
                    setTimeout(showFinale, 100);
                }
            }
        });
    }, 2000);
}

// Draw Constellation Lines
function drawConstellationLine(fromIndex, toIndex) {
    const canvas = document.getElementById('constellationCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const from = starPositions[fromIndex];
    const to = starPositions[toIndex];
    
    const fromX = (from.x / 100) * canvas.width;
    const fromY = (from.y / 100) * canvas.height;
    const toX = (to.x / 100) * canvas.width;
    const toY = (to.y / 100) * canvas.height;
    
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 3;
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#FFD700';
    ctx.stroke();
}

// Confetti
function createConfetti() {
    const colors = ['#FFB6C1', '#FF69B4', '#DDA0DD', '#FFD700', '#E6E6FA'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        document.body.appendChild(confetti);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 10 + 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 5;
        
        gsap.to(confetti, {
            x: vx * 50,
            y: vy * 50 + 500,
            rotation: Math.random() * 720,
            opacity: 0,
            duration: 2,
            ease: 'power2.out',
            onComplete: () => confetti.remove()
        });
    }
}

// Sparkles
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.width = '5px';
        sparkle.style.height = '5px';
        sparkle.style.backgroundColor = '#FFD700';
        sparkle.style.borderRadius = '50%';
        sparkle.style.left = centerX + 'px';
        sparkle.style.top = centerY + 'px';
        sparkle.style.zIndex = '1000';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.boxShadow = '0 0 10px #FFD700';
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / 20;
        const distance = 50;
        
        gsap.to(sparkle, {
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            onComplete: () => sparkle.remove()
        });
    }
}

function createSparklesAt(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = centerX + 'px';
        sparkle.style.top = centerY + 'px';
        sparkle.style.zIndex = '10000';
        sparkle.style.pointerEvents = 'none';
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / 15;
        const distance = 40;
        
        gsap.to(sparkle, {
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            opacity: 0,
            scale: 0,
            duration: 0.6,
            ease: 'power2.out',
            onComplete: () => sparkle.remove()
        });
    }
}

// Sound Effects
function playPopSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Act 4: Finale Scene
function showFinale() {
    mainScene.classList.add('hidden');
    finaleScene.classList.remove('hidden');
    
    // Blow out candles
    document.querySelectorAll('.flame').forEach(flame => {
        gsap.to(flame, { opacity: 0, duration: 0.5 });
    });
    
    startFireworks();
    
    for (let i = 0; i < 5; i++) {
        setTimeout(createConfetti, i * 300);
    }
}

// Fireworks
function startFireworks() {
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const fireworks = [];
    const particles = [];
    
    function createFirework() {
        fireworks.push({
            x: Math.random() * canvas.width,
            y: canvas.height,
            targetY: Math.random() * canvas.height / 2,
            color: ['#FFB6C1', '#FF69B4', '#DDA0DD', '#FFD700'][Math.floor(Math.random() * 4)]
        });
    }
    
    function explode(firework) {
        for (let i = 0; i < 50; i++) {
            const angle = (Math.PI * 2 * i) / 50;
            particles.push({
                x: firework.x,
                y: firework.targetY,
                vx: Math.cos(angle) * (Math.random() * 3 + 2),
                vy: Math.sin(angle) * (Math.random() * 3 + 2),
                color: firework.color,
                life: 1
            });
        }
    }
    
    function animate() {
        ctx.fillStyle = 'rgba(26, 0, 51, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        for (let i = fireworks.length - 1; i >= 0; i--) {
            const fw = fireworks[i];
            fw.y -= 5;
            
            ctx.beginPath();
            ctx.arc(fw.x, fw.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = fw.color;
            ctx.fill();
            
            if (fw.y <= fw.targetY) {
                explode(fw);
                fireworks.splice(i, 1);
            }
        }
        
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1;
            p.life -= 0.01;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.fill();
            ctx.globalAlpha = 1;
            
            if (p.life <= 0) {
                particles.splice(i, 1);
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    const interval = setInterval(createFirework, 500);
    setTimeout(() => clearInterval(interval), 10000);
}

// Music Toggle
function toggleMusic() {
    if (musicPlaying) {
        backgroundMusic.pause();
        musicToggle.classList.add('muted');
        musicToggle.textContent = '🔇';
    } else {
        backgroundMusic.play();
        musicToggle.classList.remove('muted');
        musicToggle.textContent = '🎵';
    }
    musicPlaying = !musicPlaying;
}

// Replay
function replay() {
    location.reload();
}

// Save Screenshot
function saveScreenshot() {
    alert('📸 Take a screenshot now! (Use your device\'s screenshot function)');
}

// Share Website
function shareWebsite() {
    const shareText = `🎉 Check out this magical birthday wish! 🎂✨`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Happy Birthday!',
            text: shareText,
            url: window.location.href
        }).catch(err => console.log('Share failed:', err));
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('🔗 Link copied to clipboard! Share it with your friends! 💝');
        }).catch(() => {
            alert('💝 Share this magical birthday experience with your friends!');
        });
    }
}

// Handle Balloon Click
function handleBalloonClick(e) {
    if (e.target.classList.contains('balloon')) {
        const balloon = e.target;
        
        playPopSound();
        
        gsap.to(balloon, {
            scale: 1.5,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out',
            onComplete: () => balloon.remove()
        });
        
        createConfettiAt(e.clientX, e.clientY);
    }
}

// Create Confetti at Position
function createConfettiAt(x, y) {
    const colors = ['#FFB6C1', '#FF69B4', '#DDA0DD', '#FFD700', '#E6E6FA'];
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '10000';
        confetti.style.pointerEvents = 'none';
        document.body.appendChild(confetti);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 5 + 3;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        gsap.to(confetti, {
            x: vx * 30,
            y: vy * 30 + 200,
            rotation: Math.random() * 360,
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
            onComplete: () => confetti.remove()
        });
    }
}

// Window Resize
window.addEventListener('resize', () => {
    const particlesCanvas = document.getElementById('particlesCanvas');
    const constellationCanvas = document.getElementById('constellationCanvas');
    const fireworksCanvas = document.getElementById('fireworksCanvas');
    
    [particlesCanvas, constellationCanvas, fireworksCanvas].forEach(canvas => {
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });
});
