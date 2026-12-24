
let cart = [];

// =====================================
// 1. FETCH AND DISPLAY PRODUCTS
// =====================================

function fetchProducts() {
    fetch('/api/products')
        .then(res => {
            if (!res.ok) {
                throw new Error('Unable to fetch products');
            }
            return res.json();
        })
        .then(products => {
            const productList = document.getElementById('product-list');
            productList.innerHTML = '';

            products.forEach(product => {
                const div = document.createElement('div');

                // Product image
                const image = document.createElement('img');

                image.src = product.id === '1'
                    ? 'images/product1.jpg'
                    : 'images/product2.jpg';

                image.alt = product.name;
                image.className = 'product-image';

                // Product name
                const heading = document.createElement('h3');
                heading.textContent = product.name;

                // Product price
                const price = document.createElement('p');
                price.textContent = '₹' + product.price;

                // Add to cart button
                const button = document.createElement('button');
                button.textContent = 'Add to Cart';

                button.addEventListener('click', () => {
                    addToCart(product);
                });

                div.appendChild(image);
                div.appendChild(heading);
                div.appendChild(price);
                div.appendChild(button);

                productList.appendChild(div);
            });
        })
        .catch(error => {
            console.error(error);
            alert('Unable to load products. Please try again.');
        });
}

// =====================================
// 2. ADD PRODUCT TO CART
// =====================================

function addToCart(product) {

    const existingItem = cart.find(
        item => item.id === product.id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateCartDisplay();
}

// =====================================
// 3. INCREASE PRODUCT QUANTITY
// =====================================

function increaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    }

    updateCartDisplay();
}

// =====================================
// 4. DECREASE PRODUCT QUANTITY
// =====================================

function decreaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(
                product => product.id !== id
            );
        }
    }

    updateCartDisplay();
}

// =====================================
// 5. REMOVE PRODUCT FROM CART
// =====================================

function removeFromCart(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    updateCartDisplay();
}

// =====================================
// 6. UPDATE SHOPPING CART DISPLAY
// =====================================

function updateCartDisplay() {

    const cartElement = document.getElementById('cart');

    cartElement.innerHTML = '';

    let total = 0;

    cart.forEach(item => {

        const li = document.createElement('li');

        // Product name and price
        const name = document.createElement('span');

        name.textContent =
            `${item.name} - ₹${item.price}`;

        // Decrease button
        const decrease = document.createElement('button');

        decrease.textContent = '-';

        decrease.onclick = () => {
            decreaseQuantity(item.id);
        };

        // Quantity
        const quantity = document.createElement('span');

        quantity.textContent = ` ${item.quantity} `;

        // Increase button
        const increase = document.createElement('button');

        increase.textContent = '+';

        increase.onclick = () => {
            increaseQuantity(item.id);
        };

        // Remove button
        const remove = document.createElement('button');

        remove.textContent = 'Remove';

        remove.onclick = () => {
            removeFromCart(item.id);
        };

        li.append(
            name,
            document.createTextNode(' '),
            decrease,
            quantity,
            increase,
            document.createTextNode(' '),
            remove
        );

        cartElement.appendChild(li);

        // Calculate total
        total += item.price * item.quantity;
    });

    // Display total amount
    const totalElement = document.createElement('li');

    totalElement.textContent =
        `Total Amount: ₹${total}`;

    totalElement.style.fontWeight = 'bold';

    cartElement.appendChild(totalElement);
}

// =====================================
// 7. CHECKOUT AND PLACE ORDER
// =====================================

function checkout() {

    if (cart.length === 0) {

        alert('Your shopping cart is empty!');

        return;
    }

    fetch('/api/orders', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({

            items: cart.map(item => ({
                id: item.id,
                quantity: item.quantity
            }))

        })

    })

    .then(res => res.json().then(data => {

        if (!res.ok) {
            throw new Error(
                data.error || 'Order placement failed'
            );
        }

        return data;

    }))

    .then(data => {

        alert(
            `Order placed successfully!\n` +
            `Order ID: ${data.order.orderId}\n` +
            `Total: ₹${data.order.total}`
        );

        // Clear cart after successful checkout
        cart = [];

        updateCartDisplay();

    })

    .catch(error => {

        alert(error.message);

    });
}

// =====================================
// 8. INITIALIZE APPLICATION
// =====================================

fetchProducts();

updateCartDisplay();
