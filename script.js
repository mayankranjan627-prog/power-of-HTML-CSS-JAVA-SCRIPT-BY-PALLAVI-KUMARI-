const planetData = [
    { name: "Mars", color: "red", info: "The Red Planet. Home to Elon Musk's dreams." },
    { name: "Saturn", color: "goldenrod", info: "Known for its beautiful ring system." },
    { name: "Earth", color: "#4facfe", info: "Our beautiful home with 71% water." },
    { name: "Jupiter", color: "orange", info: "The largest planet in our solar system." }
];

let currentIndex = 0;
const planet = document.getElementById('planet');
const card = document.getElementById('info-card');
const planetName = document.getElementById('planet-name');
const planetDetails = document.getElementById('planet-details');

// Click logic to change planets
planet.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % planetData.length;
    
    // Smooth transition using JS
    card.classList.remove('show');
    
    setTimeout(() => {
        planet.style.background = `radial-gradient(circle at 30% 30%, ${planetData[currentIndex].color}, #000)`;
        planetName.innerText = planetData[currentIndex].name;
        planetDetails.innerText = planetData[currentIndex].info;
        card.classList.add('show');
    }, 300);
});

// Theme Toggle logic
document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.style.background = document.body.style.background === 'rgb(26, 26, 46)' ? '#0b0d17' : '#1a1a2e';
});