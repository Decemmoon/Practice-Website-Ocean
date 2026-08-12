const nextbutton = document.getElementById("button");
const cards = document.getElementsByClassName("parag");

console.log("Hello");
console.log(cards.length);

let currentCard = 0;

nextbutton.addEventListener("click", function() {
    cards[currentCard].classList.remove("active");

    currentCard = (currentCard + 1) % cards.length;

    cards[currentCard].classList.add("active");
});

const spawnButton = document.getElementById("spawnbutton");

class Paus {
    constructor(imgURL, width, duration) {
        this.element = document.createElement("img");
        this.element.src = imgURL;
        this.element.width = width;
        this.element.duration = duration;

        this.element.className = "MovingPaus";
        this.element.style.position = "absolute";

        document.body.appendChild(this.element);

        const height = this.element.offsetHeight;
        const winW = window.innerWidth;
        const randY = Math.random() * (window.innerHeight - height);
        this.element.style.top = `${randY}px`;

        const d1 = this.element.width;
        const d2 = winW - this.element.width;
        const d3 = this.element.width*2;
        const AnimTotalDist = d1+d2+d3;

        const AnimOff1 = d1 / AnimTotalDist;
        const AnimOff2 = (d2 + d3) / AnimTotalDist;

        const animation = this.element.animate([
            {transform: `translate(-100px)`, opacity: 0, offset: 0},
            {transform: "translate(0px)", opacity: 1, offset: AnimOff1},
            {transform: `translate(${winW - 100}px)`, opacity: 1, offset: AnimOff2},
            {transform: `translate(${winW + this.element.width}px)`, opacity: 0, offset: 1}
        ], {
            duration: duration*1000,
            easing: "ease-in",
            fill: "forwards"
        });

        animation.onfinish = (event) => {
            this.element.remove()
        };
    };
};

const PausImages = [
    {
        name: "Blue Whale",
        imgURL: "https://img.pikbest.com/png-images/20251027/blue-whale-png-transparent-background-giant-ocean-mammal_11958219.jpg!w700wp",
        width: 450,
        duration: 10
    },
    {
        name: "Orca",
        imgURL: "https://png.pngtree.com/png-clipart/20240321/original/pngtree-orca-whale-png-image_14644508.png",
        width: 126,
        duration: 5
    },
    {
        name: "Sperm",
        imgURL: "https://baleinesendirect.org/wp-content/uploads/2019/05/cachalot-2.png",
        width: 288,
        duration: 7.5
    },
    {
        name: "Humpback",
        imgURL: "https://www.nps.gov/nebe/learn/historyculture/images/Humpback-Whale-1024x392-whaleopedia.png?maxwidth=1300&autorotate=false",
        width: 252,
        duration: 7.5
    },
    {
        name: "Beluga",
        imgURL: "https://baleinesendirect.org/wp-content/uploads/2019/05/beluga-2.png",
        width: 81,
        duration: 4
    }
];

spawnButton.addEventListener("click", () => {
    const selection = PausImages[Math.floor(Math.random()*PausImages.length)];

    const URL = selection.imgURL;
    const width = selection.width;
    const duration = selection.duration;

    new Paus(URL, width, duration);
});
