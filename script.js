// Mock Product Data
const products = [
    {
        id: 1,
        name: "Aura Leather Boots",
        description: "Premium handcrafted leather with a sleek minimalist silhouette.",
        price: 245,
        category: "footwear",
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
        category: "footwear",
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
let activeSection = 'home';

// DOM Elements
const sections = document.querySelectorAll('.view-section');
const navItems = document.querySelectorAll('.nav-item');
const navTriggers = document.querySelectorAll('.nav-trigger');
const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');
const authOverlay = document.getElementById('auth-overlay');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderProducts();
    setupEventListeners();
});

// Navigation Logic
function initNavigation() {
    // Sidebar Navigation
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            switchSection(target);
            
            // Update active state in sidebar
            navItems.forEach(ni => ni.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Header/Hero Triggers
    navTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const target = trigger.getAttribute('data-target');
            switchSection(target);
            
            // Sync sidebar
            navItems.forEach(ni => {
                ni.classList.remove('active');
                if(ni.getAttribute('data-target') === target) ni.classList.add('active');
            });
        });
    });
}

function switchSection(targetId) {
    sections.forEach(section => {
        section.classList.remove('active');
        if(section.id === targetId) {
            section.classList.add('active');
            activeSection = targetId;
        }
    });
    
    // Scroll to top of main content
    document.querySelector('.main-content').scrollTop = 0;
}

// Render Products
function renderProducts() {
    if(!productGrid) return;
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}" style="background: var(--bg-glass); backdrop-filter: blur(10px); border-radius: 15px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); transition: 0.3s; padding-bottom:20px;">
            <img src="${product.image}" alt="${product.name}" style="width:100%; aspect-ratio:1; object-fit:cover; background:#1a1a1a;">
            <div style="padding: 20px;">
                <h3 style="font-size: 1.1rem; margin-bottom: 5px;">${product.name}</h3>
                <p style="color: var(--text-grey); font-size: 0.8rem; height: 40px; overflow: hidden;">${product.description}</p>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px;">
                    <span style="font-weight: 800; font-size: 1.2rem;">£${product.price}</span>
                    <div style="display:flex; gap:10px;">
                        <button onclick="addToCart(${product.id})" style="background:white; color:black; border:none; padding: 10px 15px; border-radius:5px; font-weight:700; cursor:pointer;"><i class="fas fa-plus"></i></button>
                        <button onclick="toggleWishlist(${product.id})" style="background:rgba(255,255,255,0.1); color:white; border:none; padding:10px 15px; border-radius:5px; cursor:pointer;"><i class="fas fa-heart"></i></button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Event Listeners
function setupEventListeners() {
    // Auth Logic
    const closeAuth = document.getElementById('close-auth');
    if(closeAuth) closeAuth.addEventListener('click', () => authOverlay.style.display = 'none');

    // Category Selector
    const catLinks = document.querySelectorAll('.cat-link');
    catLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            catLinks.forEach(cl => cl.classList.remove('active'));
            link.classList.add('active');
            
            const category = link.getAttribute('data-cat');
            if(category === 'footwear') {
                switchSection('catalog');
            } else {
                alert(`The ${category.toUpperCase()} collection is currently being curated for the UK market. Please check back soon.`);
            }
        });
    });
}

// Shopping Logic
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateUI();
    showToast(`${product.name} added to bag!`);
}

function toggleWishlist(id) {
    const product = products.find(p => p.id === id);
    const index = wishlist.indexOf(product);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast("Removed from favorites");
    } else {
        wishlist.push(product);
        showToast("Added to favorites!");
    }
}

function updateUI() {
    if(cartCount) cartCount.innerText = cart.length;
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 120px;
        right: 40px;
        background: white;
        color: black;
        padding: 15px 30px;
        border-radius: 8px;
        font-weight: 700;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = '0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Global Styles for Toast
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideUp {
        from { transform: translateY(50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(styleSheet);
