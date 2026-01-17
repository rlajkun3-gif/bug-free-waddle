// Функція для завантаження нових товарів з пам'яті адмінки
function loadAdminProducts() {
    const productContainer = document.querySelector('.products');
    
    // Отримуємо список товарів з локальної пам'яті
    const savedProducts = JSON.parse(localStorage.getItem('newProducts')) || [];

    function saveProduct() {
    const name = document.getElementById('p-name').value;
    const price = document.getElementById('p-price').value;
    const fileInput = document.getElementById('p-file');
    const file = fileInput.files[0];

    if (!name || !price || !file) {
        alert("Будь ласка, заповніть усі поля та виберіть фото!");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const product = {
            name: name,
            price: price,
            img: e.target.result // Це і є твоє фото у вигляді коду
        };

        let products = JSON.parse(localStorage.getItem('newProducts')) || [];
        products.push(product);
        localStorage.setItem('newProducts', JSON.stringify(products));
        
        alert("Товар збережено! Фото завантажено з пристрою.");
        location.reload(); // Оновлюємо сторінку для очищення полів
    };
    
    reader.readAsDataURL(file); // Запускаємо зчитування файлу
}

function clearAllProducts() {
    if (confirm("Ви впевнені, що хочете видалити всі товари?")) {
        localStorage.removeItem('newProducts');
        alert("Базу товарів очищено!");
        location.reload();
    }
}

// Запускаємо завантаження при старті сторінки
loadAdminProducts();
window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('mode') === 'admin') {
        document.getElementById('admin-modal').style.display = 'block';
        console.log("Вітаємо, Ростику! Режим адміністратора активовано.");
    }
};
const buttons = document.querySelectorAll('.buy-btn');
const container = document.getElementById('toast-container');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const productName = button.parentElement.querySelector('h3').innerText;
        showToast(`Товар "${productName}" додано в кошик!`);
    });
});

function showToast(message) {
    // Створюємо елемент сповіщення
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerText = message;

    // Додаємо його в контейнер
    container.appendChild(toast);

    // Видаляємо елемент з пам'яті після завершення анімації (через 3 секунди)
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
// Відкриття та закриття адмінки
document.getElementById('admin-login-btn').onclick = () => {
    document.getElementById('admin-modal').style.display = 'block';
};

document.querySelector('.close-admin').onclick = () => {
    document.getElementById('admin-modal').style.display = 'none';
};

// Перемикання вкладок
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.getElementById(tabId).style.display = 'block';
}

// Додавання товару (динамічно на сторінку)
function addNewProduct() {
    const name = document.getElementById('p-name').value;
    const price = document.getElementById('p-price').value;
    const img = document.getElementById('p-img').value;

    const productContainer = document.querySelector('.products');
    const newCard = document.createElement('div');
    newCard.className = 'product-card';
    newCard.innerHTML = `
        <img src="${img}" alt="${name}">
        <h3>${name}</h3>
        <p class="price">${price} грн</p>
        <button class="buy-btn">Купити</button>
    `;
    productContainer.appendChild(newCard);
    alert('Товар успішно додано на сайт!');
}
function logoutAdmin() {
    // 1. Повідомляємо про вихід
    alert("Вихід з панелі адміністратора...");
    
    // 2. Перенаправляємо на сторінку вибору start.html
    // Це прибере мітку ?mode=admin з адреси
    window.location.href = 'start.html';
}