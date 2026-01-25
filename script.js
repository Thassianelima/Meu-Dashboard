document.addEventListener('DOMContentLoaded', () => {
    // Relógio Digital e Saudação
    const updateClock = () => {
        const now = new Date();
        const clock = document.getElementById('digital-clock');
        const dateEl = document.getElementById('current-date');
        const greetEl = document.getElementById('greeting');

        if (clock) clock.innerText = now.toLocaleTimeString('pt-BR');
        
        if (dateEl) {
            const options = { weekday: 'long', day: 'numeric', month: 'long' };
            dateEl.innerText = now.toLocaleDateString('pt-BR', options).toUpperCase();
        }

        if (greetEl) {
            const hours = now.getHours();
            if (hours >= 5 && hours < 12) greetEl.innerText = "BOM DIA!";
            else if (hours >= 12 && hours < 18) greetEl.innerText = "BOA TARDE!";
            else greetEl.innerText = "BOA NOITE!";
        }
    };
    setInterval(updateClock, 1000);
    updateClock();

    // Estrelas de Fundo (Partículas)
    const starContainer = document.getElementById('stars-bg');
    for (let i = 0; i < 60; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.setProperty('--d', (Math.random() * 3 + 2) + 's');
        starContainer.appendChild(star);
    }

    // Carrossel com Trava para Mobile
    const track = document.getElementById('track');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    let currentIndex = 0;

    nextBtn?.addEventListener('click', () => {
        if (window.innerWidth <= 1024) return; // Se for mobile, usa scroll natural
        
        const cards = document.querySelectorAll('.project-card');
        currentIndex = (currentIndex + 1) % cards.length;
        track.style.transform = `translateX(-${currentIndex * (cards[0].offsetWidth + 25)}px)`;
    });

    prevBtn?.addEventListener('click', () => {
        if (window.innerWidth <= 1024) return; 
        
        const cards = document.querySelectorAll('.project-card');
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        track.style.transform = `translateX(-${currentIndex * (cards[0].offsetWidth + 25)}px)`;
    });

    // Toggle de Tema (Dark/Light)
    document.getElementById('theme-toggle')?.addEventListener('click', (e) => {
        e.preventDefault();
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-theme');
        html.setAttribute('data-theme', currentTheme === 'dark' ? 'light' : 'dark');
    });
});