// ShopNaija Smart Ecommerce Functionality with Cart System

// ==================== PRODUCTS DATABASE ====================

const products = [
    { id: 1, name: "Premium Black Shirt", price: "₦13,500", image: "Assets/Men cloth/Black shirt.jpeg", images: ["Assets/Men cloth/Black shirt.jpeg", "Assets/Men cloth/Black shirt.jpeg", "Assets/Men cloth/Black shirt.jpeg", "Assets/Men cloth/Black shirt.jpeg"], category: "Fashion" },
    { id: 2, name: "Puma shirt & short", price: "₦18,900", image: "Assets/Men cloth/Puma Premium Shirt.jpeg", images: ["Assets/Men cloth/Puma Premium Shirt.jpeg", "Assets/Men cloth/Puma skyblue.jpeg", "Assets/Men cloth/Puma skyblue.jpeg", "Assets/Men cloth/Puma Premium Shirt.jpeg"], category: "Electronics" },
    { id: 3, name: "Designer T-Shirt", price: "₦8,500", image: "👕", images: ["👕", "🎨", "✂️", "🧵"], category: "Fashion" },
    { id: 4, name: "Smart Watch Pro", price: "₦42,000", image: "⌚", images: ["⌚", "📊", "🔔", "⚡"], category: "Electronics" },
    { id: 5, name: "Premium Skincare Set", price: "₦12,000", image: "🧴", images: ["🧴", "🧼", "🌿", "✨"], category: "Beauty" },
    { id: 6, name: "Studio Headphones", price: "₦35,500", image: "🎧", images: ["🎧", "🎵", "🔊", "💻"], category: "Electronics" },
    { id: 7, name: "Sports Sneakers", price: "₦19,500", image: "👟", images: ["👟", "🏃", "⚡", "🏆"], category: "Fashion" },
    { id: 8, name: "Premium Coffee Blend", price: "₦6,500", image: "🍫", images: ["🍫", "☕", "🌾", "😋"], category: "Food & Groceries" },
    { id: 9, name: "Business Laptop Bag", price: "₦22,000", image: "💼", images: ["💼", "👔", "📦", "🚀"], category: "Home & Garden" },
    { id: 10, name: "Gaming Controller", price: "₦15,000", image: "🎮", images: ["🎮", "🕹️", "👾", "🏅"], category: "Electronics" },
    { id: 11, name: "Fitness Dumbbell Set", price: "₦28,500", image: "🏋️", images: ["🏋️", "💪", "⚡", "🥇"], category: "Sports" },
    { id: 12, name: "Best Sellers Collection", price: "₦9,500", image: "📚", images: ["📚", "📖", "✍️", "⭐"], category: "Fashion" },
    { id: 13, name: "Organic Face Mask", price: "₦4,500", image: "💆", images: ["💆", "🧖", "✨", "🌿"], category: "Beauty" },
    { id: 14, name: "Bluetooth Speaker", price: "₦9,800", image: "🔊", images: ["🔊", "🎵", "📻", "🎶"], category: "Electronics" },
    { id: 15, name: "Winter Jacket", price: "₦34,500", image: "🧥", images: ["🧥", "❄️", "🎿", "💨"], category: "Fashion" },
    { id: 16, name: "Yoga Mat", price: "₦7,200", image: "🧘", images: ["🧘", "🕉️", "🌸", "😌"], category: "Sports" },
    { id: 17, name: "Organic Tea Set", price: "₦5,300", image: "🍵", images: ["🍵", "🫖", "🌿", "😊"], category: "Food & Groceries" },
    { id: 18, name: "Desk Lamp", price: "₦8,900", image: "💡", images: ["💡", "🔆", "💻", "📚"], category: "Home & Garden" },
    { id: 19, name: "Sunglasses", price: "₦11,500", image: "😎", images: ["😎", "🕶️", "☀️", "✨"], category: "Fashion" },
    { id: 20, name: "Portable Phone Charger", price: "₦6,800", image: "🔋", images: ["🔋", "⚡", "📱", "🔌"], category: "Electronics" },
    { id: 21, name: "Hair Care Kit", price: "₦13,500", image: "💇", images: ["💇", "💆", "✂️", "💇‍♀️"], category: "Beauty" },
    { id: 22, name: "Sports Water Bottle", price: "₦3,900", image: "🏃", images: ["🏃", "💧", "⚡", "🏆"], category: "Sports" },
    { id: 23, name: "Honey Jar", price: "₦2,800", image: "🍯", images: ["🍯", "🐝", "✨", "😋"], category: "Food & Groceries" },
    { id: 24, name: "Plant Pot", price: "₦4,200", image: "🪴", images: ["🪴", "🌱", "🌿", "🌳"], category: "Home & Garden" },
    { id: 25, name: "Running Shoes", price: "₦16,800", image: "👞", images: ["👞", "🏃", "⚡", "🎯"], category: "Fashion" },
    { id: 26, name: "Power Bank", price: "₦12,500", image: "⚡", images: ["⚡", "🔋", "📱", "💫"], category: "Electronics" },
    { id: 27, name: "Lip Balm Collection", price: "₦3,200", image: "💄", images: ["💄", "👄", "✨", "💅"], category: "Beauty" },
    { id: 28, name: "Tennis Racket", price: "₦21,000", image: "🎾", images: ["🎾", "🏆", "⚡", "🎯"], category: "Sports" },
    { id: 29, name: "Pasta Set", price: "₦1,800", image: "🍝", images: ["🍝", "🍴", "👨‍🍳", "😋"], category: "Food & Groceries" },
    { id: 30, name: "Picture Frame", price: "₦5,500", image: "🖼️", images: ["🖼️", "🎨", "✨", "🖌️"], category: "Home & Garden" }
];

