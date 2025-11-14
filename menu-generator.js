// Menu Generator for Pizza Chic Pizza Choc
// This file populates all menu categories dynamically

// ===========================
// MENU DATA
// ===========================

const MENU_DATA = {
    pizzas: [
        { name: "Marguerite", desc: "Tomate, cantal, olives, origan", p31: "12,60€", p40: "18,90€", badge: "Classique" },
        { name: "Napolitaine", desc: "Tomate, cantal, anchois, olives, origan", p31: "13,90€", p40: "20,80€" },
        { name: "Poivron", desc: "Tomate, cantal, champignons, poivrons, origan", p31: "13,90€", p40: "20,80€" },
        { name: "Junior", desc: "Emmental, crème, jambon, origan", p31: "13,90€", p40: "20,80€" },
        { name: "Sicilienne", desc: "Tomate, cantal, câpres, anchois, olives, origan", p31: "14,50€", p40: "21,50€" },
        { name: "Calzone ou Calzone Viande", desc: "Tomate, cantal, champignons, jambon ou viande hachée, oeuf, origan", p31: "15,90€", p40: "", badge: "Spécial" },
        { name: "Calzone Fromage", desc: "Crème, cantal, mozza, roquefort, chèvre, reblochon, raclette, brebis corse, oignons frais, origan", p31: "15,90€", p40: "", badge: "Fromage" },
        { name: "Calzone Poulet", desc: "Crème fraîche, poulet, mozza, champignons, origan", p31: "15,90€", p40: "" },
        { name: "Calzone Légumes", desc: "Tomate, aubergines, oignons cuits, mozza, raclette, tomates fraîches, pistou, origan", p31: "15,90€", p40: "", badge: "Végé" },
        { name: "Reine", desc: "Tomate, cantal, jambon, champignons, origan", p31: "14,90€", p40: "22,00€", badge: "Populaire" },
        { name: "Chorizo", desc: "Tomate, cantal, chorizo, origan", p31: "14,50€", p40: "21,50€" },
        { name: "Mozza", desc: "Tomate, mozza, tomates fraîches, basilic, origan", p31: "14,50€", p40: "21,50€" },
        { name: "Mareva", desc: "Tomate, mozza, aubergine, pistou, origan", p31: "14,90€", p40: "22,00€" },
        { name: "Victoria", desc: "Tomate, mozza, jambon, olives, origan", p31: "14,90€", p40: "22,00€" },
        { name: "Végétarienne", desc: "Tomate, cantal, champignons, artichauts, poivrons, aubergines, origan", p31: "15,50€", p40: "23,00€", badge: "Végé" },
        { name: "Campagnarde", desc: "Tomate, cantal, champignons, lardons, crème, olives, origan", p31: "15,50€", p40: "23,00€" },
        { name: "Spéciale", desc: "Tomate, cantal, champignons, jambon, oeuf, crème, olives, origan", p31: "15,50€", p40: "23,00€" },
        { name: "4 Saisons", desc: "Tomate, cantal, champignons, jambon, artichauts, poivrons, olives, origan", p31: "15,50€", p40: "23,00€" },
        { name: "Bayonne", desc: "Tomate, cantal, jambon cru, chèvre, origan", p31: "15,50€", p40: "23,00€" },
        { name: "4 Fromages", desc: "Tomate, cantal, mozza, roquefort, chèvre, crème, origan", p31: "15,50€", p40: "23,00€", badge: "Fromage" },
        { name: "Merguez", desc: "Tomate, cantal, merguez, poivrons, oignons, origan", p31: "15,50€", p40: "23,00€" },
        { name: "Thon", desc: "Tomate, cantal, thon, olives, origan", p31: "15,50€", p40: "23,00€" },
        { name: "Pescador", desc: "Tomate, cantal, cocktail de fruits de Mer, persillade, origan", p31: "15,50€", p40: "23,00€" },
        { name: "Chichoumeille", desc: "Tomate, cantal, oignons cuits, tomate fraîche, aubergine, pistou, origan", p31: "16,00€", p40: "24,00€" },
        { name: "Mr Seguin", desc: "Tomate, cantal, lardons, champignons, chèvre, olives, origan", p31: "15,50€", p40: "23,00€" },
        { name: "Gourmande", desc: "Tomate, mozza, champignons, viande hachée, poivrons, crème, basilic, origan", p31: "16,00€", p40: "24,00€" },
        { name: "La Capitaine", desc: "Tomate, cantal, champignons, viande hachée, oignons cuits, origan", p31: "16,00€", p40: "24,00€" },
        { name: "La Chic", desc: "Tomate, cantal, poulet, oignons, poivrons, crème, origan", p31: "16,00€", p40: "24,00€", badge: "Chic" },
        { name: "Suédoise", desc: "Tomate, cantal, saumon fumé, crème, origan", p31: "17,00€", p40: "25,00€" },
        { name: "Cannibale", desc: "Tomate, cantal, champignons, viande hachée, oeuf, crème, origan", p31: "16,00€", p40: "24,00€" },
        { name: "Tartiflette", desc: "Tomate, cantal, lardons, saucisse fumée, oignons, pommes de terre, reblochon, crème, origan", p31: "16,50€", p40: "24,50€" },
        { name: "Hawaienne", desc: "Cantal, crème, poulet curry, ananas, oignons cuits, origan", p31: "16,00€", p40: "24,00€" },
        { name: "Raclette", desc: "Tomate, raclette, cantal, jambon, lardons, bacon, saucisse fumée, oeuf, pommes de terre, origan", p31: "17,00€", p40: "25,00€" },
        { name: "7 Fromages", desc: "Tomate, cantal, mozza, chèvre, reblochon, roquefort, raclette, brebis corse, origan", p31: "17,00€", p40: "25,00€", badge: "Fromage" },
        { name: "La Choc", desc: "Tomate, jambon, viande hachée, poulet, merguez, chorizo, cantal, origan", p31: "16,50€", p40: "24,50€", badge: "Choc" },
        { name: "Kebab (Hallal)", desc: "Tomate, cantal, lamelles Kebab, oignons, origan", p31: "16,50€", p40: "24,50€" },
        { name: "Nissart", desc: "Tomate, emmental, thon, anchois, tomate fraîche, olives, origan", p31: "16,50€", p40: "24,50€" },
        { name: "Américaine Viande ou Poulet", desc: "Tomate, cantal, viande hachée ou poulet, tomate fraîche, oignons, cheddar, frites, origan", p31: "16,50€", p40: "24,50€" },
        { name: "Crazy Hot Dog", desc: "Crème, Emmental, Saucisses de Francfort, oignons cuits, frites, origan", p31: "16,50€", p40: "24,50€" },
        { name: "Américaine Fromage", desc: "Tomate, cantal, reblochon, crème, oignons, frites, origan", p31: "16,50€", p40: "24,50€" },
        { name: "Américaine Merguez ou Chorizo", desc: "Tomate, sauce barbecue, cantal, merguez ou chorizo, oignons, tomate, cheddar, frites, origan", p31: "16,50€", p40: "24,50€" },
        { name: "Corsica", desc: "Tomate, cantal, fromage de brebis Corse, figateli, origan", p31: "16,50€", p40: "24,50€" },
        { name: "L'Océane", desc: "Cantal, crème, noix de St Jacques, queues d'écrevisses, pesto, origan", p31: "19,00€", p40: "28,00€", badge: "Premium" },
        { name: "Sofia", desc: "Sauce Tomate, Emmental, Chèvre, Pignons, Miel Bio, Origan", p31: "15,50€", p40: "23,00€" },
        { name: "Flammechic", desc: "Crème Fraîche, Lardons, Oignons, Emmental, Origan", p31: "15,50€", p40: "23,00€" },
        { name: "Alpine", desc: "Crème, Emmental, Viande des Grisons, Origan", p31: "16,00€", p40: "24,00€" },
        { name: "Fanny", desc: "Sauce Tomate, Mozzarella, Aubergine, Courgette, Chèvre, Pistou, Origan", p31: "17,00€", p40: "25,00€", badge: "Végé" },
        { name: "Juliana", desc: "Crème, Mozzarella, Lardons, Poulet, Chèvre, Origan", p31: "16,50€", p40: "24,50€" },
        { name: "Lila", desc: "Sauce Tomate, Sauce Algérienne, Mozzarella, Merguez, Poulet, Oignon, Origan", p31: "16,50€", p40: "24,50€" },
        { name: "50/50", desc: "Deux pizzas en une au choix", p31: "18,00€", p40: "27,00€", badge: "Spécial" },
        { name: "Gargantua", desc: "Crème, Viande Hachée, œuf, Mozzarella, câpres, poivrons, oignon, Cheddar, Frites, Origan", p31: "17,00€", p40: "25,00€" },
        { name: "Alba", desc: "Crème, Tartufata, Mozzarella, Jambon Blanc, Champignon, Burratina à la truffe d'été, Origan", p31: "20,00€", p40: "30,00€", badge: "Premium" },
        { name: "Piémontaise", desc: "Crème, Tartufata, Mozzarella, Aubergine, Champignon, Burratina à la truffe d'été, Pistou, Origan", p31: "20,00€", p40: "30,00€", badge: "Premium" },
        { name: "Diable", desc: "Sauce tomate, Cantal, Chorizo, Poivron, Chèvre, Poivre, Olives, Origan", p31: "16,00€", p40: "24,00€", badge: "Épicé" },
        { name: "Brazil", desc: "Crème, Sauce Brazil, Mozzarella, Poulet, Chorizo, Maïs, Poivron, Origan", p31: "16,00€", p40: "24,00€" }
    ]
};

