// Mock Product Data
const products = [
    {
        id: 1,
        name: "Aura Leather Boots",
        description: "Premium handcrafted leather with a sleek minimalist silhouette.",
        price: 245,
        category: "boots",
        image: "./product_images/boots_1.png"
    },
    {
        id: 2,
        name: "Noir Tote Bag",
        description: "Structured architectural design, perfect for professional or evening wear.",
        price: 180,
        category: "bags",
        image: "./product_images/bag_1.png"
    },
    {
        id: 3,
        name: "Starlight Ankle Boots",
        description: "Soft suede finish with a modern sculptural heel.",
        price: 210,
        category: "boots",
        image: "./product_images/boots_2.png"
    },
    {
        id: 4,
        name: "Eclipse Clutch",
        description: "Minimalist satin clutch with custom brass hardware.",
        price: 125,
        category: "bags",
        image: "./product_images/bag_2.png"
    }
];

// Core State
let cart = [];
let wishlist = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const authOverlay = document.getElementById('auth-overlay');
const authTrigger = document.getElementById('auth-trigger');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
});

// Render Products
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-details">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                </div>
                <div class="product-price">£${product.price}</div>
            </div>
            <div style="padding: 0 24px 24px 24px; display: flex; gap: 10px;">
                <button onclick="addToCart(${product.id})" style="flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #ddd; background: white; cursor: pointer; font-weight: 600;">Add to Cart</button>
                <button onclick="toggleWishlist(${product.id})" style="padding: 10px 15px; border-radius: 8px; border: none; background: #f0f0f0; cursor: pointer;"><i class="fas fa-heart"></i></button>
            </div>
        </div>
    `).join('');
}

// Event Listeners
function setupEventListeners() {
    // Auth Modal
    authTrigger.addEventListener('click', () => {
        authOverlay.style.display = 'flex';
    });

    authOverlay.addEventListener('click', (e) => {
        if (e.target === authOverlay || e.target.innerText === 'Close') {
            authOverlay.style.display = 'none';
        }
    });

    // Price Negotiator
    const negotiatorBtn = document.querySelector('.btn-negotiate');
    negotiatorBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        alert("The CHASED Price Negotiator is analyzing current market trends... Please select an item to bargain for.");
    });
}

// Business Logic
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartIcon();
    showToast(`${product.name} added to cart!`);
}

function toggleWishlist(id) {
    const product = products.find(p => p.id === id);
    const index = wishlist.indexOf(product);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast("Removed from wishlist");
    } else {
        wishlist.push(product);
        showToast("Added to wishlist!");
    }
}

function updateCartIcon() {
    const cartBtn = document.getElementById('cart-btn');
    cartBtn.style.color = cart.length > 0 ? 'var(--text-accent)' : 'var(--bg-sidebar)';
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--bg-sidebar);
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Add CSS for toast animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(style);
