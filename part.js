// ========================================
// GOOD NIGHT CARD - NUSRAT MADAM
// ========================================

const dreamButton = document.getElementById("dreamButton");
const wishMessage = document.getElementById("wishMessage");


// ========================================
// WISH BUTTON
// ========================================

dreamButton.addEventListener("click", () => {

    wishMessage.classList.remove("show");
    void wishMessage.offsetWidth;
    wishMessage.classList.add("show");

    dreamButton.innerHTML = "✨ Wish Sent!";

    createSparkles();

    setTimeout(() => {
        dreamButton.innerHTML = "🌌 Make a Wish";
    }, 2500);

});


// ========================================
// CREATE MAGIC SPARKLES
// ========================================

function createSparkles() {

    for (let i = 0; i < 25; i++) {

        const sparkle = document.createElement("div");

        sparkle.innerHTML = "✦";

        sparkle.style.position = "fixed";

        sparkle.style.left = "50%";
        sparkle.style.top = "50%";

        sparkle.style.color =
            ["#ffffff", "#d9c4ff", "#f8d8ff"][Math.floor(Math.random() * 3)];

        sparkle.style.fontSize =
            Math.random() * 12 + 8 + "px";

        sparkle.style.pointerEvents = "none";

        sparkle.style.zIndex = "999";

        document.body.appendChild(sparkle);


        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            Math.random() * 220 + 80;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;


        sparkle.animate(
            [
                {
                    transform: "translate(-50%, -50%) scale(0)",
                    opacity: 1
                },

                {
                    transform:
                        `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.5)`,
                    opacity: 0
                }
            ],
            {
                duration: 1200 + Math.random() * 600,
                easing: "cubic-bezier(.2,.8,.3,1)"
            }
        );


        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    }
}


// ========================================
// RANDOM TWINKLING STARS
// ========================================

function createStars() {

    const starContainer =
        document.querySelector(".sky");

    for (let i = 0; i < 45; i++) {

        const star =
            document.createElement("span");

        star.style.position = "absolute";

        star.style.width =
            Math.random() * 3 + 1 + "px";

        star.style.height =
            star.style.width;

        star.style.borderRadius = "50%";

        star.style.background = "white";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.opacity =
            Math.random();

        star.style.boxShadow =
            "0 0 8px white";

        star.style.animation =
            `twinkle ${2 + Math.random() * 4}s ease-in-out infinite`;

        star.style.animationDelay =
            Math.random() * 4 + "s";

        star.style.pointerEvents = "none";

        starContainer.appendChild(star);
    }
}


// ========================================
// ADD TWINKLE ANIMATION
// ========================================

const style = document.createElement("style");

style.innerHTML = `
@keyframes twinkle {

    0%, 100% {
        opacity: 0.2;
        transform: scale(0.7);
    }

    50% {
        opacity: 1;
        transform: scale(1.4);
    }

}
`;

document.head.appendChild(style);


// ========================================
// START STARS
// ========================================

createStars();
