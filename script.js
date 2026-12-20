// Initialize Lucide icons
lucide.createIcons();

const coverPage = document.getElementById('coverPage');
const mainPage = document.getElementById('mainPage');
const revealElements = document.querySelectorAll('.reveal');

/**
 * Smoothly transitions from the cover page into the main portfolio
 */
function enterPortfolio() {
    coverPage.classList.add('cover-hidden');
    mainPage.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Trigger staggered fade-up reveal
    revealElements.forEach((el, index) => {
        el.classList.remove('visible');
        setTimeout(() => {
            el.classList.add('visible');
        }, 140 + index * 110);
    });
}

/**
 * Smoothly returns to the cover page
 */
function backToCover() {
    coverPage.classList.remove('cover-hidden');
    setTimeout(() => {
        mainPage.classList.add('hidden');
        revealElements.forEach(el => el.classList.remove('visible'));
    }, 500);
}

/**
 * Copies email to clipboard using document.execCommand for broad compatibility
 * and triggers button & toast feedback.
 */
function copyEmail() {
    const email = 'RanolaRegie@gmail.com';
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    // Button feedback
    const copyText = document.getElementById('copyText');
    copyText.textContent = 'Copied!';

    // Toast notification
    const toast = document.getElementById('toast');
    toast.classList.remove('opacity-0', 'translate-y-4');
    toast.classList.add('opacity-100', 'translate-y-0');

    setTimeout(() => {
        copyText.textContent = 'Copy Email';
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-4');
    }, 2500);
}