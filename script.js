// Sample products with colors
const products = [
    {
        id: 1,
        name: "Red T-Shirt",
        price: 29.99,
        description: "Vibrant red cotton t-shirt",
        color: "#ff6b6b",
        emoji: "👕"
    },
    {
        id: 2,
        name: "Blue Jeans",
        price: 59.99,
        description: "Classic blue denim jeans",
        color: "#4facfe",
        emoji: "👖"
    },
    {
        id: 3,
        name: "Yellow Hoodie",
        price: 49.99,
        description: "Warm yellow zip hoodie",
        color: "#ffd93d",
        emoji: "🧥"
    },
    {
        id: 4,
        name: "Green Sneakers",
        price: 89.99,
        description: "Eco-friendly green shoes",
        color: "#6bcf7f",
        emoji: "👟"
    },
    {
        id: 5,
        name: "Purple Hat",
        price: 39.99,
        description: "Royal purple baseball cap",
        color: "#764ba2",
        emoji: "🧢"
    },
    {
        id: 6,
        name: "Orange Scarf",
        price: 24.99,
        description: "Cozy orange wool scarf",
        color: "#ff9f43",
        emoji: "🧣"
    },
    {
        id: 7,
        name: "Pink Backpack",
        price: 69.99,
        description: "Stylish pink school backpack",
        color: "#f093fb",
        emoji: "🎒"
    },
    {
        id: 8,
        name: "Cyan Swimsuit",
        price: 44.99,
        description: "Bright cyan beach wear",
        color: "#00f2fe",
        emoji: "🩱"
    }
];

// Shopping cart
let cart = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    loadCart();
});

// Display all products
function displayProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image" style="background: linear-gradient(135deg, ${product.color} 0%, ${lightenColor(product.color)} 100%);">
                <span>${product.emoji}</span>
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-description">${product.description}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Lighten color function (for gradient effect)
function lightenColor(color) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = 40;
    const usePound = true;
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return (usePound ? "#" : "") + (0x1000000 + (R < 255 ? R : 255) * 0x10000 +
        (G < 255 ? G : 255) * 0x100 + (B < 255 ? B : 255))
        .toString(16).slice(1);
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCart();
    alert(`${product.name} added to cart!`);
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
}

// Update cart display
function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountElement = document.getElementById('cart-count');
    const cartTotalElement = document.getElementById('cart-total');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;

    // Update cart items display
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
        cartTotalElement.textContent = '0.00';
        return;
    }

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-details">
                <div class="cart-item-name">${item.emoji} ${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity} = $${itemTotal.toFixed(2)}</div>
            </div>
            <button class="remove-from-cart" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalElement.textContent = total.toFixed(2);
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    cartSidebar.classList.toggle('active');
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your purchase!\n\nTotal: $${total.toFixed(2)}\n\nYour order has been placed successfully!`);
    cart = [];
    saveCart();
    updateCart();
    toggleCart();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('colorshop-cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('colorshop-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    alert('Thank you for contacting ColorShop!\nWe will get back to you soon.');
    form.reset();
}
