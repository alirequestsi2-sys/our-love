
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}
function updateCountdown() {

    
    const birthdayDate = new Date('January 12, 2026 00:00:00').getTime();
    
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    if (distance < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        
        // Trigger hearts and flowers animation once
        if (!window.birthdayCelebrationTriggered) {
            window.birthdayCelebrationTriggered = true;
            createHeartsAndFlowers();
        }
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

function animateOnScroll() {
    const elements = document.querySelectorAll('.quality-card, .timeline-item, .gallery-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

document.addEventListener('DOMContentLoaded', animateOnScroll);

window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPosition = `0% ${scrollPos * 0.5}px`;
    }
});

document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
    });
});

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = ['#ff6b9d', '#ffa502', '#c44569'][Math.floor(Math.random() * 3)];
    confetti.style.borderRadius = '50%';
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    
    document.body.appendChild(confetti);
    
    let top = -10;
    let opacity = 1;
    const leftPos = parseFloat(confetti.style.left);
    
    const interval = setInterval(() => {
        top += Math.random() * 3 + 2;
        opacity -= 0.01;
        confetti.style.top = top + 'px';
        confetti.style.left = (leftPos + Math.sin(top / 10) * 30) + 'px';
        confetti.style.opacity = opacity;
        
        if (top > window.innerHeight) {
            clearInterval(interval);
            confetti.remove();
        }
    }, 30);
}

function createHeartsAndFlowers() {
    const countdownSection = document.getElementById('countdown');
    const sectionRect = countdownSection.getBoundingClientRect();
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const element = document.createElement('div');
            element.style.position = 'fixed';
            element.style.fontSize = '24px';
            element.style.pointerEvents = 'none';
            element.style.zIndex = '9999';
            element.style.left = (sectionRect.left + Math.random() * sectionRect.width) + 'px';
            element.style.top = (sectionRect.top + Math.random() * sectionRect.height) + 'px';
            
            // Randomly choose heart or flower
            element.innerHTML = Math.random() > 0.5 ? '❤️' : '🌸';
            
            document.body.appendChild(element);
            
            let top = parseFloat(element.style.top);
            let opacity = 1;
            const leftPos = parseFloat(element.style.left);
            
            const interval = setInterval(() => {
                top -= Math.random() * 4 + 2; // Move up
                opacity -= 0.02;
                element.style.top = top + 'px';
                element.style.left = (leftPos + Math.sin(top / 20) * 20) + 'px';
                element.style.opacity = opacity;
                
                if (opacity <= 0) {
                    clearInterval(interval);
                    element.remove();
                }
            }, 30);
        }, i * 100); // Stagger the creation
    }
}

const audio = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const progressBar = document.getElementById('progressBar');
const currentTimeSpan = document.getElementById('currentTime');
const durationSpan = document.getElementById('duration');

function togglePlay() {
    if (audio.src === '' || audio.src === undefined) {
        alert('Please add a song URL first!\n\nTo add your song:\n1. Find or upload your song online (e.g., Spotify, YouTube)\n2. Get the audio file URL\n3. Open scripts.js and find the line: audio.src = ""\n4. Add your URL there');
        return;
    }

    if (audio.paused) {
        audio.play();
        playIcon.textContent = '⏸️';
    } else {
        audio.pause();
        playIcon.textContent = '▶️';
    }
}

audio.addEventListener('timeupdate', () => {
    const progress = (audio.currentTime / audio.duration) * 100 || 0;
    progressBar.value = progress;
    currentTimeSpan.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
    durationSpan.textContent = formatTime(audio.duration);
});

function seek() {
    const time = (progressBar.value / 100) * audio.duration;
    audio.currentTime = time;
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

audio.addEventListener('ended', () => {
    playIcon.textContent = '▶️';
});

audio.src = "D:\\our love\\Lord Huron - The nights we met (lyrics).mp3";

audio.volume = 0.3;

function applyGalleryFilter(filter) {
    const grid = document.querySelector('.gallery-grid');
    grid.classList.remove('filter-normal','filter-vintage','filter-bw','filter-warm','filter-cool');
    grid.classList.add('filter-' + filter);
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
}

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => applyGalleryFilter(btn.dataset.filter));
    });
    applyGalleryFilter('normal');
    if (typeof L !== 'undefined') initMap();
    loadMemoryLikes();
});

function toggleLike(id) {
    let likes = JSON.parse(localStorage.getItem('memoryLikes') || '{}');
    likes[id] = (likes[id] || 0) + 1;
    localStorage.setItem('memoryLikes', JSON.stringify(likes));
    document.getElementById(`likes-${id}`).textContent = likes[id];
    document.querySelector(`[data-id="${id}"] .like-btn`).classList.add('liked');
    setTimeout(() => {
        document.querySelector(`[data-id="${id}"] .like-btn`).classList.remove('liked');
    }, 300);
}

function loadMemoryLikes() {
    const likes = JSON.parse(localStorage.getItem('memoryLikes') || '{}');
    for (let id in likes) {
        const el = document.getElementById(`likes-${id}`);
        if (el) el.textContent = likes[id];
    }
}

function initMap() {
    const mapEl = document.getElementById('map');
    if (!mapEl) return;
    const map = L.map('map', { zoomControl: true, attributionControl: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19
    }).addTo(map);
    const iraq = L.marker([33.3128, 44.3615]).addTo(map).bindPopup('<strong>Me</strong><br>Iraq');
    const germany = L.marker([50.8365, 12.9283]).addTo(map).bindPopup('<strong>Her</strong><br>Chemnitz, Germany');
    const group = L.featureGroup([iraq, germany]);
    map.fitBounds(group.getBounds().pad(0.3));
}

