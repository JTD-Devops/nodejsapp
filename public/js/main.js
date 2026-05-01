// Product Database
const products = [
    // Men's Shoes
    { id: 1, name: "Air Max Pulse", brand: "Nike", category: "men", price: 8999, originalPrice: 12999, discount: 30, rating: 4.5, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff", sizes: [7,8,9,10], colors: ["Black", "White"] },
    { id: 2, name: "Ultraboost 22", brand: "Adidas", category: "men", price: 12999, originalPrice: 16999, discount: 23, rating: 4.7, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519", sizes: [8,9,10,11], colors: ["Black", "Grey"] },
    { id: 3, name: "Classic Leather", brand: "Reebok", category: "men", price: 4999, originalPrice: 6999, discount: 28, rating: 4.3, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2", sizes: [7,8,9,10,11], colors: ["White", "Black"] },
    { id: 4, name: "Chuck Taylor", brand: "Converse", category: "casual", price: 3999, originalPrice: 5999, discount: 33, rating: 4.6, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77", sizes: [6,7,8,9,10], colors: ["Black", "Red", "Blue"] },
    
    // Women's Shoes
    { id: 5, name: "Air Force 1", brand: "Nike", category: "women", price: 7999, originalPrice: 10999, discount: 27, rating: 4.8, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772", sizes: [5,6,7,8,9], colors: ["White", "Pink"] },
    { id: 6, name: "Stan Smith", brand: "Adidas", category: "women", price: 6999, originalPrice: 8999, discount: 22, rating: 4.5, image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88", sizes: [5,6,7,8], colors: ["White", "Green"] },
    { id: 7, name: "Skechers D'lites", brand: "Skechers", category: "women", price: 5999, originalPrice: 7999, discount: 25, rating: 4.4, image: "https://images.unsplash.com/photo-1465453869711-d1d5ce23d1a1", sizes: [6,7,8,9], colors: ["White", "Silver"] },
    { id: 8, name: "Ballet Flats", brand: "Steve Madden", category: "women", price: 3499, originalPrice: 4999, discount: 30, rating: 4.3, image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509", sizes: [5,6,7,8], colors: ["Black", "Nude", "Red"] },
    
    // Sports Shoes
    { id: 9, name: "Metcon 8", brand: "Nike", category: "sports", price: 9999, originalPrice: 13999, discount: 28, rating: 4.7, image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155", sizes: [7,8,9,10], colors: ["Black", "Blue"] },
    { id: 10, name: "Gel-Kayano", brand: "Asics", category: "sports", price: 11999, originalPrice: 15999, discount: 25, rating: 4.6, image: "https://images.unsplash.com/photo-1605348532760-2693d4b164ab", sizes: [8,9,10,11], colors: ["Blue", "Yellow"] },
    { id: 11, name: "FuelCell", brand: "New Balance", category: "sports", price: 8999, originalPrice: 12999, discount: 30, rating: 4.5, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a", sizes: [7,8,9,10], colors: ["Grey", "Red"] },
    { id: 12, name: "Cloud X", brand: "On Running", category: "sports", price: 13999, originalPrice: 17999, discount: 22, rating: 4.8, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa", sizes: [7,8,9,10,11], colors: ["White", "Black"] },
    
    // Casual Shoes
    { id: 13, name: "Authentic", brand: "Vans", category: "casual", price: 4499, originalPrice: 5999, discount: 25, rating: 4.5, image: "https://images.unsplash.com/photo-1556906781-9a412961c28c", sizes: [7,8,9,10], colors: ["Black", "White"] },
    { id: 14, name: "Clarks Desert Boot", brand: "Clarks", category: "casual", price: 7999, originalPrice: 10999, discount: 27, rating: 4.6, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2", sizes: [7,8,9,10,11], colors: ["Brown", "Black"] },
    { id: 15, name: "Loafers", brand: "Hush Puppies", category: "casual", price: 3999, originalPrice: 5999, discount: 33, rating: 4.4, image: "https://images.unsplash.com/photo-1533105079780-92b9be482077", sizes: [7,8,9,10], colors: ["Brown", "Tan"] }
];

let cart = [];
let currentUser = null;

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts('all');
    loadCart();
    updateCartCount();
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page === 'shop') {
                document.getElementById('homePage').style.display = 'none';
                document.getElementById('shopPage').style.display = 'block';
                loadProducts('all');
            } else if (page === 'home') {
                document.getElementById('homePage').style.display = 'block';
                document.getElementById('shopPage').style.display = 'none';
            }
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            document.getElementById('homePage').style.display = 'none';
            document.getElementById('shopPage').style.display = 'block';
            loadProducts(category);
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            document.querySelector('.nav-link[data-page="shop"]').classList.add('active');
        });
    });
    
    // Cart icon
    document.getElementById('cartIcon').addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.add('open');
    });
    
    document.getElementById('closeCart').addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.remove('open');
    });
});

// Load products
function loadProducts(category) {
    const productsGrid = document.getElementById('productsGrid');
    let filteredProducts = products;
    
    if (category !== 'all') {
        filteredProducts = products.filter(p => p.category === category);
    }
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="discount-badge">${product.discount}% OFF</div>
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">
                    ₹${product.price.toLocaleString()}
                    <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                </div>
                <div class="product-rating">
                    ${generateStars(product.rating)} (${product.rating})
                </div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = stars.length / 2; i < 5; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartCount();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`, 'success');
}

// Update cart display
function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cartItems');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<div style="text-align: center; padding: 2rem;"><i class="fas fa-shopping-bag" style="font-size: 3rem; color: #ccc;"></i><p style="margin-top: 1rem;">Your cart is empty</p></div>';
    } else {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-brand">${item.brand}</div>
                    <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="background: #ff4757;">×</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    document.getElementById('cartSubtotal').innerText = `₹${subtotal.toLocaleString()}`;
    document.getElementById('cartTotal').innerText = `₹${subtotal.toLocaleString()}`;
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        saveCart();
        updateCartDisplay();
        updateCartCount();
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    updateCartDisplay();
    updateCartCount();
    showNotification('Item removed from cart', 'info');
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').innerText = totalItems;
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

// Show product details modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const detailsDiv = document.getElementById('productDetails');
    
    detailsDiv.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 15px;">
            <div>
                <h2>${product.name}</h2>
                <h3 style="color: var(--primary-color);">${product.brand}</h3>
                <div class="product-rating" style="margin: 1rem 0;">
                    ${generateStars(product.rating)} (${product.rating})
                </div>
                <div class="product-price" style="font-size: 2rem;">
                    ₹${product.price.toLocaleString()}
                    <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                </div>
                <p style="margin: 1rem 0;">Available Sizes: ${product.sizes.join(', ')}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id}); closeModal()">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

// Close modal
function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#00b894' : '#ff6b6b'};
        color: white;
        border-radius: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Checkout
document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    alert('Order placed successfully! Total: ₹' + document.getElementById('cartTotal').innerText);
    cart = [];
    saveCart();
    updateCartDisplay();
    updateCartCount();
    document.getElementById('cartSidebar').classList.remove('open');
    showNotification('Order placed successfully!', 'success');
});

// Show shop
function showShop() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('shopPage').style.display = 'block';
    loadProducts('all');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector('.nav-link[data-page="shop"]').classList.add('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification {
        animation: slideIn 0.3s ease;
    }
`;
document.head.appendChild(style);
