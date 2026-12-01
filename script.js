// 1. Ambient Floating Hearts Generator
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    const symbols = ['❤️', '💖', '💕', '✨', '🌸'];
    const heartCount = 18;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = symbols[i % symbols.length];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 14 + 14) + 'px';
        heart.style.animationDuration = (Math.random() * 8 + 9) + 's';
        heart.style.animationDelay = (Math.random() * 8) + 's';
        container.appendChild(heart);
    }
}

// 2. Track playful "No" button clicks
let noClickCount = 0;
const playfulPrompts = [
    {
        main: "Click on Yes option 😉❤️",
        sub: "Nice try, birthday girl! Forever is waiting on the other button!"
    },
    {
        main: "Click on Yes option 😉❤️",
        sub: "Oops! That button seems to be broken today—try the pink one!"
    },
    {
        main: "Click on Yes option 😉❤️",
        sub: "Are you sure? Look how sparkly that 'Yes, I will!' button is! 💍"
    }
];

function handleProposalNo() {
    const feedbackBox = document.getElementById('no-feedback-box');
    const feedbackText = document.getElementById('no-feedback-text');
    const subText = document.getElementById('no-subtext');
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');

    const prompt = playfulPrompts[noClickCount % playfulPrompts.length];
    feedbackText.textContent = prompt.main;
    subText.textContent = prompt.sub;

    // Reveal and re-trigger shake animation
    feedbackBox.classList.remove('hidden', 'shake-anim');
    void feedbackBox.offsetWidth; // trigger reflow
    feedbackBox.classList.add('shake-anim');

    // Slightly grow the "Yes" button and shrink/nudge the "No" button
    noClickCount++;
    const scaleYes = Math.min(1 + noClickCount * 0.06, 1.25);
    yesBtn.style.transform = `scale(${scaleYes})`;

    const randomX = (Math.random() - 0.5) * 40;
    const randomY = (Math.random() - 0.5) * 16;
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px) scale(${Math.max(0.85, 1 - noClickCount * 0.04)})`;
}

// 3. Handle "Yes" Proposal Acceptance
function handleProposalYes() {
    triggerCelebrationBurst();

    const proposalScreen = document.getElementById('proposal-screen');
    const celebrationScreen = document.getElementById('celebration-screen');

    // Smooth fade transition
    proposalScreen.style.opacity = '0';
    proposalScreen.style.transform = 'scale(0.95)';

    setTimeout(() => {
        proposalScreen.classList.add('hidden');
        celebrationScreen.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 350);
}

// 4. Celebratory Confetti Helper
function triggerCelebrationBurst() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 90,
            spread: 75,
            origin: { y: 0.6 },
            colors: ['#e11d48', '#fb7185', '#f59e0b', '#fbcfe8', '#ffffff']
        });
    }
}

// 5. Handle Romantic Multiple-Choice Questions
function selectRomanticAnswer(questionKey, buttonEl, message) {
    const container = document.getElementById(`${questionKey}-options`);
    const buttons = container.querySelectorAll('button');

    // Reset styling on sibling buttons
    buttons.forEach(btn => {
        btn.classList.remove('bg-rose-600', 'text-white', 'border-rose-600', 'shadow-md');
        btn.classList.add('bg-white/80', 'text-rose-900', 'border-rose-200');
    });

    // Highlight selected button
    buttonEl.classList.remove('bg-white/80', 'text-rose-900', 'border-rose-200');
    buttonEl.classList.add('bg-rose-600', 'text-white', 'border-rose-600', 'shadow-md');

    // Show sweet response
    const responseEl = document.getElementById(`${questionKey}-response`);
    responseEl.textContent = message;
    responseEl.classList.remove('hidden');
}

// 6. Modal Open & Close Controls
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('modal-hidden');
    modal.classList.add('modal-visible');
    document.body.style.overflow = 'hidden';

    if (modalId === 'modal-cake') {
        triggerCelebrationBurst();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('modal-visible');
    modal.classList.add('modal-hidden');
    document.body.style.overflow = '';
}

function closeModalOnBackdrop(event, modalId) {
    if (event.target.id === modalId) {
        closeModal(modalId);
    }
}

// Close active modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        ['modal-memories', 'modal-cake', 'modal-letter'].forEach(closeModal);
    }
});

// Initialize floating hearts on page load
window.addEventListener('DOMContentLoaded', createFloatingHearts);