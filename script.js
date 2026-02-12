// Sample product data (expanded to 8 products)
const products = [
    {
        id: 1,
        name: "Floral Elegance",
        description: "A delicate blend of jasmine and rose.",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        notes: { top: "Bergamot", middle: "Jasmine", base: "Vanilla" },
        ingredients: "Alcohol, Water, Fragrance, etc.",
        rating: 5
    },
    {
        id: 2,
        name: "Woody Essence",
        description: "Earthy notes of sandalwood and cedar.",
        price: 135.00,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        notes: { top: "Citrus", middle: "Sandalwood", base: "Amber" },
        ingredients: "Alcohol, Water, Fragrance, etc.",
        rating: 4
    },
    {
        id: 3,
        name: "Citrus Breeze",
        description: "Fresh and invigorating lemon and orange.",
        price: 110.00,
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        notes: { top: "Lemon", middle: "Orange", base: "Patchouli" },
        ingredients: "Alcohol, Water, Fragrance, etc.",
        rating: 5
    },
    {
        id: 4,
        name: "Oriental Mystique",
        description: "Warm spices and exotic florals.",
        price: 145.00,
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        notes: { top: "Cinnamon", middle: "Rose", base: "Musk" },
        ingredients: "Alcohol, Water, Fragrance, etc.",
        rating: 4
    },
    {
        id: 5,
        name: "Fresh Aquatic",
        description: "Cool waves of sea and mint.",
        price: 125.00,
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        notes: { top: "Mint", middle: "Sea Salt", base: "Driftwood" },
        ingredients: "Alcohol, Water, Fragrance, etc.",
        rating: 5
    },
    {
        id: 6,
        name: "Vanilla Dream",
        description: "Sweet and comforting vanilla notes.",
        price: 130.00,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        notes: { top: "Vanilla", middle: "Caramel", base: "Tonka Bean" },
        ingredients: "Alcohol, Water, Fragrance, etc.",
        rating: 4
    },
    {
        id: 7,
        name: "Green Herbal",
        description: "Fresh herbs and green leaves.",
        price: 115.00,
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        notes: { top: "Basil", middle: "Green Tea", base: "Moss" },
        ingredients: "Alcohol, Water, Fragrance, etc.",
        rating: 5
    },
    {
        id: 8,
        name: "Spicy Amber",
        description: "Bold amber with a spicy kick.",
        price: 140.00,
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        notes: { top: "Ginger", middle: "Amber", base: "Sandalwood" },
        ingredients: "Alcohol, Water, Fragrance, etc.",
        rating: 4
    }
];

// Cart management (persisted in localStorage)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count in navigation
function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

// Render products in the collection grid
function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}</div>
            <button class="btn-primary" onclick="viewDetails(${product.id})">View Details</button>
            <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
            <button class="btn-primary" onclick="buyNow(${product.id})">Buy Now</button>
        </div>
    `).join('');
}

// View product details in modal
function viewDetails(id) {
    const product = products.find(p => p.id === id);
    const modal = document.getElementById('product-modal');
    const details = document.getElementById('modal-details');
    details.innerHTML = `
        <img src="${product.image}" alt="${product.name}" style="width: 100%; max-width: 300px; margin-bottom: 1rem;">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
        <p><strong>Rating:</strong> ${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}</p>
        <h4>Fragrance Notes</h4>
        <ul>
            <li><strong>Top:</strong> ${product.notes.top}</li>
            <li><strong>Middle:</strong> ${product.notes.middle}</li>
            <li><strong>Base:</strong> ${product.notes.base}</li>
        </ul>
        <p><strong>Ingredients:</strong> ${product.ingredients}</p>
        <button class="btn-primary" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
    `;
    modal.style.display = 'flex';
}

// Add item to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// Buy now (add to cart and open cart modal)
function buyNow(id) {
    addToCart(id);
    openCartModal();
}

// Render cart items in modal
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const total = document.getElementById('cart-total');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        total.textContent = '0.00';
        return;
    }
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover;">
            <div>
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                <button onclick="updateQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${index}, 1)">+</button>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        </div>
    `).join('');
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    total.textContent = totalPrice.toFixed(2);
}

// Update item quantity in cart
function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Open cart modal
function openCartModal() {
    renderCart();
    document.getElementById('cart-modal').style.display = 'flex';
}

// Close modal
function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => modal.style.display = 'none');
}

// Intersection Observer for scroll-based reveals
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();

    // Cart link click
    document.getElementById('cart-link').addEventListener('click', (e) => {
        e.preventDefault();
        openCartModal();
    });

    // Close modal on click outside or close button
    document.querySelectorAll('.close-modal').forEach(btn => btn.addEventListener('click', closeModal));
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
    });

    // Newsletter form submission
    document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing!');
        e.target.reset();
    });
});