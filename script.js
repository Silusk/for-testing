// Mobile menu toggle (if you add a hamburger menu)
const toggleBtn = document.querySelector('.toggle-btn');
const nav = document.querySelector('nav');

if(toggleBtn){
    toggleBtn.addEventListener('click', ()=>{
        nav.classList.toggle('active');
    });
}

// WhatsApp contact redirect (on contact page)
function sendWhatsApp() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    const text = Hello Guru Construction, I am ${name}. ${message}. Contact: ${phone};
    const whatsappURL = https://wa.me/919999999999?text=${encodeURIComponent(text)}; // replace number with client WhatsApp
    window.open(whatsappURL, '_blank');
    return false; // prevent default form submit
}