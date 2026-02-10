const products = [
    {
        id: 1,
        name: "Château Margaux 2015",
        price: 850,
        image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Saint-Émilion Grand Cru",
        price: 45,
        image: "https://images.unsplash.com/photo-1559563362-c667ba5f5480?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Chablis Premier Cru",
        price: 32,
        image: "https://images.unsplash.com/photo-1572569992856-11b0b5c90278?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Côtes du Rhône Rouge",
        price: 18,
        image: "https://images.unsplash.com/photo-1557682260-96773eb01377?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Champagne Dom Pérignon",
        price: 220,
        image: "https://images.unsplash.com/photo-1594453396790-2802d2950558?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Sauternes Château d'Yquem",
        price: 390,
        image: "https://images.unsplash.com/photo-1568213816046-0ee1c4541e89?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
];

let cart = [];

function init() {
    const container = document.getElementById('products-container');
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image" style="background-image: url('${product.image}')"></div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price} €</div>
                <div class="product-action">
                    <button class="btn" onclick="addToCart(${product.id})">Ajouter au panier</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartUI();
        alert(`${product.name} ajouté au panier !`);
    }
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    
    const cartList = document.getElementById('cart-items');
    cartList.innerHTML = '';
    
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name}</span>
            <span>${item.price} € <button onclick="removeFromCart(${index})" style="color:red;border:none;background:none;cursor:pointer;">&times;</button></span>
        `;
        cartList.appendChild(li);
    });
    
    document.getElementById('cart-total').innerText = total + ' €';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function checkout() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }
    alert(`Merci pour votre commande de ${document.getElementById('cart-total').innerText} ! \n(Simulation uniquement)`);
    cart = [];
    updateCartUI();
    toggleCart();
}

// Fermer la modal si on clique en dehors
window.onclick = function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Initialiser l'application
document.addEventListener('DOMContentLoaded', init);
