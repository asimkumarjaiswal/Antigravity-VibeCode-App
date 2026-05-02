// --- Configuration ---
const API_BASE_URL = '';

// --- State Management ---
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    initIntersectionObserver();
    initChat();
    
    // Page specific initialization
    if (document.getElementById('product-list')) {
        fetchProducts();
    }
    
    if (document.getElementById('checkout-items')) {
        renderCheckout();
    }
    
    if (document.getElementById('contact-form')) {
        initContactForm();
    }
    
    if (document.getElementById('checkout-form')) {
        initCheckoutForm();
    }

    // Cart toggles
    document.getElementById('cart-btn').addEventListener('click', toggleCart);
    document.getElementById('close-cart').addEventListener('click', toggleCart);
    document.getElementById('cart-overlay').addEventListener('click', toggleCart);
});

// --- Intersection Observer (Fade-in Animations) ---
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
}

// --- Fetch Products ---
async function fetchProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const products = await response.json();
        
        const productList = document.getElementById('product-list');
        productList.innerHTML = '';
        
        products.forEach((product, index) => {
            const delay = index * 100;
            const card = document.createElement('div');
            card.className = 'product-card fade-in';
            card.style.transitionDelay = `${delay}ms`;
            
            card.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${product.image_url}" alt="${product.name}">
                </div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">$${product.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
                <button class="btn-add-cart" onclick='addToCart(${JSON.stringify(product).replace(/'/g, "&#39;")})'>Add to Cart</button>
            `;
            productList.appendChild(card);
        });
        
        // Re-init observer for new elements
        initIntersectionObserver();
    } catch (error) {
        console.error("Failed to fetch products:", error);
    }
}

// --- Cart Logic ---
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    toggleCart(true); // Open cart drawer
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const countElement = document.querySelector('.cart-count');
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (countElement) {
        countElement.textContent = totalCount;
    }
}

function toggleCart(forceOpen = false) {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    
    if (forceOpen === true || !drawer.classList.contains('open')) {
        drawer.classList.add('open');
        overlay.classList.add('show');
        renderCart();
    } else {
        drawer.classList.remove('open');
        overlay.classList.remove('show');
    }
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const totalElement = document.getElementById('cart-total-price');
    
    if (!container) return;
    
    container.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.image_url}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toLocaleString()} x ${item.quantity}</p>
                    <button onclick="removeFromCart(${item.id})" style="font-size: 0.8rem; text-decoration: underline; margin-top: 0.5rem;">Remove</button>
                </div>
            `;
            container.appendChild(el);
        });
    }
    
    if (totalElement) {
        totalElement.textContent = `$${total.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    if(document.getElementById('checkout-items')) {
        renderCheckout();
    }
}

// --- Checkout Logic ---
function renderCheckout() {
    const container = document.getElementById('checkout-items');
    const totalElement = document.getElementById('checkout-total');
    
    container.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <div class="cart-item-details" style="display: flex; justify-content: space-between; width: 100%;">
                <span>${item.name} (x${item.quantity})</span>
                <span>$${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `;
        container.appendChild(el);
    });
    
    totalElement.textContent = `$${total.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
}

function initCheckoutForm() {
    const form = document.getElementById('checkout-form');
    const btn = document.getElementById('checkout-btn');
    const msg = document.getElementById('checkout-message');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (cart.length === 0) {
            msg.textContent = "Your cart is empty.";
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        btn.textContent = "Processing...";
        btn.disabled = true;
        
        const payload = {
            items: cart,
            total_amount: total,
            customer_name: document.getElementById('name').value,
            customer_email: document.getElementById('email').value
        };
        
        try {
            const response = await fetch(`${API_BASE_URL}/process-payment`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            const data = await response.json();
            
            msg.textContent = data.message;
            msg.style.color = "var(--color-gold)";
            
            // Clear cart
            cart = [];
            saveCart();
            renderCheckout();
            
        } catch (error) {
            msg.textContent = "Payment failed. Please try again.";
            msg.style.color = "red";
        } finally {
            btn.textContent = "Place Order";
            btn.disabled = false;
        }
    });
}

// --- Contact Form Logic ---
function initContactForm() {
    const form = document.getElementById('contact-form');
    const msg = document.getElementById('contact-message');
    const btn = form.querySelector('button');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        btn.textContent = "Sending...";
        btn.disabled = true;
        
        const payload = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            inquiry_type: document.getElementById('inquiry_type').value,
            message: document.getElementById('message').value
        };
        
        try {
            const response = await fetch(`${API_BASE_URL}/contact-submit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            const data = await response.json();
            msg.textContent = data.message;
            form.reset();
            
        } catch (error) {
            msg.textContent = "Failed to send message. Please try again.";
        } finally {
            btn.textContent = "Send Inquiry";
            btn.disabled = false;
        }
    });
}

// --- AI Concierge Logic ---
function initChat() {
    const fab = document.getElementById('chat-fab');
    const window = document.getElementById('chat-window');
    const closeBtn = document.getElementById('close-chat');
    const sendBtn = document.getElementById('chat-send');
    const input = document.getElementById('chat-input');
    const body = document.getElementById('chat-body');
    
    if (!fab) return;
    
    fab.addEventListener('click', () => {
        window.classList.add('open');
        // Initial greeting if empty
        if (body.children.length === 0) {
            appendMessage("Welcome to FASHIONLAS. I am your personal AI Concierge. How may I assist you with your wardrobe today?", 'concierge');
        }
    });
    
    closeBtn.addEventListener('click', () => {
        window.classList.remove('open');
    });
    
    const sendMessage = async () => {
        const text = input.value.trim();
        if (!text) return;
        
        appendMessage(text, 'user');
        input.value = '';
        
        // Show typing indicator (optional, but nice)
        const typingId = "typing-" + Date.now();
        appendMessage("...", 'concierge', typingId);
        
        try {
            const response = await fetch(`${API_BASE_URL}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text })
            });
            const data = await response.json();
            
            // Remove typing indicator
            const typingEl = document.getElementById(typingId);
            if (typingEl) typingEl.remove();
            
            appendMessage(data.reply, 'concierge');
        } catch (e) {
            const typingEl = document.getElementById(typingId);
            if (typingEl) typingEl.remove();
            appendMessage("I apologize, I am currently unavailable. Please try again later.", 'concierge');
        }
    };
    
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

function appendMessage(text, sender, id = null) {
    const body = document.getElementById('chat-body');
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    if (id) msg.id = id;
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
}