// ==================== SHOPPING CART SYSTEM ====================

// Cart data structure
let cart = {
    items: [],
    loadFromStorage: function () {
        const saved = localStorage.getItem('shopnaija_cart');
        if (saved) {
            this.items = JSON.parse(saved);
        }
        updateCartDisplay();
    },
    saveToStorage: function () {
        localStorage.setItem('shopnaija_cart', JSON.stringify(this.items));
        updateCartDisplay();
    },
    addItem: function (product) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: parseFloat(product.price.replace(/[^\d.-]/g, '')),
                originalPrice: product.originalPrice ? parseFloat(product.originalPrice.replace(/[^\d.-]/g, '')) : null,
                quantity: 1,
                image: product.image
            });
        }

        this.saveToStorage();
        return true;
    },
    removeItem: function (productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToStorage();
    },
    updateQuantity: function (productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveToStorage();
            }
        }
    },
    getTotal: function () {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    getItemCount: function () {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    },
    clearCart: function () {
        this.items = [];
        this.saveToStorage();
    }
};

// Update cart display in header
function updateCartDisplay() {
    const cartBtn = document.getElementById('cartBtn');
    const count = cart.getItemCount();

    if (cartBtn) {
        if (count > 0) {
            cartBtn.innerHTML = `🛒 Cart (${count})`;
            cartBtn.style.position = 'relative';
        } else {
            cartBtn.innerHTML = '🛒 Cart';
        }
    }
}

