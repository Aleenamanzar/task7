// Scroll to top button
const scrollBtn = document.getElementById('scrollToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});
scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Social share buttons
const shareBtns = document.querySelectorAll('.share-btn');
shareBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        let url = window.location.href;
        let title = document.querySelector('h1').innerText;
        if (btn.classList.contains('linkedin')) {
            window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,'_blank');
        } else if (btn.classList.contains('twitter')) {
            window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,'_blank');
        } else if (btn.classList.contains('facebook')) {
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,'_blank');
        }
    });
});

// Theme toggle (light/dark)
let darkMode = false;
function toggleTheme() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode', darkMode);
}
// Optional: Add a theme toggle button if desired
// Example:
// const themeBtn = document.createElement('button');
// themeBtn.textContent = '🌙';
// themeBtn.id = 'themeToggle';
// themeBtn.style.position = 'fixed';
// themeBtn.style.top = '24px';
// themeBtn.style.right = '24px';
// themeBtn.style.zIndex = '101';
// themeBtn.onclick = toggleTheme;
// document.body.appendChild(themeBtn);
