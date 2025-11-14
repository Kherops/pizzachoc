// SIMPLIFIED MENU GENERATOR - Pizza Chic Pizza Choc
// Generates all menu categories dynamically

// Helper function to create a simple menu item (list format)
function createSimpleCard(item) {
    const outOfStockClass = item.outOfStock ? ' out-of-stock' : '';
    const itemData = JSON.stringify(item).replace(/"/g, '&quot;');
    return `
        <div class="menu-item${outOfStockClass}">
            <div class="menu-item-info">
                <h3 class="menu-item-name">
                    ${item.name}
                    ${item.badge ? `<span class="menu-item-badge">${item.badge}</span>` : ''}
                </h3>
                ${item.desc ? `<p class="menu-item-desc">${item.desc}</p>` : ''}
            </div>
            <div class="menu-item-price">${item.price}</div>
            ${!item.outOfStock ? `<button class="add-to-liste-btn" onclick='liste.addItem(${itemData})'>➕ Ajouter</button>` : ''}
        </div>
    `;
}

// Helper function to create a pizza item (list format with two sizes)
function createPizzaCard(pizza) {
    const hasSecondSize = pizza.p40 && pizza.p40 !== "";
    const pizza31 = {name: pizza.name + " (Ø31cm)", desc: pizza.desc, price: pizza.p31, badge: pizza.badge};
    const pizza40 = hasSecondSize ? {name: pizza.name + " (Ø40cm)", desc: pizza.desc, price: pizza.p40, badge: pizza.badge} : null;
    const itemData31 = JSON.stringify(pizza31).replace(/"/g, '&quot;');
    const itemData40 = pizza40 ? JSON.stringify(pizza40).replace(/"/g, '&quot;') : '';
    
    return `
        <div class="menu-item pizza-item">
            <div class="menu-item-info">
                <h3 class="menu-item-name">
                    ${pizza.name}
                    ${pizza.badge ? `<span class="menu-item-badge">${pizza.badge}</span>` : ''}
                </h3>
                <p class="menu-item-desc">${pizza.desc}</p>
            </div>
            <div class="menu-item-prices">
                <div class="pizza-price" onclick='liste.addItem(${itemData31})' style="cursor: pointer;" title="Ajouter Ø31cm à ma liste">
                    <span class="pizza-size-label">Ø31cm</span>
                    <span class="pizza-size-price">${pizza.p31}</span>
                </div>
                ${hasSecondSize ? `
                <div class="pizza-price" onclick='liste.addItem(${itemData40})' style="cursor: pointer;" title="Ajouter Ø40cm à ma liste">
                    <span class="pizza-size-label">Ø40cm</span>
                    <span class="pizza-size-price">${pizza.p40}</span>
                </div>
                ` : ''}
            </div>
        </div>
    `;
}

// Populate a category with items
function populateCategory(categoryId, items, cardGenerator) {
    const category = document.getElementById(`category-${categoryId}`);
    if (!category) return;
    
    let list = category.querySelector('.menu-list');
    if (!list) {
        list = document.createElement('div');
        list.className = 'menu-list';
        category.appendChild(list);
    }
    
    list.innerHTML = items.map(item => cardGenerator(item)).join('');
}

// Tab switching functionality
function initMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab');
    const categories = document.querySelectorAll('.menu-category');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const categoryId = tab.getAttribute('data-category');
            
            tabs.forEach(t => t.classList.remove('active'));
            categories.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            const targetCategory = document.getElementById(`category-${categoryId}`);
            if (targetCategory) {
                targetCategory.classList.add('active');
                // Lazy load category content if not already loaded
                loadCategoryContent(categoryId);
            }
        });
    });
}

// Lazy load category content
let loadedCategories = new Set(['pizzas']); // Pizzas loaded by default

function loadCategoryContent(categoryId) {
    if (loadedCategories.has(categoryId)) return;
    
    switch(categoryId) {
        case 'crepes':
            loadCrepesCategory();
            break;
        case 'salades':
            loadSaladesCategory();
            break;
        case 'burgers':
            loadBurgersCategory();
            break;
        case 'sandwichs':
            loadSandwichsCategory();
            break;
        case 'pates':
            loadPatesCategory();
            break;
        case 'texmex':
            loadTexMexCategory();
            break;
        case 'tacos':
            loadTacosCategory();
            break;
        case 'wraps':
            loadWrapsCategory();
            break;
        case 'desserts':
            loadDessertsCategory();
            break;
        case 'boissons':
            loadBoissonsCategory();
            break;
    }
    
    loadedCategories.add(categoryId);
}

// Category loaders (will be populated with actual data)
function loadCrepesCategory() {
    const category = document.getElementById('category-crepes');
    category.innerHTML = `
        <div class="menu-subsection">
            <h4 class="subsection-title">Crêpes Salées (Farine de Sarrasin)</h4>
            <div class="menu-list" id="crepes-salees-list"></div>
        </div>
        <div class="menu-subsection">
            <h4 class="subsection-title">Crêpes Sucrées (Farine de Froment)</h4>
            <div class="menu-list" id="crepes-sucrees-list"></div>
        </div>
    `;
    
    // Populate with data from menu-complete.js if available
    if (typeof COMPLETE_MENU !== 'undefined') {
        document.getElementById('crepes-salees-list').innerHTML = 
            COMPLETE_MENU.crepesSalees.map(item => createSimpleCard(item)).join('');
        document.getElementById('crepes-sucrees-list').innerHTML = 
            COMPLETE_MENU.crepesSucrees.map(item => createSimpleCard(item)).join('');
    }
}