// Show cart summary modal
function showCartModal() {
    const modalHTML = `
        <div id="cartModal" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        ">
            <div style="
                background: white;
                border-radius: 12px;
                width: 90%;
                max-width: 700px;
                max-height: 90vh;
                overflow-y: auto;
                padding: 2rem;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            ">
                <h2 style="color: #1e3a8a; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
                    Shopping Cart & Delivery
                    <button onclick="closeCartModal()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #6b7280;">×</button>
                </h2>
                
                <!-- Cart Items Section -->
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #059669; margin-bottom: 1rem; font-size: 1.1rem;">📦 Your Items</h3>
                    <div id="cartItems"></div>
                </div>
                
                <!-- Delivery Details Section -->
                <div style="
                    background: #f9fafb;
                    border-radius: 8px;
                    padding: 1.5rem;
                    margin-bottom: 2rem;
                    border: 2px solid #e5e7eb;
                ">
                    <h3 style="color: #059669; margin-bottom: 1rem; font-size: 1.1rem;">📍 Delivery Information</h3>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                        <div>
                            <label style="display: block; color: #374151; font-weight: 600; margin-bottom: 0.5rem; font-size: 0.9rem;">Full Name *</label>
                            <input type="text" id="recipientName" placeholder="Enter your name" style="
                                width: 100%;
                                padding: 0.75rem;
                                border: 1px solid #d1d5db;
                                border-radius: 6px;
                                font-size: 0.95rem;
                                box-sizing: border-box;
                            ">
                        </div>
                        <div>
                            <label style="display: block; color: #374151; font-weight: 600; margin-bottom: 0.5rem; font-size: 0.9rem;">Phone Number *</label>
                            <input type="tel" id="recipientPhone" placeholder="e.g. +234 801 234 5678" style="
                                width: 100%;
                                padding: 0.75rem;
                                border: 1px solid #d1d5db;
                                border-radius: 6px;
                                font-size: 0.95rem;
                                box-sizing: border-box;
                            ">
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; color: #374151; font-weight: 600; margin-bottom: 0.5rem; font-size: 0.9rem;">Delivery Address *</label>
                        <input type="text" id="recipientAddress" placeholder="Enter your street address" style="
                            width: 100%;
                            padding: 0.75rem;
                            border: 1px solid #d1d5db;
                            border-radius: 6px;
                            font-size: 0.95rem;
                            box-sizing: border-box;
                        ">
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem;">
                        <div>
                            <label style="display: block; color: #374151; font-weight: 600; margin-bottom: 0.5rem; font-size: 0.9rem;">City *</label>
                            <input type="text" id="recipientCity" placeholder="e.g. Lagos" style="
                                width: 100%;
                                padding: 0.75rem;
                                border: 1px solid #d1d5db;
                                border-radius: 6px;
                                font-size: 0.95rem;
                                box-sizing: border-box;
                            ">
                        </div>
                        <div>
                            <label style="display: block; color: #374151; font-weight: 600; margin-bottom: 0.5rem; font-size: 0.9rem;">State *</label>
                            <input type="text" id="recipientState" placeholder="e.g. Lagos State" style="
                                width: 100%;
                                padding: 0.75rem;
                                border: 1px solid #d1d5db;
                                border-radius: 6px;
                                font-size: 0.95rem;
                                box-sizing: border-box;
                            ">
                        </div>
                        <div>
                            <label style="display: block; color: #374151; font-weight: 600; margin-bottom: 0.5rem; font-size: 0.9rem;">Postal Code</label>
                            <input type="text" id="recipientPostal" placeholder="Optional" style="
                                width: 100%;
                                padding: 0.75rem;
                                border: 1px solid #d1d5db;
                                border-radius: 6px;
                                font-size: 0.95rem;
                                box-sizing: border-box;
                            ">
                        </div>
                    </div>
                </div>
                
                <div style="
                    margin-top: 2rem;
                    padding-top: 1.5rem;
                    border-top: 2px solid #e5e7eb;
                ">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 1rem; font-size: 1.2rem; font-weight: bold; color: #1e3a8a;">
                        <span>Total:</span>
                        <span id="cartTotal">₦0.00</span>
                    </div>
                    
                    <div style="display: flex; gap: 1rem;">
                        <button onclick="proceedToCheckout()" style="
                            flex: 1;
                            background: linear-gradient(135deg, #1e3a8a 0%, #059669 100%);
                            color: white;
                            padding: 1rem;
                            border: none;
                            border-radius: 8px;
                            font-weight: 600;
                            cursor: pointer;
                        ">Proceed to Checkout</button>
                        
                        <button onclick="cart.clearCart(); renderCartItems(); updateCartDisplay();" style="
                            flex: 1;
                            background: #f3f4f6;
                            color: #ef4444;
                            padding: 1rem;
                            border: none;
                            border-radius: 8px;
                            font-weight: 600;
                            cursor: pointer;
                        ">Clear Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Remove existing modal if any
    const existingModal = document.getElementById('cartModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Add new modal
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    renderCartItems();
}

// Render cart items in modal
function renderCartItems() {
    const cartItemsDiv = document.getElementById('cartItems');

    if (!cartItemsDiv) return;

    if (cart.items.length === 0) {
        cartItemsDiv.innerHTML = '<p style="color: #6b7280; text-align: center; padding: 2rem;">Your cart is empty</p>';
        const totalEl = document.getElementById('cartTotal');
        if (totalEl) {
            totalEl.textContent = '₦0.00';
        }
        return;
    }

    let html = '';

    cart.items.forEach(item => {
        // Sanitize item data
        const itemName = String(item.name).replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const itemPrice = parseFloat(item.price) || 0;
        const itemQuantity = parseInt(item.quantity) || 1;
        const itemImage = String(item.image || '📦').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        html += `
            <div style="
                display: flex;
                gap: 1rem;
                padding: 1rem;
                background: #f9fafb;
                border-radius: 8px;
                margin-bottom: 1rem;
                align-items: center;
            ">
                <div style="
                    width: 80px;
                    height: 80px;
                    background: linear-gradient(135deg, rgba(30, 58, 138, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%);
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 2rem;
                    flex-shrink: 0;
                ">
                    ${itemImage}
                </div>
                
                <div style="flex: 1;">
                    <h3 style="color: #1f2937; margin-bottom: 0.5rem; font-size: 1rem;">${itemName}</h3>
                    <p style="color: #6b7280; margin-bottom: 0.75rem;">₦${itemPrice.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    
                    <div style="display: flex; gap: 0.5rem; align-items: center;">
                        <button onclick="cart.updateQuantity(${item.id}, ${itemQuantity - 1}); renderCartItems(); updateCartDisplay();" style="
                            width: 30px;
                            height: 30px;
                            border: 1px solid #e5e7eb;
                            background: white;
                            border-radius: 4px;
                            cursor: pointer;
                            font-weight: bold;
                        ">−</button>
                        
                        <input type="number" value="${itemQuantity}" min="1" onchange="cart.updateQuantity(${item.id}, parseInt(this.value) || 1); renderCartItems(); updateCartDisplay();" style="
                            width: 40px;
                            text-align: center;
                            border: 1px solid #e5e7eb;
                            border-radius: 4px;
                            padding: 0.25rem;
                        ">
                        
                        <button onclick="cart.updateQuantity(${item.id}, ${itemQuantity + 1}); renderCartItems(); updateCartDisplay();" style="
                            width: 30px;
                            height: 30px;
                            border: 1px solid #e5e7eb;
                            background: white;
                            border-radius: 4px;
                            cursor: pointer;
                            font-weight: bold;
                        ">+</button>
                    </div>
                </div>
                
                <div style="text-align: right;">
                    <p style="color: #1e3a8a; font-weight: bold; margin-bottom: 0.5rem;">₦${(item.price * item.quantity).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    <button onclick="cart.removeItem(${item.id}); renderCartItems(); updateCartDisplay();" style="
                        background: none;
                        border: none;
                        color: #ef4444;
                        cursor: pointer;
                        font-weight: 600;
                        font-size: 0.9rem;
                    ">Remove</button>
                </div>
            </div>
        `;
    });

    cartItemsDiv.innerHTML = html;

    // Update total
    const total = cart.getTotal();
    const totalElement = document.getElementById('cartTotal');
    if (totalElement) {
        totalElement.textContent = '₦' + total.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
}

// Close cart modal
function closeCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.remove();
    }
}

// Confirmation Modal with Loader
function showConfirmationModal(name, phone, address, city, state, postal, total, whatsappURL) {
    const modalHTML = `
        <div id="confirmationModal" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.6);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 4000;
            animation: fadeIn 0.3s ease;
        ">
            <div style="
                background: white;
                border-radius: 15px;
                width: 90%;
                max-width: 500px;
                padding: 2rem;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
                text-align: center;
                animation: slideUp 0.3s ease;
            ">
                <div id="confirmationContent">
                    <!-- Order Details Section -->
                    <div style="margin-bottom: 2rem;">
                        <div style="
                            font-size: 3rem;
                            margin-bottom: 1rem;
                            animation: pulse 1s infinite;
                        ">✅</div>
                        
                        <h2 style="
                            color: #059669;
                            font-size: 1.8rem;
                            margin-bottom: 0.5rem;
                            font-weight: 700;
                        ">Order Confirmed!</h2>
                        
                        <p style="color: #6b7280; font-size: 0.95rem; margin-bottom: 2rem;">
                            Your order has been successfully processed
                        </p>

                        <!-- Customer Details -->
                        <div style="
                            background: #f9fafb;
                            border-radius: 8px;
                            padding: 1.5rem;
                            margin-bottom: 1.5rem;
                            text-align: left;
                        ">
                            <h3 style="
                                color: #1e3a8a;
                                font-size: 0.95rem;
                                font-weight: 600;
                                margin-bottom: 0.75rem;
                                border-bottom: 2px solid #e5e7eb;
                                padding-bottom: 0.5rem;
                            ">📦 Order Details</h3>
                            
                            <div style="font-size: 0.9rem; line-height: 1.8; color: #374151;">
                                <p><strong>Name:</strong> ${name}</p>
                                <p><strong>Phone:</strong> ${phone}</p>
                                <p><strong>Address:</strong> ${address}</p>
                                <p><strong>City:</strong> ${city}, ${state}</p>
                                <p><strong>Postal Code:</strong> ${postal}</p>
                                <p style="
                                    margin-top: 1rem;
                                    padding-top: 1rem;
                                    border-top: 1px solid #e5e7eb;
                                    font-weight: 700;
                                    color: #059669;
                                    font-size: 1.1rem;
                                "><strong>Total:</strong> ₦${parseFloat(total).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                            </div>
                        </div>
                    </div>

                    <button onclick="proceedToWhatsApp('${whatsappURL}')" style="
                        width: 100%;
                        background: linear-gradient(135deg, #1e3a8a 0%, #059669 100%);
                        color: white;
                        padding: 1rem;
                        border: none;
                        border-radius: 8px;
                        font-weight: 600;
                        font-size: 1rem;
                        cursor: pointer;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
                        Proceed to WhatsApp
                    </button>
                </div>

                <!-- Loader Section (Hidden Initially) -->
                <div id="loaderContent" style="display: none; text-align: center;">
                    <div style="
                        width: 60px;
                        height: 60px;
                        border: 4px solid #e5e7eb;
                        border-top: 4px solid #059669;
                        border-radius: 50%;
                        animation: spin 1s linear infinite;
                        margin: 0 auto 1.5rem;
                    "></div>
                    <h3 style="color: #1e3a8a; margin-bottom: 0.5rem; font-size: 1.3rem;">Processing Payment</h3>
                    <p style="color: #6b7280; font-size: 0.95rem;">Opening WhatsApp to complete your order...</p>
                </div>

                <style>
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                    @keyframes pulse {
                        0%, 100% { transform: scale(1); }
                        50% { transform: scale(1.1); }
                    }
                    @keyframes fadeIn {
                        from { opacity: 0; }
                        to { opacity: 1; }
                    }
                    @keyframes slideUp {
                        from {
                            transform: translateY(30px);
                            opacity: 0;
                        }
                        to {
                            transform: translateY(0);
                            opacity: 1;
                        }
                    }
                </style>
            </div>
        </div>
    `;

    // Remove existing modal if any
    const existingModal = document.getElementById('confirmationModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Add new modal
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Proceed to WhatsApp with loader
function proceedToWhatsApp(whatsappURL) {
    const confirmationContent = document.getElementById('confirmationContent');
    const loaderContent = document.getElementById('loaderContent');

    // Hide confirmation content and show loader
    confirmationContent.style.display = 'none';
    loaderContent.style.display = 'block';

    // Clear cart after successful checkout
    cart.clearCart();
    renderCartItems();
    updateCartDisplay();

    // Close cart modal
    closeCartModal();

    // Redirect to WhatsApp after 2 seconds
    setTimeout(() => {
        window.open(whatsappURL, '_blank');

        // Close confirmation modal
        const modal = document.getElementById('confirmationModal');
        if (modal) {
            modal.remove();
        }
    }, 2000);
}
function proceedToCheckout() {
    if (cart.items.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Get delivery details from form
    const recipientName = document.getElementById('recipientName')?.value.trim();
    const recipientPhone = document.getElementById('recipientPhone')?.value.trim();
    const recipientAddress = document.getElementById('recipientAddress')?.value.trim();
    const recipientCity = document.getElementById('recipientCity')?.value.trim();
    const recipientState = document.getElementById('recipientState')?.value.trim();
    const recipientPostal = document.getElementById('recipientPostal')?.value.trim() || 'N/A';

    // Validate required fields
    if (!recipientName) {
        alert('Please enter your full name');
        return;
    }
    if (!recipientPhone) {
        alert('Please enter your phone number');
        return;
    }
    if (!recipientAddress) {
        alert('Please enter your delivery address');
        return;
    }
    if (!recipientCity) {
        alert('Please enter your city');
        return;
    }
    if (!recipientState) {
        alert('Please enter your state');
        return;
    }

    // Prepare order data
    const total = cart.getTotal().toFixed(2);
    const orderData = {
        items: cart.items,
        total: parseFloat(total),
        delivery: {
            name: recipientName,
            phone: recipientPhone,
            address: recipientAddress,
            city: recipientCity,
            state: recipientState,
            postal: recipientPostal
        },
        orderDate: new Date().toISOString()
    };

    // Store order in localStorage for reference
    const orders = JSON.parse(localStorage.getItem('shopnaija_orders')) || [];
    orders.push(orderData);
    localStorage.setItem('shopnaija_orders', JSON.stringify(orders));

    // Build WhatsApp message with product details
    let whatsappMessage = `*🛍️ NEW ORDER FROM ZOMAX STORE*\n\n`;
    whatsappMessage += `*👤 Customer Details:*\n`;
    whatsappMessage += `Name: ${recipientName}\n`;
    whatsappMessage += `Phone: ${recipientPhone}\n\n`;

    whatsappMessage += `*📍 Delivery Address:*\n`;
    whatsappMessage += `${recipientAddress}\n`;
    whatsappMessage += `${recipientCity}, ${recipientState} ${recipientPostal}\n\n`;

    whatsappMessage += `*📦 Order Items:*\n`;
    cart.items.forEach((item, index) => {
        const itemTotal = (item.price * item.quantity).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        whatsappMessage += `${index + 1}. ${item.name}\n`;
        whatsappMessage += `   Price: ₦${item.price.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} x ${item.quantity}\n`;
        whatsappMessage += `   Subtotal: ₦${itemTotal}\n`;
        whatsappMessage += `   Product Image: ${item.image}\n\n`;
    });

    whatsappMessage += `*💰 Order Total:* ₦${parseFloat(total).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n`;
    whatsappMessage += `*📅 Order Date:* ${new Date().toLocaleDateString('en-NG')}\n`;
    whatsappMessage += `Thank you for shopping with Zomax! 🙏`;

    // Create WhatsApp link
    const whatsappNumber = '2349131557676';
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Show confirmation modal with loader
    showConfirmationModal(recipientName, recipientPhone, recipientAddress, recipientCity, recipientState, recipientPostal, total, whatsappURL);
}

// Category filtering
document.addEventListener('DOMContentLoaded', function () {
    // Load cart from storage
    cart.loadFromStorage();

    // Render initial products
    renderProducts('All Products');

    // Setup category filtering
    setupCategoryFiltering();

    // Setup shop now button
    setupShopNowButton();

    // Search functionality (both header and hero search bars)
    const searchBars = document.querySelectorAll('.search-bar, .hero-search-bar');
    searchBars.forEach(searchBar => {
        searchBar.addEventListener('input', function (e) {
            const query = e.target.value.trim().toLowerCase();
            if (query.length > 0) {
                console.log('Searching for:', query);
                // Future: Add product filtering here
            }
        });
    });

    // Hero search button functionality
    const heroSearchBtn = document.querySelector('.hero-search-container .btn-primary');
    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const searchInput = document.querySelector('.hero-search-bar');
            const query = searchInput.value.trim();
            if (query.length > 0) {
                console.log('Executing search for:', query);
                // Future: Execute search or filter products
            }
        });
    }

    // Cart button functionality - Show cart modal when clicked
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function (e) {
            e.preventDefault();
            showCartModal();
        });
    }

    // Product detail modal - click on product card to view details
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        // Product click handler - open detail view
        card.addEventListener('click', function (e) {
            // Don't open detail view if clicking the Add to Cart button
            if (e.target.classList.contains('product-btn')) {
                return;
            }
            const productId = this.getAttribute('data-product-id');
            if (productId) {
                const product = products.find(p => p.id === parseInt(productId));
                if (product) {
                    openProductModal(product);
                }
            }
        });

        // Product hover animation
        card.addEventListener('mouseenter', function () {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 10);
        });
    });

    // Newsletter subscription
    const subscribeBtn = document.querySelector('button[style*="white"]');
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', function () {
            const emailInput = this.previousElementSibling;
            if (!emailInput || emailInput.tagName !== 'INPUT') {
                console.error('Email input not found');
                return;
            }

            const email = emailInput.value.trim();

            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && emailRegex.test(email)) {
                const originalText = this.textContent;
                this.textContent = '✓ Subscribed!';

                setTimeout(() => {
                    this.textContent = originalText;
                    emailInput.value = '';
                }, 2000);

                console.log('Newsletter subscription processed');
            } else {
                alert('Please enter a valid email address');
            }
        });
    }

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ==================== HELPER FUNCTIONS ====================

// Smart trending detection (simulated)
function getTrendingProducts() {
    return [
        { id: 1, name: 'Premium Leather Bag', price: '₦25,500', trend: 'Rising' },
        { id: 2, name: 'Wireless Earbuds Pro', price: '₦18,900', trend: 'Hot' },
        { id: 3, name: 'Designer T-Shirt', price: '₦8,500', trend: 'Rising' }
    ];
}

// Performance analytics
function logEvent(eventName, eventData) {
    console.log(`Event: ${eventName}`, eventData);
    // In a real implementation, this would send data to analytics service
}

// Device detection
const isLargeScreen = window.innerWidth > 768;
const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

console.log('Device Detection:', {
    isLargeScreen,
    isMobileDevice,
    screenWidth: window.innerWidth,
    screenHeight: window.innerHeight
});

// Responsive adjustments
window.addEventListener('resize', function () {
    const newIsLargeScreen = window.innerWidth > 768;
    if (newIsLargeScreen !== isLargeScreen) {
        console.log('Screen size changed, triggering responsive update');
    }
});

// Enhanced search with suggestions
const searchSuggestions = [
    'Premium Leather Bag',
    'Wireless Earbuds Pro',
    'Designer T-Shirt',
    'Smart Watch Pro',
    'Premium Skincare Set',
    'Studio Headphones',
    'Premium Leather Bag',
    'Necklace',
    'Gold Watch',
    ' Leather Bag',
    'Sports Sneakers',
    'Premium Coffee Blend',
    'Business Laptop Bag',
    'Gaming Controller'
];

function getSearchSuggestions(query) {
    return searchSuggestions.filter(item =>
        item.toLowerCase().includes(query.toLowerCase())
    );
}

// ==================== PRODUCT DETAIL MODAL ====================

// Carousel state - tracks current product's image views
let currentProductCarousel = {
    product: null,
    currentImageIndex: 0,
    images: []
};

// Open product detail modal with carousel for multiple views
function openProductModal(product) {
    const modal = document.getElementById('productDetailModal');
    if (!modal) return;

    // Set carousel state with current product's images
    currentProductCarousel.product = product;
    currentProductCarousel.images = product.images || [product.image];
    currentProductCarousel.currentImageIndex = 0;

    // Update carousel indicators
    updateCarouselIndicators();
    updateProductDetail(product, 0);

    modal.classList.add('show');
}

// Update carousel indicators for product views
function updateCarouselIndicators() {
    const indicatorsContainer = document.getElementById('carouselIndicators');
    if (!indicatorsContainer) return;

    indicatorsContainer.innerHTML = '';
    currentProductCarousel.images.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.className = `carousel-indicator ${index === currentProductCarousel.currentImageIndex ? 'active' : ''}`;
        indicator.onclick = () => goToCarouselIndex(index);
        indicatorsContainer.appendChild(indicator);
    });
}

// Go to specific image view
function goToCarouselIndex(index) {
    if (index < 0 || index >= currentProductCarousel.images.length) return;
    currentProductCarousel.currentImageIndex = index;
    updateProductDetail(currentProductCarousel.product, index);
    updateCarouselIndicators();
}

// Next product image view
function nextProductImage() {
    const nextIndex = currentProductCarousel.currentImageIndex + 1;
    if (nextIndex < currentProductCarousel.images.length) {
        goToCarouselIndex(nextIndex);
    }
}

// Previous product image view
function prevProductImage() {
    const prevIndex = currentProductCarousel.currentImageIndex - 1;
    if (prevIndex >= 0) {
        goToCarouselIndex(prevIndex);
    }
}

// Update product detail display with specific image view
function updateProductDetail(product, imageIndex = 0) {
    const imageToShow = (product.images && product.images[imageIndex]) || product.image;
    const detailImageDiv = document.getElementById('detailImage');

    // Check if it's an actual image file path (starts with Assets/)
    if (typeof imageToShow === 'string' && imageToShow.startsWith('Assets/')) {
        detailImageDiv.innerHTML = `<img src="${imageToShow}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">`;
    } else {
        // It's an emoji
        detailImageDiv.innerHTML = `<span style="font-size: 8rem;">${imageToShow}</span>`;
    }

    document.getElementById('detailName').textContent = product.name;
    document.getElementById('detailPrice').textContent = product.price;
    document.getElementById('detailDesc').textContent = `Premium quality ${product.name.toLowerCase()} with excellent features and reliable performance.`;

    // Hide badge and rating
    const badge = document.getElementById('detailBadge');
    const rating = document.getElementById('detailRating');
    if (badge) badge.style.display = 'none';
    if (rating) rating.style.display = 'none';

    document.getElementById('detailAddCart').onclick = () => addFromDetail(product);
}

// Add from detail modal
function addFromDetail(product) {
    if (cart.addItem(product)) {
        console.log(`✓ ${product.name} added to cart!`);
        closeProductModal();
    }
}

// Close product modal
function closeProductModal() {
    const modal = document.getElementById('productDetailModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// ==================== PRODUCT RENDERING ====================

// Render products to the page
function renderProducts(filter = 'All Products') {
    // Get all product grids (simpler selector)
    const allGrids = document.querySelectorAll('.products-grid');

    console.log('Looking for product grids...', { gridsFound: allGrids.length, allGrids });

    if (allGrids.length < 2) {
        console.error(`Expected 2 grids, found ${allGrids.length}. Retrying in 200ms...`);
        setTimeout(() => renderProducts(filter), 200);
        return;
    }

    const trendingGrid = allGrids[0];
    const bestSellersGrid = allGrids[1];

    console.log('Rendering products...', { filter, productsCount: products.length });

    // Clear existing products
    trendingGrid.innerHTML = '';
    bestSellersGrid.innerHTML = '';

    // Filter products
    const filteredProducts = filter === 'All Products'
        ? products
        : products.filter(p => p.category === filter);

    console.log(`Filtered products: ${filteredProducts.length} (filter: ${filter})`);

    // Split into trending and best sellers
    const trendingProducts = filteredProducts.slice(0, 6);
    const bestSellersProducts = filteredProducts.slice(6);

    console.log(`Rendering: ${trendingProducts.length} trending, ${bestSellersProducts.length} best sellers`);

    // Render trending products
    trendingProducts.forEach(product => {
        const imageHTML = typeof product.image === 'string' && product.image.startsWith('Assets/')
            ? `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">`
            : `<span style="font-size: 5rem;">${product.image}</span>`;
        const productHTML = `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    ${imageHTML}
                </div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">${product.price}</div>
                    <button class="product-btn" onclick="addToCartFromGrid(event, ${product.id}, '${product.name}', '${product.price}', '${product.image}')">Add to Cart</button>
                </div>
            </div>
        `;
        trendingGrid.insertAdjacentHTML('beforeend', productHTML);
    });

    // Render best sellers products
    bestSellersProducts.forEach(product => {
        const imageHTML = typeof product.image === 'string' && product.image.startsWith('Assets/')
            ? `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">`
            : `<span style="font-size: 5rem;">${product.image}</span>`;
        const productHTML = `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    ${imageHTML}
                </div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">${product.price}</div>
                    <button class="product-btn" onclick="addToCartFromGrid(event, ${product.id}, '${product.name}', '${product.price}', '${product.image}')">Add to Cart</button>
                </div>
            </div>
        `;
        bestSellersGrid.insertAdjacentHTML('beforeend', productHTML);
    });

    console.log('✓ Products rendered successfully!');

    // Re-attach event listeners
    attachProductCardListeners();
}

// Attach click listeners to product cards
function attachProductCardListeners() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', function (e) {
            if (e.target.closest('.product-btn')) return; // Don't trigger on button click
            const productId = this.getAttribute('data-product-id');
            const product = products.find(p => p.id === parseInt(productId));
            if (product) {
                openProductModal(product);
            }
        });
    });
}

