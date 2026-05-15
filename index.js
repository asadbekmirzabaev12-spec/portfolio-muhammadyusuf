document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    window.scrollY > 50 ? 
    navbar.style.backgroundColor = 'rgba(28, 18, 18, 0.98)' : 
    navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
});
const btn = document.querySelector('#submit-btn');
const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');

// Kursorni tugmaga yaqinlashishini kuzatish
btn.addEventListener('mouseover', function() {
    let isEmpty = false;
    
    // Har bir inputni tekshiramiz: bo'sh bo'lsa isEmpty true bo'ladi
    inputs.forEach(input => {
        if (input.value.trim() === "") {
            isEmpty = true;
        }
    });
    
    // Agar bo'sh bo'lsa - tugma qochadi
    if (isEmpty) {
        // Tasodifiy yangi koordinatalarni hisoblash
        const x = Math.random() * (window.innerWidth - btn.clientWidth);
        const y = Math.random() * (window.innerHeight - btn.clientHeight);
        
        btn.style.position = 'fixed'; // Erkin harakatlanishi uchun
        btn.style.left = `${x}px`;
        btn.style.top = `${y}px`;
        
        // Kichik ogohlantirish (ixtiyoriy)
        btn.innerText = "To'ldirmasangiz ushlay olmaysiz! 😂";
    } else {
        // Agar to'ldirilgan bo'lsa, tugma joyiga qaytadi yoki o'z holida qoladi
        btn.style.position = 'static';
        btn.innerText = "Jo'natish";
    }
});

const allCards = document.querySelectorAll('.cyber-card');

allCards.forEach(card => {
    // Har bir karta uchun nur qatlami
    const glow = document.createElement('div');
    glow.style.position = 'absolute';
    glow.style.inset = '0';
    glow.style.pointerEvents = 'none';
    glow.style.zIndex = '2';
    glow.style.opacity = '0';
    glow.style.transition = 'opacity 0.3s';
    card.appendChild(glow);
    
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Glow effekti
        glow.style.opacity = '1';
        glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(46, 204, 113, 0.2) 0%, transparent 70%)`;
        
        // 3D Tilt
        const rotateX = (rect.height / 2 - y) / 15;
        const rotateY = (x - rect.width / 2) / 15;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    });
    
    card.addEventListener('mouseleave', () => {
        glow.style.opacity = '0';
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        card.style.transition = 'all 0.5s ease';
    });
    
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });
});