function loadSaladesCategory() {
    const category = document.getElementById('category-salades');
    category.innerHTML = `
        <div class="category-subtitle">Les Chirashis selon Chic Choc</div>
        <div class="menu-list" id="salades-list"></div>
    `;
    
    if (typeof COMPLETE_MENU !== 'undefined') {
        document.getElementById('salades-list').innerHTML = 
            COMPLETE_MENU.salades.map(item => createSimpleCard(item)).join('');
    }
}

function loadBurgersCategory() {
    const category = document.getElementById('category-burgers');
    category.innerHTML = `<div class="menu-list" id="burgers-list"></div>`;
    
    if (typeof COMPLETE_MENU !== 'undefined') {
        document.getElementById('burgers-list').innerHTML = 
            COMPLETE_MENU.burgers.map(item => createSimpleCard(item)).join('');
    }
}

function loadSandwichsCategory() {
    const category = document.getElementById('category-sandwichs');
    category.innerHTML = `
        <div class="category-subtitle">Sauce au choix: mayo, ketchup, blanche, curry, samouraï, poivre, algérienne, tartare, moutarde, harissa, barbecue, brazil...</div>
        <div class="menu-subsection">
            <h4 class="subsection-title">Sandwichs Chauds</h4>
            <div class="menu-list" id="sandwichs-chauds-list"></div>
        </div>
        <div class="menu-subsection">
            <h4 class="subsection-title">Paninis</h4>
            <div class="menu-list" id="paninis-list"></div>
        </div>
        <div class="menu-subsection">
            <h4 class="subsection-title">Sandwichs Froids</h4>
            <div class="menu-list" id="sandwichs-froids-list"></div>
        </div>
    `;
    
    if (typeof COMPLETE_MENU !== 'undefined') {
        document.getElementById('sandwichs-chauds-list').innerHTML = 
            COMPLETE_MENU.sandwichsChauds.map(item => createSimpleCard(item)).join('');
        document.getElementById('paninis-list').innerHTML = 
            COMPLETE_MENU.paninis.map(item => createSimpleCard(item)).join('');
        document.getElementById('sandwichs-froids-list').innerHTML = 
            COMPLETE_MENU.sandwichsFroids.map(item => createSimpleCard(item)).join('');
    }
    console.log('Sandwichs category loaded');
}

function loadPatesCategory() {
    const category = document.getElementById('category-pates');
    category.innerHTML = `<div class="menu-list" id="pates-list"></div>`;
    console.log('Pâtes category loaded');
}

function loadTexMexCategory() {
    const category = document.getElementById('category-texmex');
    category.innerHTML = `<div class="menu-list" id="texmex-list"></div>`;
    console.log('Tex Mex category loaded');
}

function loadTacosCategory() {
    const category = document.getElementById('category-tacos');
    category.innerHTML = `
        <div class="category-subtitle">2 Viandes 12,50€ / 3 viandes 15,00€ / 4 viandes 18,00€</div>
        <div class="tacos-info">
            <div class="tacos-options">
                <h4>Choix de viandes:</h4>
                <p>Kebab, viande haché, nuggets, merguez, chorizo, tenders, cordon bleu, poulet, bacon, figatelli, lardon, francfort, montbelliard, oignon rings, stick mozzarella, cheesecake ball</p>
            </div>
            <div class="tacos-included">
                <h4>Inclus:</h4>
                <ul>
                    <li>Frites, oignons</li>
                    <li>Emmental ou Cheddar ou Mozza</li>
                    <li>Sauce fromagère Maison + 1 sauce au choix</li>
                </ul>
            </div>
        </div>
    `;
}

function loadWrapsCategory() {
    const category = document.getElementById('category-wraps');
    category.innerHTML = `<div class="menu-list" id="wraps-list"></div>`;
    
    if (typeof COMPLETE_MENU !== 'undefined') {
        document.getElementById('wraps-list').innerHTML = 
            COMPLETE_MENU.wraps.map(item => createSimpleCard(item)).join('');
    }
    console.log('Wraps category loaded');
}

function loadDessertsCategory() {
    const category = document.getElementById('category-desserts');
    category.innerHTML = `<div class="menu-list" id="desserts-list"></div>`;
    
    if (typeof COMPLETE_MENU !== 'undefined') {
        document.getElementById('desserts-list').innerHTML = 
            COMPLETE_MENU.desserts.map(item => createSimpleCard(item)).join('');
    }
    console.log('Desserts category loaded');
}

function loadBoissonsCategory() {
    const category = document.getElementById('category-boissons');
    category.innerHTML = `<div class="menu-list" id="boissons-list"></div>`;
    
    if (typeof COMPLETE_MENU !== 'undefined') {
        document.getElementById('boissons-list').innerHTML = 
            COMPLETE_MENU.boissons.map(item => createSimpleCard(item)).join('');
    }
    console.log('Boissons category loaded');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Load pizzas immediately
    if (typeof MENU_DATA !== 'undefined' && MENU_DATA.pizzas) {
        populateCategory('pizzas', MENU_DATA.pizzas, createPizzaCard);
        console.log('✅ Pizzas loaded:', MENU_DATA.pizzas.length, 'items');
    }
    
    // Initialize tab switching
    initMenuTabs();
    
    console.log('🍕 Menu system initialized');
});
