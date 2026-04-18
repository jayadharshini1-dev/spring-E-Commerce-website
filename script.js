// Sample Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
        description: "High-quality wireless headphones with noise-canceling technology."
    },
    {
        id: 2,
        name: "Smartphone X",
        price: 799.00,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
        description: "The latest smartphone with a stunning display and powerful camera."
    },
    {
        id: 3,
        name: "Classic Denim Jacket",
        price: 59.50,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1527010154944-f2241763d806?w=500&q=80",
        description: "A timeless denim jacket that never goes out of style."
    },
    {
        id: 4,
        name: "Modern Table Lamp",
        price: 45.00,
        category: "home",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80",
        description: "Elegant table lamp to brighten up your living space."
    },
    {
        id: 5,
        name: "Running Shoes",
        price: 85.00,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
        description: "Comfortable and durable running shoes for athletes."
    },
    {
        id: 6,
        name: "Smart Watch",
        price: 199.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
        description: "Track your fitness and stay connected with this smart watch."
    }
];

// State Management
let cart = [];
let currentCategory = "all";

// DOM Elements
const productList = document.getElementById('product-list');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const categoryBtns = document.querySelectorAll('.category-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const mobileMenu = document.getElementById('mobile-menu');
const categoriesNav = document.getElementById('categories-nav');
const productModal = document.getElementById('product-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckout = document.getElementById('close-checkout');
const paymentForm = document.getElementById('payment-form');

// Initialize
function init() {
    renderProducts(products);
    updateCartUI();
}

// Mobile Menu Toggle
mobileMenu.addEventListener('click', () => {
    categoriesNav.classList.toggle('mobile-active');
});

// Render Products
function renderProducts(productsToRender) {
    productList.innerHTML = '';
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onclick="showProductDetails(${product.id})">
            <div class="product-info">
                <h3 onclick="showProductDetails(${product.id})">${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productList.appendChild(productCard);
    });
}

// Show Product Details
window.showProductDetails = function(productId) {
    const product = products.find(p => p.id === productId);
    modalBody.innerHTML = `
        <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
            <img src="${product.image}" style="width: 100%; max-width: 300px; border-radius: 8px;">
            <div style="flex: 1; min-width: 250px;">
                <h2>${product.name}</h2>
                <p style="color: var(--primary-color); font-size: 1.5rem; font-weight: 700; margin: 1rem 0;">$${product.price.toFixed(2)}</p>
                <p style="margin-bottom: 2rem;">${product.description}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id}); productModal.classList.remove('open')">Add to Cart</button>
            </div>
        </div>
    `;
    productModal.classList.add('open');
};

// Cart Functionality
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    openCart();
};

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

window.updateQuantity = function(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
};

function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update items list
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" class="cart-item-img">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeFromCart(${item.id})" style="margin-left: auto; color: red; border: none; background: none; cursor: pointer;"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
}

function openCart() {
    cartSidebar.classList.add('open');
}

// Event Listeners
cartToggle.addEventListener('click', () => cartSidebar.classList.toggle('open'));
closeCart.addEventListener('click', () => cartSidebar.classList.remove('open'));

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        filterProducts();
    });
});

function filterProducts() {
    let filtered = products;
    if (currentCategory !== 'all') {
        filtered = products.filter(p => p.category === currentCategory);
    }
    
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderProducts(filtered);
}

searchBtn.addEventListener('click', filterProducts);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') filterProducts();
});

closeModal.addEventListener('click', () => productModal.classList.remove('open'));
window.addEventListener('click', (e) => {
    if (e.target === productModal) productModal.classList.remove('open');
    if (e.target === checkoutModal) checkoutModal.classList.remove('open');
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    cartSidebar.classList.remove('open');
    checkoutModal.classList.add('open');
});

closeCheckout.addEventListener('click', () => checkoutModal.classList.remove('open'));

paymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Thank you for your purchase! Order successful.");
    cart = [];
    updateCartUI();
    checkoutModal.classList.remove('open');
});

// Run Init
init();
