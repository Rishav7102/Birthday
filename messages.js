// Messages Scene Implementation - Matching HAPPY-BIRTHDAY-V5-main exactly

let opsLclick = 0;
let opsLcheck = 0;
let slov = 0;
let ftganti = 0;

// Store original message texts
let vketik1, vketik2, vketik3, vketik4, vketik5, vketik6;
let defopsL;

function initMessagesScene() {
    // Get message texts from HTML
    vketik1 = document.getElementById('kalimat').innerHTML;
    vketik2 = document.getElementById('pesan2').innerHTML;
    vketik3 = document.getElementById('pesan3').innerHTML;
    vketik4 = document.getElementById('pesan4').innerHTML;
    vketik5 = document.getElementById('pesan5').innerHTML;
    vketik6 = document.getElementById('pesan6').innerHTML;
    defopsL = document.getElementById('opsL').innerHTML;
    
    // Clear message elements
    document.getElementById('kalimat').innerHTML = "";
    document.getElementById('pesan4').innerHTML = "";
    document.getElementById('pesan5').innerHTML = "";
    document.getElementById('pesan6').innerHTML = "";
    
    // Setup emoji click handlers
    document.getElementById("lv1").onclick = function() { 
        this.style.opacity = "0"; 
        slov += 1; 
        this.onclick = null; 
        checkslov(); 
    };
    document.getElementById("lv2").onclick = function() { 
        this.style.opacity = "0"; 
        slov += 1; 
        this.onclick = null; 
        checkslov(); 
    };
    document.getElementById("lv3").onclick = function() { 
        this.style.opacity = "0"; 
        slov += 1; 
        this.onclick = null; 
        checkslov(); 
    };
    document.getElementById("lv4").onclick = function() { 
        this.style.opacity = "0"; 
        slov += 1; 
        this.onclick = null; 
        checkslov(); 
    };
    
    // Setup blockquote click handler
    document.getElementById("bq").onclick = function() {
        if (opsLclick == 1) {
            if (opsLcheck == 1) { setTimeout(aktipesan1, 400); }
            if (opsLcheck == 2) { setTimeout(aktipesan2, 400); }
            if (opsLcheck == 3) { setTimeout(aktipesan4, 400); }
            if (opsLcheck == 4) { setTimeout(aktipesan5, 400); }
            if (opsLcheck == 5) { setTimeout(aktipesan6, 400); }
            otomatis();
            document.getElementById('opsL').style.opacity = "0";
            opsLclick = 0;
        }
    };
}

function showMessagesSceneContent() {
    const bq = document.getElementById('bq');
    bq.style = "position:relative;opacity:1;visibility:visible;transform: scale(1);margin-top:0";
    mulaiketik1();
}

function mulaiketik1() {
    new TypeIt("#kalimat", {
        strings: [vketik1],
        startDelay: 400,
        speed: 20,
        cursor: false,
        deleteSpeed: 20,
        breakLines: false,
        waitUntilVisible: true,
        lifelike: true,
        afterComplete: function(){
            aktiopsL();
        },
    }).go();
}

function aktiopsL() {
    document.getElementById('opsL').innerHTML = defopsL;
    document.getElementById('opsL').style.opacity = ".8";
    opsLclick = 1;
    opsLcheck += 1;
}

function otomatis() {
    document.getElementById('kalimat').style.opacity = "0";
    setTimeout(otolanj, 400);
}

function otolanj() {
    document.getElementById('kalimat').style.opacity = "1";
}

function aktipesan1() {
    document.getElementById('kalimat').innerHTML = document.getElementById('pesan1').innerHTML;
    document.getElementById('kolombaru').style = "position:relative;opacity:1;transform:scale(1);";
    aktiopsL();
}

function checkslov() {
    if (slov == 4) {
        document.getElementById('kolombaru').style = "position:relative;transform:scale(1)";
        fthilang();
        ftganti = 1;
        setTimeout(ftmuncul, 300);
        otomatis();
        setTimeout(aktipesan2, 400);
    }
}

