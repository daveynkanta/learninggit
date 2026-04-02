// Mobile menu toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burger.classList.toggle('toggle');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navLinks.classList.remove('active');
        }
    });
});

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        // Close other items (optional)
        // faqItems.forEach(i => {
        //     if (i !== item) i.classList.remove('active');
        // });
        item.classList.toggle('active');
    });
});

// Registration form submission (only on register.html)
const form = document.getElementById('registration-form');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            const messageDiv = document.getElementById('form-message');
            if (response.ok) {
                messageDiv.style.color = 'green';
                messageDiv.textContent = 'Registration successful! We will contact you soon.';
                form.reset();
            } else {
                messageDiv.style.color = 'red';
                messageDiv.textContent = result.error || 'Registration failed. Please try again.';
            }
        } catch (error) {
            document.getElementById('form-message').style.color = 'red';
            document.getElementById('form-message').textContent = 'Network error. Please check your connection.';
        }
    });
}