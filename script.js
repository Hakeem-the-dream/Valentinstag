function handleTick() {
    // 1. Show the tick mark
    const tick = document.getElementById('tick-mark');
    tick.classList.remove('hidden');
    // Force reflow
    void tick.offsetWidth;
    tick.classList.add('visible');

    // 2. Wait a moment, then transition to AGB
    setTimeout(() => {
        // Hide landing, show AGB
        document.getElementById('landing-container').classList.add('hidden');
        document.getElementById('agb-container').classList.remove('hidden');
    }, 1000);
}

function toggleContinue() {
    const checkbox = document.getElementById('agb-check');
    const btn = document.getElementById('btn-continue');

    if (checkbox.checked) {
        btn.disabled = false;
        btn.classList.remove('disabled');
    } else {
        btn.disabled = true;
        btn.classList.add('disabled');
    }
}

function handleAGBContinue() {
    // Hide AGB, show Success
    document.getElementById('agb-container').classList.add('hidden');
    document.getElementById('success-container').classList.remove('hidden');

    // Celebrate
    startConfetti();
}

function downloadICS() {
    // Download the existing file
    const link = document.createElement('a');
    link.href = 'Valentinstaag.ics';
    link.setAttribute('download', 'Valentinstaag.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function startConfetti() {
    const emojis = ['❤️', '💖', '🌹', '🥰', ' 👨🏽‍❤️‍👩🏾 '];
    // Just kidding about kanye, stick to hearts
    const heartEmojis = ['❤️', '💖', '🌹', '🥰', '💋'];
    const container = document.body;

    for (let i = 0; i < 70; i++) {
        const confetti = document.createElement('div');
        confetti.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-5vh';
        confetti.style.fontSize = (Math.random() * 20 + 20) + 'px';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}
