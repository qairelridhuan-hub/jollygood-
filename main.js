const menuData = [
    {
        category: "Light Eats",
        items: [
            { name: "Apple Cranberry Walnut Salad", desc: "Romaine salad, crisp apples, dried cranberries, feta cheese & hearty walnuts, drizzled with a sweet-tangy dressing.", price: "RM 17", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400" },
            { name: "Smoked Salmon Salad", desc: "Silky smoked salmon, creamy avocado & crisp mixed greens tossed with cherry tomatoes, capsicums, cucumbers and a zesty lime-dill vinaigrette.", price: "RM 19", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400" },
            { name: "Matcha Yogurt Bowl", desc: "Homemade Matcha Greek yogurt, topped with dragonfruit, bananas, cranberries, sweetened coconut, homemade granola, dark chocolate chip, drizzled with honey.", price: "RM 18", image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&q=80&w=400" },
            { name: "Tropical Paradise Yogurt Bowl", desc: "Vanilla Greek yogurt, topped with pineapple, mangoes, blueberries, homemade granola, sweetened coconut flakes and drizzled with honey.", price: "RM 15", image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&q=80&w=400" },
            { name: "Garlic Butter Croissant", desc: "Buttery flaky croissant, smothered with even more buttery garlicky goodness & sprinkled with parmesan cheese.", price: "RM 13", image: "https://images.unsplash.com/photo-1555507036-ab1d4075c6f5?auto=format&fit=crop&q=80&w=400" },
            { name: "Kaya Butter Croissant", desc: "A modern twist of the traditional hawker style kaya & butter toast!", price: "RM 13", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400" },
            { name: "Salted Egg Croissant", desc: "Buttery flaky croissant, served with a creamy & spicy salted egg sauce.", price: "RM 13", image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcb?auto=format&fit=crop&q=80&w=400" },
            { name: "Biscoff Croissant", desc: "Lotus biscoff spread, drizzled on a buttery flaky croissant topped with biscoff biscuits bits.", price: "RM 13", image: "https://images.unsplash.com/photo-1555507036-ab1d4075c6f5?auto=format&fit=crop&q=80&w=400" },
            { name: "Pepperoni Toast Pizza", desc: "Crispy toasted bread, smothered with our homemade pizza sauce, melted cheese and pepperoni slices.", price: "RM 15", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400" },
            { name: "Hawaiian Pizza Toast", desc: "Crispy toasted bread, smothered with our homemade pizza sauce, topped with pineapples, jalapeño & onions.", price: "RM 15", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400" },
            { name: "The Breakfast Dip", desc: "Soft boiled eggs, served in a bowl, accompanied by crispy, golden, buttery toast soldiers for dipping. Also comes with a side of homemade kaya & butter.", price: "RM 10", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=400" },
            { name: "Shakshuka", desc: "Served in a hot cast iron, a combination of spiced tomatoes, onions, garlic, capsicums & poached eggs. Comes with slices of toast.", price: "RM 19", image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&q=80&w=400" },
            { name: "Toast Platter", desc: "A duo of golden sourdough toasts: Creamy Garlic Butter Mushrooms & Creamy Avocado & Cherry Tomatoes. Served with side salad & cream cheese.", price: "RM 14", image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    {
        category: "Mains",
        items: [
            { name: "Chicky Avocado Delight", desc: "Buttery croissant generously filled with our creamy blend of avocado and shredded chicken, layered with crisp lettuce and juicy tomatoes.", price: "RM 26", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400" },
            { name: "Chicken & Waffles", desc: "Belgian waffles, topped with a crispy chicken fillet, sunny side up & crispy bacon & a side crispy parmesan potatoes.", price: "RM 26", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400" },
            { name: "Street Corn Chicken Rice Bowl", desc: "Grilled chicken on fluffy white rice, topped with smokey sweet corn, diced tomatoes, cilantro and red onions topped creamy lime greek yogurt & crumbled feta cheese.", price: "RM 25", image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=400" },
            { name: "Salmon Fried Rice", desc: "Fragrant Basmati spicy fried rice served with a seared salmon fillet, paired with a crunchy Asian Slaw & crispy popadom.", price: "RM 27", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=400" },
            { name: "Miss Jolly Breakfast Sandwich", desc: "Buttery croissant stuffed with creamy scrambled eggs, crispy beef bacon, sliced cheese and with our very own homemade jolly sauce.", price: "RM 22", image: "https://images.unsplash.com/photo-1550507992-eb63ffee0224?auto=format&fit=crop&q=80&w=400" },
            { name: "Mr Jolly Lunch Sandwich", desc: "Crispy fried chicken sandwich in a buttery parmesan croissant, smothered with our jolly sauce topped with romaine lettuce, onions.", price: "RM 25", image: "https://images.unsplash.com/photo-1626200927011-807e366fd25b?auto=format&fit=crop&q=80&w=400" },
            { name: "Rise & Shine", desc: "A hearty plate of sunny side up eggs, crispy beef bacon, black pepper chicken sausages, crispy potatoes, green apple salad, baked beans & mini croissants.", price: "RM 35", image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=400" },
            { name: "Seas The Day Pancakes", desc: "Two fluffy pancakes sit alongside a vibrant pile of smoked salmon, a dollop of herbed cream cheese and perfectly golden sunny side up eggs.", price: "RM 35", image: "https://images.unsplash.com/photo-1504113888839-1c8eb5023365?auto=format&fit=crop&q=80&w=400" },
            { name: "Pancake Habibi", desc: "Crispy Kunafa meets fluffy pancakes in a bold, flavour-packed stack layered with luscious pistachio cream & drizzled with rich homemade chocolate ganache.", price: "RM 26", image: "https://images.unsplash.com/photo-1528207776546-384cb1119b27?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    {
        category: "Smoothies",
        items: [
            { name: "Tropical Breeze", desc: "A refreshing blend of mango, pineapple, and coconut water, with a hint of lime for a tangy kick.", price: "RM 14", image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&q=80&w=400" },
            { name: "Peanut Butter Banana Dream", desc: "A creamy, indulgent mix of bananas, dates, peanut butter & oat milk, with a touch of honey.", price: "RM 15", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    {
        category: "Little Ones",
        items: [
            { name: "The Jolly Sprinkle", desc: "Two slices of soft bread-one covered with rainbow sprinkles and the other chocolate sprinkles.", price: "RM 12", image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&q=80&w=400" },
            { name: "Waffle Wiggles", desc: "Two pieces of soft Belgium waffles, topped with bananas & blueberries. Comes with maple syrup & four berry jam.", price: "RM 12", image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&q=80&w=400" },
            { name: "Little Big Breakfast", desc: "Fluffy scrambled eggs with warm mini croissants and soft baked beans on the side.", price: "RM 12", image: "https://images.unsplash.com/photo-1614913210411-bd388f72a722?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    {
        category: "Snacks",
        items: [
            { name: "Salt & Pepper Fries", desc: "Crispy, golden-brown fries seasoned with a simple yet irresistible blend of sea salt and freshly cracked black pepper.", price: "RM 9", image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=400" },
            { name: "Salted Egg Fries", desc: "Golden, crispy French fries served with a velvety side of salted egg sauce.", price: "RM 12", image: "https://images.unsplash.com/photo-1630431341973-02e1b662ce3b?auto=format&fit=crop&q=80&w=400" },
            { name: "Potato Wedges", desc: "Crispy, golden-brown potato wedges, perfectly fried for a satisfying munch!", price: "RM 11", image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=400" }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const tabsContainer = document.getElementById('category-tabs');
    const gridContainer = document.getElementById('menu-grid');
    
    // Render tabs
    menuData.forEach((categoryData, index) => {
        const btn = document.createElement('button');
        btn.className = `tab-btn ${index === 0 ? 'active' : ''}`;
        btn.textContent = categoryData.category;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCards(categoryData.items);
        });
        tabsContainer.appendChild(btn);
    });

    // Render initial category
    if (menuData.length > 0) {
        renderCards(menuData[0].items);
    }

    function renderCards(items) {
        // Fade out slightly before re-rendering for smooth transition
        gridContainer.style.opacity = '0';
        
        setTimeout(() => {
            gridContainer.innerHTML = '';
            items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'menu-card';
                card.innerHTML = `
                    <div class="card-image-wrapper">
                        <img src="${item.image}" alt="${item.name}" class="card-image">
                        <span class="price-badge">${item.price}</span>
                    </div>
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-desc">${item.desc}</p>
                `;
                gridContainer.appendChild(card);
            });
            gridContainer.style.opacity = '1';
        }, 300);
    }
    
    // Smooth fade transition definition
    gridContainer.style.transition = 'opacity 0.3s ease';
});
