// 1. Til tanlash Dropdown menyu logikasi
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
const langOptions = langMenu.querySelectorAll('a');

if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langMenu.classList.toggle('show');
    });

    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedLang = option.getAttribute('data-lang');
            langBtn.innerHTML = `${selectedLang} ▾`;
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

// 3. Strelka bosilganda karusel surilish logikasi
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

// 4. Brend Modal oyna funksiyalari
function openBrandModal(title, img, desc, price) {
    document.getElementById('bModalTitle').innerText = title;
    document.getElementById('bModalImg').src = img;
    document.getElementById('bModalDesc').innerText = desc;
    document.getElementById('bModalPrice').innerText = price;
    document.getElementById('brandModal').style.display = 'flex';
}

function closeBrandModal(e) {
    if (e.target.classList.contains('brand-modal-overlay')) {
        document.getElementById('brandModal').style.display = 'none';
    }
}
// Kartochkalardagi "Batafsil" tugmasi uchun funksiya
function openDetailsModal(title, price, description) {
    alert(`Model: ${title}\nNarxi: ${price}\nMa'lumot: ${description}`);
}
