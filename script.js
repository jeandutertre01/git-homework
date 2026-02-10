// Données produits enrichies
const products = [
    {
        id: 1,
        name: "Château Margaux 2015",
        price: 850,
        category: "rouge",
        region: "Bordeaux",
        year: 2015,
        description: "Un grand cru exceptionnel, aux notes de cassis et de truffe.",
        image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Saint-Émilion Grand Cru",
        price: 45,
        category: "rouge",
        region: "Bordeaux",
        year: 2018,
        description: "Robe grenat, nez fruité, bouche ample et structurée.",
        image: "https://images.unsplash.com/photo-1559563362-c667ba5f5480?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Chablis Premier Cru",
        price: 32,
        category: "blanc",
        region: "Bourgogne",
        year: 2020,
        description: "Minéral et frais, idéal avec des fruits de mer.",
        image: "https://images.unsplash.com/photo-1572569992856-11b0b5c90278?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Côtes du Rhône Rouge",
        price: 18,
        category: "rouge",
        region: "Rhône",
        year: 2021,
        description: "Vin de caractère, épicé et chaleureux.",
        image: "https://images.unsplash.com/photo-1557682260-96773eb01377?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Champagne Dom Pérignon",
        price: 220,
        category: "champagne",
        region: "Champagne",
        year: 2012,
        description: "L'excellence du champagne, bulles fines et élégantes.",
        image: "https://images.unsplash.com/photo-1594453396790-2802d2950558?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Sauternes Château d'Yquem",
        price: 390,
        category: "blanc",
        region: "Bordeaux",
        year: 2010,
        description: "Le roi des liquoreux, notes de miel et d'abricot.",
        image: "https://images.unsplash.com/photo-1568213816046-0ee1c4541e89?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
];

// État de l'application
let state = {
    cart: [],
    filter: 'all',
    sort: 'default'
};

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

function setupEventListeners() {
    // Filtres
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // UI Update
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Logic Update
            state.filter = e.target.dataset.filter;
            renderProducts();
        });
    });

    // Tri
    document.getElementById('price-sort').addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderProducts();
    });
}

function getFilteredAndSortedProducts() {
    let filtered = products;

    // Filtrage
    if (state.filter !== 'all') {
        filtered = products.filter(p => p.category === state.filter);
    }

    // Tri (copie pour ne pas muter l'original)
    let sorted = [...filtered];
    if (state.sort === 'asc') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (state.sort === 'desc') {
        sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
}

function renderProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    
    const productsDisplay = getFilteredAndSortedProducts();

    if (productsDisplay.length === 0) {
        container.innerHTML = '<p style="text-align:center;width:100%;">Aucun vin ne correspond à votre recherche.</p>';
        return;
    }

    productsDisplay.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image" style="background-image: url('${product.image}')"></div>
            <div class="product-info">
                <div class="product-meta">
                    <span>${product.region}</span>
                    <span>${product.year}</span>
                </div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-details">${product.description}</p>
                <div class="product-price">${product.price} €</div>
                <div class="product-action">
                    <button class="btn" onclick="addToCart(${product.id})">Ajouter au panier</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- Cart Logic ---

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        state.cart.push(product);
        saveCartToStorage();
        updateCartUI();
        showToast(`${product.name} ajouté au panier`, 'success');
        
        // Ouvrir le panier automatiquement pour montrer l'ajout
        const sidebar = document.getElementById('cart-sidebar');
        if (!sidebar.classList.contains('open')) {
            toggleCart();
        }
    }
}

function removeFromCart(index) {
    const removedItem = state.cart[index];
    state.cart.splice(index, 1);
    saveCartToStorage();
    updateCartUI();
    showToast(`${removedItem.name} retiré du panier`, 'error');
}

function updateCartUI() {
    // Count badge
    document.getElementById('cart-count').innerText = state.cart.length;
    
    // List items
    const cartList = document.getElementById('cart-items');
    cartList.innerHTML = '';
    
    let total = 0;
    
    if (state.cart.length === 0) {
        cartList.innerHTML = '<li style="text-align:center;padding:20px;color:#888;">Votre panier est vide</li>';
    } else {
        state.cart.forEach((item, index) => {
            total += item.price;
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">${item.price} €</span>
                </div>
                <button onclick="removeFromCart(${index})" style="color:red;border:none;background:none;cursor:pointer;font-size:1.2rem;">&times;</button>
            `;
            cartList.appendChild(li);
        });
    }
    
    document.getElementById('cart-total').innerText = total + ' €';
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

// --- Persistence ---

function saveCartToStorage() {
    localStorage.setItem('sorbonne_wine_cart', JSON.stringify(state.cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('sorbonne_wine_cart');
    if (saved) {
        state.cart = JSON.parse(saved);
    }
}

// --- Checkout Flow ---

function openCheckoutModal() {
    if (state.cart.length === 0) {
        showToast("Votre panier est vide !", "error");
        return;
    }
    toggleCart(); // Close sidebar
    document.getElementById('checkout-modal').classList.add('active');
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.remove('active');
}

function handleCheckout(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    // Simulation d'envoi API
    setTimeout(() => {
        closeCheckoutModal();
        state.cart = [];
        saveCartToStorage();
        updateCartUI();
        
        showToast(`Merci ${name}, votre commande est validée !`, 'success');
        
        // Reset form
        event.target.reset();
    }, 1000);
}

// --- UI Helpers ---

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;
    
    container.appendChild(toast);
    
    // Remove after animation (3s total)
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
