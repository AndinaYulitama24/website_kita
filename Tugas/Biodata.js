// Animasi untuk website biodata
document.addEventListener('DOMContentLoaded', function() {
    
    // Animasi untuk skill bars
    const skillBars = document.querySelectorAll('.skill-level');
    
    skillBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        setTimeout(() => {
            bar.style.width = level + '%';
        }, 500);
    });
    
    // Animasi untuk tabel baris
    const tableRows = document.querySelectorAll('.course-table tbody tr');
    
    tableRows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            row.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            row.style.opacity = '1';
            row.style.transform = 'translateX(0)';
        }, index * 100 + 500);
    });
    
    // Animasi untuk item hobi
    const hobbyItems = document.querySelectorAll('.hobby-item');
    
    hobbyItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, index * 100 + 300);
    });
    
    // Efek hover untuk section
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px)';
        });
    });
    
    // Animasi untuk social links
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach((link, index) => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            link.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, index * 150 + 800);
    });
    
    // Efek parallax pada header
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('header');
        header.style.transform = `translateY(${scrolled * 0.4}px)`;
    });
    
    // Efek ketik untuk motto
    const mottoText = document.querySelector('blockquote').textContent;
    const mottoElement = document.querySelector('blockquote');
    
    mottoElement.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < mottoText.length) {
            mottoElement.textContent += mottoText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    // Mulai efek ketik setelah delay
    setTimeout(typeWriter, 1000);
    
    // Tambahkan efek ripple pada skill bars saat dihover
    skillBars.forEach(bar => {
        bar.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        bar.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Animasi counter untuk skill persentase
    const skillPercents = document.querySelectorAll('.skill-percent');
    
    skillPercents.forEach((percent, index) => {
        const target = parseInt(percent.textContent);
        let current = 0;
        const increment = target / 20;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                percent.textContent = Math.ceil(current) + '%';
                setTimeout(updateCounter, 50);
            } else {
                percent.textContent = target + '%';
            }
        };
        
        setTimeout(updateCounter, 800 + (index * 200));
    });
});