function aktipesan2() {
    document.getElementById('kolombaru').style = "";
    document.getElementById('kalimat').innerHTML = "";
    new TypeIt("#kalimat", {
        strings: [vketik2, vketik3],
        startDelay: 20,
        speed: 30,
        cursor: true,
        deleteSpeed: 30,
        breakLines: false,
        waitUntilVisible: true,
        lifelike: true,
        afterComplete: function(){
            document.getElementById('kalimat').innerHTML = vketik3;
            setTimeout(() => aktiopsL(), 700);
        },
    }).go();
}

function aktipesan4() {
    fthilang();
    ftganti = 2;
    setTimeout(ftmuncul, 300);
    new TypeIt("#pesan4", {
        strings: [vketik4],
        startDelay: 1,
        speed: 52,
        cursor: true,
        waitUntilVisible: true,
        lifelike: true,
        afterComplete: function(){
            document.getElementById('pesan4').innerHTML = vketik4;
            setTimeout(() => aktiopsL(), 700);
        },
    }).go();
}

function aktipesan5() {
    fthilang();
    ftganti = 3;
    setTimeout(ftmuncul, 300);
    new TypeIt("#pesan5", {
        strings: [vketik5],
        startDelay: 1,
        speed: 52,
        cursor: true,
        waitUntilVisible: true,
        lifelike: true,
        afterComplete: function(){
            document.getElementById('pesan5').innerHTML = vketik5 + " 😊";
            setTimeout(() => aktiopsL(), 700);
        },
    }).go();
}

function aktipesan6() {
    fthilang();
    ftganti = 4;
    setTimeout(ftmuncul, 300);
    new TypeIt("#pesan6", {
        strings: [vketik6],
        startDelay: 1,
        speed: 52,
        cursor: true,
        waitUntilVisible: true,
        lifelike: true,
        afterComplete: function(){
            document.getElementById('pesan6').innerHTML = vketik6;
            setTimeout(showFinalButton, 400);
            // Auto transition after 3 seconds
            setTimeout(transitionToStars, 3500);
        },
    }).go();
}

function ftmuncul() {
    // Hide all stickers first
    const allStickers = ['fotostiker', 'fotostiker1', 'fotostiker2', 'fotostiker3', 'fotostiker4', 'fotostiker5'];
    allStickers.forEach(id => {
        const s = document.getElementById(id);
        if (s) s.classList.add('hidden');
    });
    
    // Show current sticker based on ftganti
    let currentStickerId = ftganti === 0 ? 'fotostiker' : `fotostiker${ftganti}`;
    const sticker = document.getElementById(currentStickerId);
    if (sticker) {
        sticker.classList.remove('hidden');
        sticker.style = "display:inline-flex;opacity:1;transform:scale(1)";
    }
}

function fthilang() {
    let currentStickerId = ftganti === 0 ? 'fotostiker' : `fotostiker${ftganti}`;
    const sticker = document.getElementById(currentStickerId);
    if (sticker) {
        sticker.style = "display:inline-flex;opacity:1;transition:all .7s ease;transform:scale(.1)";
    }
}

function showFinalButton() {
    const byButton = document.getElementById('By');
    const tombolDiv = document.getElementById('Tombol');
    
    // Hide opsL
    document.getElementById('opsL').style.opacity = "0";
    
    // Show the button container with animation
    gsap.to(tombolDiv, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'back.out'
    });
    
    // Add click handler to the By button
    byButton.onclick = function() {
        transitionToStars();
    };
}

function transitionToStars() {
    // Change background to purple
    document.body.classList.add('purple-bg');
    
    // Hide messages scene and show main scene
    gsap.to(messagesScene, {
        opacity: 0,
        duration: 1,
        onComplete: showMainScene
    });
}
