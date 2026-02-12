// JavaScript Logic for Luxe Essence E-Commerce Frontend
// This script handles product rendering, modal interactions, shopping cart management,
// scroll animations, parallax effects, and form submissions. All data is frontend-only.

document.addEventListener('DOMContentLoaded', () => {
    // Sample product data (hardcoded for demo; replace with API in production)
    const products = [
        {
            id: 1,
            name: 'Eternal Bloom',
            description: 'A floral masterpiece with notes of jasmine and rose.',
            price: 150,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            notes: { top: 'Bergamot', heart: 'Jasmine', base: 'Vanilla' },
            ingredients: 'Alcohol, Water, Fragrance Oils, Essential Extracts...',
            reviews: ['Exquisite!', 'Timeless scent.']
        },
        {
            id: 2,
            name: 'Midnight Velvet',
            description: 'A seductive blend of dark chocolate and musk.',
            price: 180,
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            notes: { top: 'Black Pepper', heart: 'Chocolate', base: 'Musk' },
            ingredients: 'Alcohol, Water, Fragrance Oils, Essential Extracts...',
            reviews: ['Addictive!', 'Perfect for evenings.']
        },
        // Add more products as needed
    ];

    // Initialize cart as an empty array
    let cart = [];

    // Render products dynamically into the products grid
    const productsGrid = document.getElementById('products-grid');
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-rating">${'★'.repeat(Math.floor(product.rating))}</div>
            <p>$${product.price}</p>
            <div class="product-buttons">
                <button class="view-details" data-id="${product.id}">View Details</button>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                <button class="buy-now" data-id="${product.id}">Buy Now</button>
            </div>
        `;
        productsGrid.appendChild(card);
    });

    // Modal functionality for product details
    const modal = document.getElementById('product-modal');
    const modalDetails = document.getElementById('modal-details');
    const closeModal = document.querySelector('.close-modal');

    // Event listener for viewing product details
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-details')) {
            const id = e.target.dataset.id;
            const product = products.find(p => p.id == id);
            modalDetails.innerHTML = `
                <img src="${product.image}" alt="${product.name}" style="width:100%; margin-bottom:1rem;">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p><strong>Price:</strong> $${product.price}</p>
                <p><strong>Fragrance Notes:</strong> Top: ${product.notes.top}, Heart: ${product.notes.heart}, Base: ${product.notes.base}</p>
                <p><strong>Ingredients:</strong> ${product.ingredients}</p>
                <p><strong>Reviews:</strong> ${product.reviews.join(', ')}</p>
            `;
            modal.style.display = 'flex';
        }
    });

    // Close modal on click
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Shopping cart functionality
    const cartToggle = document.getElementById('cart-toggle');
    const cartSection = document.getElementById('cart-section');
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // Toggle cart visibility
    cartToggle.addEventListener('click', () => {
        cartSection.classList.toggle('cart-hidden');
    });

    // Add to cart or buy now
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart') || e.target.classList.contains('buy-now')) {
            const id = e.target.dataset.id;
            const product = products.find(p => p.id == id);
            const existing = cart.find(item => item.id == id);
            if (existing) {
                existing.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }
            updateCart();
            if (e.target.classList.contains('buy-now')) {
                cartSection.classList.remove('cart-hidden'); // Show cart for buy now
            }
        }
    });

    // Update cart display
    function updateCart() {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.quantity;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <span>${item.name} (x${item.quantity})</span>
                <span>$${item.price * item.quantity}</span>
                <button class="remove-item" data-id="${item.id}">Remove</button>
            `;
            cartItems.appendChild(itemDiv);
        });
        cartTotal.textContent = total.toFixed(2);
    }

    // Remove item from cart
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-item')) {
            const id = e.target.dataset.id;
            cart = cart.filter(item => item.id != id);
            updateCart();
        }
    });

    // Scroll reveal animations using Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    // Apply to product cards, story text, and testimonials
    document.querySelectorAll('.product-card, .story-text, .testimonial').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Parallax effect for hero background
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroBg = document.getElementById('hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    });

    // Newsletter form submission (frontend-only alert)
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing to Luxe Essence!');
        // In production, send data to backend
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});