// ===========================
// CARD GENERATORS
// ===========================

function createPizzaCard(pizza) {
    const hasSecondSize = pizza.p40 && pizza.p40 !== "";
    
    return `
        <div class="menu-card pizza-card">
            <div class="menu-card-image">
                <img src="assets/pizza-placeholder.svg" alt="${pizza.name}">
                ${pizza.badge ? `<div class="menu-card-badge">${pizza.badge}</div>` : ''}
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${pizza.name}</h3>
                <p class="menu-card-description">${pizza.desc}</p>
                <div class="pizza-sizes">
                    <div class="pizza-size">
                        <span class="pizza-size-label">Ø31cm</span>
                        <span class="pizza-size-price">${pizza.p31}</span>
                    </div>
                    ${hasSecondSize ? `
                    <div class="pizza-size">
                        <span class="pizza-size-label">Ø40cm</span>
                        <span class="pizza-size-price">${pizza.p40}</span>
                    </div>
                    ` : ''}
                </div>
                <button class="menu-card-btn">Ajouter</button>
            </div>
        </div>
    `;
}

// ===========================
// POPULATE MENU
// ===========================

function populateMenu() {
    // Populate Pizzas
    const pizzasGrid = document.getElementById('pizzas-grid');
    if (pizzasGrid) {
        pizzasGrid.innerHTML = MENU_DATA.pizzas.map(pizza => createPizzaCard(pizza)).join('');
    }
}

// ===========================
// TAB SWITCHING
// ===========================

function initMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab');
    const categories = document.querySelectorAll('.menu-category');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const categoryId = tab.getAttribute('data-category');
            
            // Remove active class from all tabs and categories
            tabs.forEach(t => t.classList.remove('active'));
            categories.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding category
            tab.classList.add('active');
            const targetCategory = document.getElementById(`category-${categoryId}`);
            if (targetCategory) {
                targetCategory.classList.add('active');
            }
            
            // Track event
            trackEvent('Menu', 'Category Switch', categoryId);
        });
    });
}

// ===========================
// INITIALIZE
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    populateMenu();
    initMenuTabs();
    console.log('🍕 Menu system initialized with', MENU_DATA.pizzas.length, 'pizzas');
});
