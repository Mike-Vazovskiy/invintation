function updateCountdown() {
    const weddingDate = new Date('2026-06-01T16:00:00').getTime();
    const now = new Date().getTime();
    const difference = weddingDate - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Update countdown numbers
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;

        // Update labels with correct Russian declensions
        document.getElementById('days-label').textContent = getDaysLabel(days);
        document.getElementById('hours-label').textContent = getHoursLabel(hours);
        document.getElementById('minutes-label').textContent = getMinutesLabel(minutes);
        document.getElementById('seconds-label').textContent = getSecondsLabel(seconds);
    } else {
        // Wedding day has arrived!
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        
        document.getElementById('days-label').textContent = 'Дней';
        document.getElementById('hours-label').textContent = 'Часов';
        document.getElementById('minutes-label').textContent = 'Минут';
        document.getElementById('seconds-label').textContent = 'Секунд';
    }
}

// Russian declension functions
function getDaysLabel(number) {
    if (number % 10 === 1 && number % 100 !== 11) {
        return 'День';
    } else if ([2, 3, 4].includes(number % 10) && ![12, 13, 14].includes(number % 100)) {
        return 'Дня';
    } else {
        return 'Дней';
    }
}

function getHoursLabel(number) {
    if (number % 10 === 1 && number % 100 !== 11) {
        return 'Час';
    } else if ([2, 3, 4].includes(number % 10) && ![12, 13, 14].includes(number % 100)) {
        return 'Часа';
    } else {
        return 'Часов';
    }
}

function getMinutesLabel(number) {
    if (number % 10 === 1 && number % 100 !== 11) {
        return 'Минута';
    } else if ([2, 3, 4].includes(number % 10) && ![12, 13, 14].includes(number % 100)) {
        return 'Минуты';
    } else {
        return 'Минут';
    }
}

function getSecondsLabel(number) {
    if (number % 10 === 1 && number % 100 !== 11) {
        return 'Секунда';
    } else if ([2, 3, 4].includes(number % 10) && ![12, 13, 14].includes(number % 100)) {
        return 'Секунды';
    } else {
        return 'Секунд';
    }
}

// Initialize countdown when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Update countdown immediately
    updateCountdown();
    
    // Update countdown every second
    setInterval(updateCountdown, 1000);
    
    // Add fade-in animation to elements as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all wedding cards and sections
    const animatedElements = document.querySelectorAll('.wedding-card, .countdown-container');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});