// Add to cart from grid
function addToCartFromGrid(event, id, name, price, image) {
    const product = {
        id: id,
        name: name,
        price: price,
        image: image,
        originalPrice: null
    };

    if (cart.addItem(product)) {
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = '✅ Added';
        button.style.background = '#059669';
        button.style.color = 'white';
        button.disabled = true;

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.style.color = '';
            button.disabled = false;
        }, 1500);

        console.log(`✓ ${name} added to cart!`);
    }
}

// Category filtering
function setupCategoryFiltering() {
    const categoryTags = document.querySelectorAll('.category-tag');

    categoryTags.forEach(tag => {
        tag.addEventListener('click', function () {
            // Remove active class from all tags
            categoryTags.forEach(t => t.classList.remove('active'));

            // Add active class to clicked tag
            this.classList.add('active');

            // Get category and render products
            const category = this.textContent.trim();
            renderProducts(category);

            // Scroll to products
            const trendingSection = document.getElementById('trending');
            if (trendingSection) {
                trendingSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Shop Now button
function setupShopNowButton() {
    const shopNowBtn = document.querySelector('.hero .btn-primary');
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const trendingSection = document.getElementById('trending');
            if (trendingSection) {
                trendingSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// Close modal when clicking outside
document.addEventListener('click', function (e) {
    const modal = document.getElementById('productDetailModal');
    if (e.target === modal) {
        closeProductModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// Initialize app
console.log('%cShopNaija Ecommerce Platform Loaded Successfully! 🛍️', 'color: #059669; font-size: 16px; font-weight: bold;');
console.log('%cCart System Active - Ready for Shopping!', 'color: #1e3a8a; font-size: 14px; font-weight: bold;');
console.log('%c✓ Products Database Loaded', 'color: #059669; font-size: 12px; font-weight: bold;');

// Fallback initialization if DOMContentLoaded already fired
if (document.readyState === 'loading') {
    console.log('DOM still loading...');
} else {
    console.log('DOM already loaded, initializing now...');
    setTimeout(() => {
        cart.loadFromStorage();
        renderProducts('All Products');
        setupCategoryFiltering();
        setupShopNowButton();
    }, 100);
}
