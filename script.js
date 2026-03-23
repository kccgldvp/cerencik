document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    const mainContent = document.getElementById('main-content');
    const celebrateBtn = document.getElementById('celebrate-btn');
    const giftBox = document.getElementById('gift-box');
    const giftMessage = document.getElementById('gift-message');
    const bunnyContainer = document.getElementById('bunny-container');

    // Simulate loading
    setTimeout(() => {
        loader.classList.add('hidden');
        mainContent.classList.remove('hidden');
        createFloatingBunnies();
    }, 2000);

    // Confetti effect
    celebrateBtn.addEventListener('click', () => {
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);

        // Scroll to message after confetti starts
        setTimeout(() => {
            document.querySelector('.message-section').scrollIntoView({ behavior: 'smooth' });
        }, 3000);
    });

    // Gift Box Interaction
    const clickHint = document.getElementById('click-hint');
    giftBox.addEventListener('click', () => {
        if (clickHint) clickHint.style.display = 'none';
        giftBox.classList.add('open');
        setTimeout(() => {
            giftBox.style.display = 'none';
            giftMessage.classList.remove('hidden');

            // Special burst
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 }
            });
        }, 800);
    });

    // Create floating bunnies
    function createFloatingBunnies() {
        const icons = ['assets/floating_bunny.png']; // We have one main floating bunny icon
        for (let i = 0; i < 20; i++) {
            const bunny = document.createElement('img');
            bunny.src = icons[0];
            bunny.className = 'bunny-float';
            bunny.style.left = `${Math.random() * 100}%`;
            bunny.style.top = '-50px';

            // Random duration between 15s and 35s
            const duration = 15 + Math.random() * 20;
            bunny.style.animationDuration = `${duration}s`;
            // Negative delay makes it start already "in progress" randomly on the screen!
            bunny.style.animationDelay = `-${Math.random() * duration}s`;

            // Size instead of transform scale (so animation can use transform freely)
            const size = 30 + Math.random() * 40;
            bunny.style.width = `${size}px`;
            bunny.style.opacity = 0.2 + Math.random() * 0.4;

            bunnyContainer.appendChild(bunny);
        }
    }
});
