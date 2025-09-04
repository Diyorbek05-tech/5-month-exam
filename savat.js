// main.js - Asosiy sahifa uchun
document.addEventListener('DOMContentLoaded', function() {
    // Menu toggle functionality
    const btn = document.getElementById("menu-btn");
    const menu = document.getElementById("menu");

    if (btn && menu) {
        btn.addEventListener("click", () => {
            menu.classList.toggle("hidden");
            menu.classList.toggle("flex");
        });
    }

    // Shopping cart functionality
    const shopButton = document.getElementById("shopp");
    const likeButton = document.querySelector(".like-btn");
    
    // Add to cart button event listener
    if (shopButton) {
        shopButton.addEventListener("click", function() {
            const productCard = document.querySelector('[data-id="1"]');
            
            if (productCard) {
                const product = {
                    id: productCard.getAttribute('data-id'),
                    title: productCard.getAttribute('data-title'),
                    price: productCard.getAttribute('data-price'),
                    img: productCard.getAttribute('data-img'),
                    quantity: 1
                };

                // Savatdan mavjud mahsulotlarni olish
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                
                // Mahsulot allaqachon savatda borligini tekshirish
                const existingProductIndex = cart.findIndex(item => item.id === product.id);
                
                if (existingProductIndex > -1) {
                    // Agar mahsulot mavjud bo'lsa, miqdorini oshirish
                    cart[existingProductIndex].quantity += 1;
                } else {
                    // Yangi mahsulotni qo'shish
                    cart.push(product);
                }
                
                // Savatni localStorage ga saqlash
                localStorage.setItem('cart', JSON.stringify(cart));
                
                // Muvaffaqiyatli qo'shilganligi haqida xabar
                alert('Mahsulot savatga qo\'shildi!');
                
                // Optionally update cart count or redirect
                console.log('Cart updated:', cart);
            }
        });
    }

    // Like button functionality
    if (likeButton) {
        likeButton.addEventListener("click", function() {
            // Toggle heart icon
            if (this.classList.contains('fa-regular')) {
                this.classList.remove('fa-regular');
                this.classList.add('fa-solid');
                this.style.color = 'red';
            } else {
                this.classList.remove('fa-solid');
                this.classList.add('fa-regular');
                this.style.color = '';
            }
        });
    }
});

// savat.js - Savat sahifasi uchun
document.addEventListener('DOMContentLoaded', function() {
    const cartContainer = document.getElementById('shop_card');
    const totalElement = document.getElementById('total_shop');
    const sectionCard = document.getElementById('section_card');
    const emptyShop = document.getElementById('empty_shop');

    function loadCart() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        if (cart.length === 0) {
            showEmptyCart();
            return;
        }

        displayCartItems(cart);
    }

    function showEmptyCart() {
        if (sectionCard) sectionCard.style.display = 'none';
        if (emptyShop) emptyShop.classList.remove('hidden');
    }

    function displayCartItems(cart) {
        if (emptyShop) emptyShop.classList.add('hidden');
        if (sectionCard) sectionCard.style.display = 'flex';
        
        let cartHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = parseInt(item.price) * item.quantity;
            total += itemTotal;
            
            cartHTML += `
                <div class="flex p-[10px] py-[10px] gap-5 border-b border-b-gray-400 items-center">
                    <img src="${item.img}" alt="${item.title}" class="w-[80px] h-[80px] object-cover rounded">
                    <div class="flex-1">
                        <h4 class="text-[14px] font-semibold text-[#141821] mb-2">${item.title}</h4>
                        <p class="text-[16px] font-bold text-[#006BFF]">${formatPrice(item.price)} so'm</p>
                    </div>
                    <div class="flex items-center gap-3">
                        <button onclick="decreaseQuantity(${index})" class="bg-gray-200 w-8 h-8 rounded flex items-center justify-center">-</button>
                        <span class="text-[16px] font-semibold">${item.quantity}</span>
                        <button onclick="increaseQuantity(${index})" class="bg-gray-200 w-8 h-8 rounded flex items-center justify-center">+</button>
                    </div>
                    <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700 ml-4">
                        <i class="fa fa-trash"></i>
                    </button>
                </div>
            `;
        });

        if (cartContainer) {
            cartContainer.innerHTML = cartHTML;
        }

        if (totalElement) {
            totalElement.textContent = `${formatPrice(total)} so'm`;
        }

        // Update cart count display
        updateCartCount(cart);
    }

    function formatPrice(price) {
        return parseInt(price).toLocaleString('uz-UZ');
    }

    function updateCartCount(cart) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = totalItems;
        }
    }

    // Global functions for cart operations
    window.increaseQuantity = function(index) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart[index]) {
            cart[index].quantity += 1;
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
        }
    };

    window.decreaseQuantity = function(index) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart[index] && cart[index].quantity > 1) {
            cart[index].quantity -= 1;
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
        }
    };

    window.removeFromCart = function(index) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
    };

    // Initialize cart on page load
    loadCart();

    // Menu toggle for mobile
    const btn = document.getElementById("menu-btn");
    const menu = document.getElementById("menu");

    if (btn && menu) {
        btn.addEventListener("click", () => {
            menu.classList.toggle("hidden");
            menu.classList.toggle("flex");
        });
    }
});

// Utility function to clear entire cart
function clearCart() {
    localStorage.removeItem('cart');
    location.reload();
}