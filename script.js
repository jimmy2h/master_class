document.addEventListener('DOMContentLoaded', () => {
    /* --------------------------------------------------
       AÑO EN EL FOOTER
    -------------------------------------------------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* --------------------------------------------------
       FORMULARIO DE LEADS + VALIDACIÓN
    -------------------------------------------------- */
    const leadForm = document.getElementById('leadForm');

    const showError = (input, message) => {
        input.classList.add('invalid');
        const errorEl = document.querySelector(`.field-error[data-for="${input.id}"]`);
        if (errorEl) errorEl.textContent = message;
    };

    const clearError = (input) => {
        input.classList.remove('invalid');
        const errorEl = document.querySelector(`.field-error[data-for="${input.id}"]`);
        if (errorEl) errorEl.textContent = '';
    };

    if (leadForm) {
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');

        [fullName, email, phone].forEach((input) => {
            input.addEventListener('input', () => clearError(input));
        });

        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;

            if (fullName.value.trim().length < 2) {
                showError(fullName, 'Introduce tu nombre completo.');
                valid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                showError(email, 'Introduce un correo válido.');
                valid = false;
            }

            const phoneClean = phone.value.replace(/[\s\-()]/g, '');
            const phoneRegex = /^\+?\d{7,15}$/;
            if (!phoneRegex.test(phoneClean)) {
                showError(phone, 'Introduce un teléfono válido.');
                valid = false;
            }

            if (!valid) return;

            const name = fullName.value.trim();
            const submitBtn = leadForm.querySelector('.submit-btn');
            submitBtn.textContent = '¡PLAZA RESERVADA! ✓';
            submitBtn.style.backgroundColor = '#1f9d55';

            setTimeout(() => {
                alert(`¡Gracias ${name}! Tu plaza ha sido reservada con éxito. Te enviaremos los detalles de acceso a ${email.value.trim()}.`);
                leadForm.reset();
                submitBtn.textContent = 'RESERVAR MI PLAZA GRATIS';
                submitBtn.style.backgroundColor = '';
            }, 900);
        });
    }

    /* --------------------------------------------------
       SCROLL SUAVE PARA ANCLAS
    -------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* --------------------------------------------------
       CONTADOR REGRESIVO
    -------------------------------------------------- */
    let hours = 30;
    let mins = 40;
    let secs = 20;

    const hoursEl = document.getElementById('count-hours');
    const minsEl = document.getElementById('count-mins');
    const secsEl = document.getElementById('count-secs');

    const format = (num) => (num < 10 ? `0${num}` : `${num}`);

    const animateValue = (element, newValue) => {
        if (element.innerText !== newValue) {
            element.style.transform = 'scale(1.3)';
            element.style.opacity = '0';
            setTimeout(() => {
                element.innerText = newValue;
                element.style.transform = 'scale(1)';
                element.style.opacity = '1';
            }, 250);
        }
    };

    if (hoursEl && minsEl && secsEl) {
        hoursEl.innerText = format(hours);
        minsEl.innerText = format(mins);
        secsEl.innerText = format(secs);

        setInterval(() => {
            if (hours === 0 && mins === 0 && secs === 0) return;

            secs--;
            if (secs < 0) {
                secs = 59;
                mins--;
                if (mins < 0) {
                    mins = 59;
                    hours--;
                }
            }

            animateValue(secsEl, format(secs));
            animateValue(minsEl, format(mins));
            if (hoursEl.innerText !== format(hours)) {
                hoursEl.innerText = format(hours);
            }
        }, 1000);
    }

    /* --------------------------------------------------
       ANIMACIÓN DE ENTRADA AL HACER SCROLL
    -------------------------------------------------- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.benefit-card, .agenda-item, .testimonial-card, .faq-item').forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    document.querySelectorAll('.trust-logos span').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(15px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});
