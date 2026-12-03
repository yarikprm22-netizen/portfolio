document.addEventListener('DOMContentLoaded', () => {
    // === 1. Анимация карточек на главной странице (index.html) ===
    const skillCards = document.querySelectorAll('.Skills-card');

    if (skillCards.length > 0) {
        skillCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('show');
            }, index * 150);

            card.addEventListener('click', () => {
                if (card.classList.contains('active')) {
                    card.classList.remove('active');
                } else {
                    skillCards.forEach((c) => c.classList.remove('active'));
                    card.classList.add('active');
                }
            });
        });
    }

    // === 2. Плавное появление «зубцов» при скролле (setup.html) ===
    const wishCards = document.querySelectorAll('.wish-list-card');

    if (wishCards.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.15 });

        wishCards.forEach((card) => observer.observe(card));
    }

    // === 3. Калькулятор вишлиста (setup.html) ===
    const checkboxes = document.querySelectorAll('.item-checkbox');
    const totalPriceEl = document.getElementById('total-price');
    const selectedCountEl = document.getElementById('selected-count');
    const selectAllBtn = document.getElementById('select-all-btn');

    if (checkboxes.length > 0 && totalPriceEl) {
        function updateCalculator() {
            let total = 0;
            let count = 0;

            checkboxes.forEach((box) => {
                const card = box.closest('.wish-list-card');
                if (box.checked) {
                    total += Number(box.dataset.price);
                    count += 1;
                    if (card) card.classList.add('selected');
                } else {
                    if (card) card.classList.remove('selected');
                }
            });

            totalPriceEl.textContent = total.toLocaleString('ru-RU');
            if (selectedCountEl) selectedCountEl.textContent = count;

            if (selectAllBtn) {
                const allChecked = Array.from(checkboxes).every((box) => box.checked);
                selectAllBtn.textContent = allChecked ? 'Снять выделение' : 'Выбрать всё';
            }
        }

        checkboxes.forEach((box) => {
            box.addEventListener('change', updateCalculator);
        });

        if (selectAllBtn) {
            selectAllBtn.addEventListener('click', () => {
                const allChecked = Array.from(checkboxes).every((box) => box.checked);
                checkboxes.forEach((box) => {
                    box.checked = !allChecked;
                });
                updateCalculator();
            });
        }

        updateCalculator();
    }
});