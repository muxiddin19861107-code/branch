// 1. Til tanlash Dropdown menyu logikasi
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
const langOptions = langMenu ? langMenu.querySelectorAll('a') : [];

if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langMenu.classList.toggle('show');
    });

    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedLang = option.getAttribute('data-lang');
            langBtn.innerHTML = ${selectedLang} ▾;
            langMenu.classList.remove('show');
        });
    });

    document.addEventListener('click', () => {
        langMenu.classList.remove('show');
    });
}

// 2. Tablarni bosganda o'zgartirish logikasi
const tabButtons = document.querySelectorAll('.tab-btn');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const activeTab = document.querySelector('.tab-btn.active');
        if (activeTab) activeTab.classList.remove('active');
        button.classList.add('active');
    });
});

// 3. Karusel surilish logikasi
const nextBtn = document.getElementById('nextBtn');
const carTrack = document.getElementById('carTrack');
let isMoved = false;

if (nextBtn && carTrack) {
    nextBtn.addEventListener('click', () => {
        if (!isMoved) {
            carTrack.style.transform = 'translateX(-150px)';
            nextBtn.innerText = '❮';
            isMoved = true;
        } else {
            carTrack.style.transform = 'translateX(0px)';
            nextBtn.innerText = '❯';
            isMoved = false;
        }
    });
}

// 4. BRENDLAR VA MODELLAR UCHUN MODAL OYNA LOGIKASI
function openBrandModal(title, imgUrl, description, price) {
    const modal = document.getElementById('brandModal');
    if (modal) {
        document.getElementById('bModalTitle').innerText = title;
        document.getElementById('bModalImg').src = imgUrl;
        document.getElementById('bModalDesc').innerText = description;
        document.getElementById('bModalPrice').innerText = price;
        modal.style.display = 'flex';
    }
}

function closeBrandModal() {
    const modal = document.getElementById('brandModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// 5. BATAFSIL TUGMASI UCHUN FUNCTION
function openDetailsModal(event, title, imgUrl, price, description) {
    event.preventDefault();
    openBrandModal(title, imgUrl, description, price);
}

// Modalni ekrandagi bo'sh joyga bosib yopish
const brandModal = document.getElementById('brandModal');
if (brandModal) {
    brandModal.addEventListener('click', (e) => {
        if (e.target === brandModal) {
            closeBrandModal();
        }
    });
}