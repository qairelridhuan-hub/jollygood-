const menuData = [
    {
        category: "Light Eats",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=200",
        items: [
            { name: "Apple Cranberry Walnut Salad", desc: "Romaine salad, crisp apples, dried cranberries, feta cheese & hearty walnuts, drizzled with a sweet-tangy dressing.", price: "RM 17", priceNum: 17, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400" },
            { name: "Smoked Salmon Salad", desc: "Silky smoked salmon, creamy avocado & crisp mixed greens tossed with cherry tomatoes, capsicums, cucumbers and a zesty lime-dill vinaigrette.", price: "RM 19", priceNum: 19, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400" },
            { name: "Matcha Yogurt Bowl", desc: "Homemade Matcha Greek yogurt, topped with dragonfruit, bananas, cranberries, sweetened coconut, homemade granola, dark chocolate chip, drizzled with honey.", price: "RM 18", priceNum: 18, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&q=80&w=400" },
            { name: "Tropical Paradise Yogurt Bowl", desc: "Vanilla Greek yogurt, topped with pineapple, mangoes, blueberries, homemade granola, sweetened coconut flakes and drizzled with honey.", price: "RM 15", priceNum: 15, image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&q=80&w=400" },
            { name: "Garlic Butter Croissant", desc: "Buttery flaky croissant, smothered with even more buttery garlicky goodness & sprinkled with parmesan cheese.", price: "RM 13", priceNum: 13, image: "https://images.unsplash.com/photo-1555507036-ab1d4075c6f5?auto=format&fit=crop&q=80&w=400" },
            { name: "Kaya Butter Croissant", desc: "A modern twist of the traditional hawker style kaya & butter toast!", price: "RM 13", priceNum: 13, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400" },
            { name: "Salted Egg Croissant", desc: "Buttery flaky croissant, served with a creamy & spicy salted egg sauce.", price: "RM 13", priceNum: 13, image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcb?auto=format&fit=crop&q=80&w=400" },
            { name: "Biscoff Croissant", desc: "Lotus biscoff spread, drizzled on a buttery flaky croissant topped with biscoff biscuits bits.", price: "RM 13", priceNum: 13, image: "https://images.unsplash.com/photo-1555507036-ab1d4075c6f5?auto=format&fit=crop&q=80&w=400" },
            { name: "Pepperoni Toast Pizza", desc: "Crispy toasted bread, smothered with our homemade pizza sauce, melted cheese and pepperoni slices.", price: "RM 15", priceNum: 15, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400" },
            { name: "Hawaiian Pizza Toast", desc: "Crispy toasted bread, smothered with our homemade pizza sauce, topped with pineapples, jalapeño & onions.", price: "RM 15", priceNum: 15, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400" },
            { name: "The Breakfast Dip", desc: "Soft boiled eggs, served in a bowl, accompanied by crispy, golden, buttery toast soldiers for dipping.", price: "RM 10", priceNum: 10, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=400" },
            { name: "Shakshuka", desc: "Served in a hot cast iron, a combination of spiced tomatoes, onions, garlic, capsicums & poached eggs. Comes with slices of toast.", price: "RM 19", priceNum: 19, image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&q=80&w=400" },
            { name: "Toast Platter", desc: "A duo of golden sourdough toasts: Creamy Garlic Butter Mushrooms & Creamy Avocado & Cherry Tomatoes.", price: "RM 14", priceNum: 14, image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    {
        category: "Mains",
        image: "https://images.unsplash.com/photo-1550507992-eb63ffee0224?auto=format&fit=crop&q=80&w=200",
        items: [
            { name: "Chicky Avocado Delight", desc: "Buttery croissant generously filled with our creamy blend of avocado and shredded chicken, layered with crisp lettuce and juicy tomatoes.", price: "RM 26", priceNum: 26, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400" },
            { name: "Chicken & Waffles", desc: "Belgian waffles, topped with a crispy chicken fillet, sunny side up & crispy bacon & a side crispy parmesan potatoes.", price: "RM 26", priceNum: 26, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400" },
            { name: "Street Corn Chicken Rice Bowl", desc: "Grilled chicken on fluffy white rice, topped with smokey sweet corn, diced tomatoes, cilantro and red onions.", price: "RM 25", priceNum: 25, image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=400" },
            { name: "Salmon Fried Rice", desc: "Fragrant Basmati spicy fried rice served with a seared salmon fillet, paired with a crunchy Asian Slaw & crispy popadom.", price: "RM 27", priceNum: 27, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=400" },
            { name: "Miss Jolly Breakfast Sandwich", desc: "Buttery croissant stuffed with creamy scrambled eggs, crispy beef bacon, sliced cheese and with our very own homemade jolly sauce.", price: "RM 22", priceNum: 22, image: "https://images.unsplash.com/photo-1550507992-eb63ffee0224?auto=format&fit=crop&q=80&w=400" },
            { name: "Mr Jolly Lunch Sandwich", desc: "Crispy fried chicken sandwich in a buttery parmesan croissant, smothered with our jolly sauce topped with romaine lettuce, onions.", price: "RM 25", priceNum: 25, image: "https://images.unsplash.com/photo-1626200927011-807e366fd25b?auto=format&fit=crop&q=80&w=400" },
            { name: "Rise & Shine", desc: "A hearty plate of sunny side up eggs, crispy beef bacon, black pepper chicken sausages, crispy potatoes, green apple salad, baked beans & mini croissants.", price: "RM 35", priceNum: 35, image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=400" },
            { name: "Seas The Day Pancakes", desc: "Two fluffy pancakes sit alongside a vibrant pile of smoked salmon, a dollop of herbed cream cheese and perfectly golden sunny side up eggs.", price: "RM 35", priceNum: 35, image: "https://images.unsplash.com/photo-1504113888839-1c8eb5023365?auto=format&fit=crop&q=80&w=400" },
            { name: "Pancake Habibi", desc: "Crispy Kunafa meets fluffy pancakes in a bold, flavour-packed stack layered with luscious pistachio cream & drizzled with rich homemade chocolate ganache.", price: "RM 26", priceNum: 26, image: "https://images.unsplash.com/photo-1528207776546-384cb1119b27?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    {
        category: "Smoothies",
        image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&q=80&w=200",
        items: [
            { name: "Tropical Breeze", desc: "A refreshing blend of mango, pineapple, and coconut water, with a hint of lime for a tangy kick.", price: "RM 14", priceNum: 14, image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&q=80&w=400" },
            { name: "Peanut Butter Banana Dream", desc: "A creamy, indulgent mix of bananas, dates, peanut butter & oat milk, with a touch of honey.", price: "RM 15", priceNum: 15, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    {
        category: "Little Ones",
        image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&q=80&w=200",
        items: [
            { name: "The Jolly Sprinkle", desc: "Two slices of soft bread—one covered with rainbow sprinkles and the other chocolate sprinkles.", price: "RM 12", priceNum: 12, image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&q=80&w=400" },
            { name: "Waffle Wiggles", desc: "Two pieces of soft Belgium waffles, topped with bananas & blueberries. Comes with maple syrup & four berry jam.", price: "RM 12", priceNum: 12, image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&q=80&w=400" },
            { name: "Little Big Breakfast", desc: "Fluffy scrambled eggs with warm mini croissants and soft baked beans on the side.", price: "RM 12", priceNum: 12, image: "https://images.unsplash.com/photo-1614913210411-bd388f72a722?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    {
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=200",
        items: [
            { name: "Salt & Pepper Fries", desc: "Crispy, golden-brown fries seasoned with a simple yet irresistible blend of sea salt and freshly cracked black pepper.", price: "RM 9", priceNum: 9, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=400" },
            { name: "Salted Egg Fries", desc: "Golden, crispy French fries served with a velvety side of salted egg sauce.", price: "RM 12", priceNum: 12, image: "https://images.unsplash.com/photo-1630431341973-02e1b662ce3b?auto=format&fit=crop&q=80&w=400" },
            { name: "Potato Wedges", desc: "Crispy, golden-brown potato wedges, perfectly fried for a satisfying munch!", price: "RM 11", priceNum: 11, image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=400" }
        ]
    }
];

// Cart state
const cart = [];

document.addEventListener('DOMContentLoaded', () => {
    const categoriesRow = document.getElementById('categories-row');
    const menuGrid = document.getElementById('menu-grid');
    const sectionTitle = document.getElementById('section-title');

    // Render category chips
    menuData.forEach((cat, index) => {
        const chip = document.createElement('div');
        chip.className = `category-chip ${index === 0 ? 'active' : ''}`;
        chip.innerHTML = `
            <img src="${cat.image}" alt="${cat.category}">
            <span>${cat.category}</span>
        `;
        chip.addEventListener('click', () => {
            document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            sectionTitle.textContent = cat.category;
            renderCards(cat.items);
        });
        categoriesRow.appendChild(chip);
    });

    // Render initial cards
    sectionTitle.textContent = menuData[0].category;
    renderCards(menuData[0].items);

    function renderCards(items) {
        menuGrid.style.opacity = '0';
        setTimeout(() => {
            menuGrid.innerHTML = '';
            items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'menu-card';
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="card-img">
                    <div class="card-body">
                        <div class="card-name">${item.name}</div>
                        <div class="card-desc">${item.desc}</div>
                        <div class="card-footer">
                            <span class="card-price">${item.price}</span>
                            <button class="add-btn" title="Add to cart">+</button>
                        </div>
                    </div>
                `;
                card.querySelector('.add-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    addToCart(item);
                });
                menuGrid.appendChild(card);
            });
            menuGrid.style.opacity = '1';
        }, 200);
    }

    // Cart logic
    function addToCart(item) {
        const existing = cart.find(c => c.name === item.name);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ ...item, qty: 1 });
        }
        renderCart();
    }

    function removeFromCart(name) {
        const idx = cart.findIndex(c => c.name === name);
        if (idx !== -1) cart.splice(idx, 1);
        renderCart();
    }

    function renderCart() {
        const cartItems = document.getElementById('cart-items');
        const cartFooter = document.getElementById('cart-footer');
        const cartTotal = document.getElementById('cart-total-price');

        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Add items from the menu!</p>';
            cartFooter.style.display = 'none';
            return;
        }

        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            total += item.priceNum * item.qty;
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-qty">x${item.qty}</div>
                </div>
                <span class="cart-item-price">RM ${item.priceNum * item.qty}</span>
                <button class="cart-remove" title="Remove">✕</button>
            `;
            el.querySelector('.cart-remove').addEventListener('click', () => removeFromCart(item.name));
            cartItems.appendChild(el);
        });

        cartTotal.textContent = `RM ${total}`;
        cartFooter.style.display = 'block';
    }

    menuGrid.style.transition = 'opacity 0.2s ease';
});
