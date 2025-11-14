// COMPLETE MENU DATA FOR PIZZA CHIC PIZZA CHOC
// This file contains all menu items for all categories

const COMPLETE_MENU = {
    // Données déjà intégrées dans menu-generator.js
    
    crepesSalees: [
        { name: "Emmental, Oeuf, Jambon", desc: "", price: "11,50€" },
        { name: "Emmental, Jambon, Champignon", desc: "", price: "11,50€" },
        { name: "Emmental, Oeuf, Saucisse Fumée", desc: "", price: "11,50€" },
        { name: "Emmental, Oeuf, Bacon", desc: "", price: "11,50€" },
        { name: "La Paysanne", desc: "Pommes de Terre, Lardons, Oignons, Roquefort, Champignons, Raclette", price: "13,00€" },
        { name: "La Choc", desc: "Emmental, Oeuf, Saucisse Fumée, Jambon, Lardons, Champignons", price: "13,00€", badge: "Choc" },
        { name: "La Chic", desc: "Emmental, Tomate Fraîche, Oignons Cuits, Poulet, Crème", price: "13,00€", badge: "Chic" },
        { name: "L'Aoste", desc: "Emmental, Jambon Cru, Chèvre", price: "13,00€" },
        { name: "La Fromage", desc: "Emmental, Chèvre, Reblochon", price: "13,00€" },
        { name: "La Carnivore", desc: "Emmental, Viande Hachée, Champignon, Oeuf", price: "13,00€" },
        { name: "La Kebab", desc: "Cantal, Lamelles de Kebab Hallal, Oignons Frais, Tomate Fraîche, Crème", price: "13,00€" },
        { name: "La Savoie", desc: "Cantal, Lardons, Jambon, Reblochon, Crème", price: "13,00€" },
        { name: "L'Indienne", desc: "Emmental, Poulet, Curry, Oignons Cuits, Crème", price: "13,00€" },
        { name: "La Saumon", desc: "Emmental, Saumon Fumé, Crème", price: "13,00€" },
        { name: "La St Jacques", desc: "Emmental, Noix de Saint Jacques, Beurre Persillé", price: "15,00€", badge: "Premium" }
    ],
    
    crepesSucrees: [
        { name: "Miel Bio", desc: "", price: "5,50€" },
        { name: "Sucre", desc: "", price: "5,00€" },
        { name: "Beurre Sucre", desc: "", price: "6,00€" },
        { name: "Lemon", desc: "Jus de citron bio, sucre", price: "6,00€" },
        { name: "Chocolat", desc: "", price: "6,00€" },
        { name: "Nutella", desc: "", price: "6,50€" },
        { name: "Confiture Fraise ou Abricot Bio", desc: "Au choix", price: "6,00€" },
        { name: "Confiture Myrtille Bio", desc: "", price: "6,00€" },
        { name: "Grand Marnier", desc: "", price: "7,00€" },
        { name: "Crème de Marron", desc: "", price: "7,00€" },
        { name: "Poire Belle Hélène", desc: "Poires, Chocolat, Amandes Effilées", price: "8,50€" },
        { name: "Zoreille", desc: "Banane, Chocolat, Noix de Coco", price: "8,50€" },
        { name: "La Dominicaine", desc: "Ananas, Chocolat, Rhum", price: "8,50€" },
        { name: "Spéculos Pain d'Epice", desc: "Crème de Spéculos et Saveur Pain d'Epice", price: "8,00€" },
        { name: "Sucre Pain d'Epice", desc: "Saveur Pain d'Epice", price: "5,50€" }
    ],
    
    salades: [
        { name: "Salade Première", desc: "Mesclun, Tomate, Oignons, Olives", price: "6,00€" },
        { name: "Salade Parisienne", desc: "Mesclun, Tomate, Jambon Cuit, Champignons, Emmental, Oeuf Dur, Olive", price: "12,00€" },
        { name: "Salade Fermière", desc: "Mesclun, Tomate, Pomme de Terre, Lardons, Oignons, Champignons, Roquefort, Oeuf Dur", price: "12,00€" },
        { name: "Salade Italienne", desc: "Mesclun, Tomate, Mozzarella Fraîche, Basilic, Jambon Cru, Oeuf Dur, Olives", price: "épuisé", outOfStock: true },
        { name: "Salade Niçoise", desc: "Mesclun, Tomate, Thon, Anchois, Oeuf Dur, Poivrons, Oignon Frais, Olives", price: "12,00€" },
        { name: "Salade César", desc: "Batavia, Tomate, Oeuf Dur, Croutons, Tenders (filet de poulet pané), Copeaux de Parmesan, Sauce César", price: "13,00€", badge: "Populaire" },
        { name: "Salade Chic", desc: "Mesclun, Tomate, Oeuf Dur, Poulet, Chèvre, Emmental", price: "épuisé", outOfStock: true },
        { name: "Salade Norvégienne", desc: "Mesclun, Tomate, Champignons, Avocat, Saumon Fumé, Oeuf Dur", price: "13,00€" },
        { name: "Salade Fraîcheur", desc: "Mesclun, Tomate, Crevettes, Maïs, Jus de Citron, Avocat, Ananas, Gingembre", price: "14,00€" },
        { name: "Salade Romane", desc: "Mesclun, Tomate, Burratina à la Truffe d'été, Pistou, Jambon Cru, Œuf dur, Olives", price: "14,00€", badge: "Premium" },
        { name: "Salade Chèvre Chaud Miel Bio", desc: "Mesclun, Tomate, Oeuf Dur, 6 Croutons de Chèvre Chaud, Pignons, Miel Bio", price: "13,00€" },
        { name: "Chirachic Poulet Mariné", desc: "Riz, Poulet Mariné Sauté, Noix de Cajou, Avocat, Tomate, Oignons Frits, Graine de Sésame, Sauce Soja Sucré ou Salé", price: "15,90€", badge: "Chirachic" },
        { name: "Chirachic Saumon", desc: "Riz, Saumon Cru Mariné, Avocat, Tomate, Oignons Frits, Graine de Sésame, Sauce Soja Sucré ou Salé", price: "15,90€", badge: "Chirachic" },
        { name: "Chirachic Tenders", desc: "Riz, Filets de Poulet Pané, Copeaux de Parmesan, Avocat, Tomate, Oignons Frits, Graine de Sésame, Sauce Soja Sucré ou Salé", price: "15,90€", badge: "Chirachic" },
        { name: "Chirachic Crevettes", desc: "Riz, Crevettes Sautés Soja/Ail, Avocat, Tomate, Oignons Frits, Graine de Sésame, Sauce Soja Salé ou Sucré", price: "15,90€", badge: "Chirachic" },
        { name: "Chirachic Végétarien", desc: "Riz, Oignons rings, Stick Mozza, Cheese Ball, Avocat, Tomate, Oignons Frits, Graine de Sésame, Sauce Soja Salé ou Sucré", price: "15,90€", badge: "Végé" }
    ],
    
    burgers: [
        { name: "Kid Burger", desc: "Steack haché 100gr, cheddar", price: "7,50€" },
        { name: "Hamburger", desc: "Salade, tomate, steack haché", price: "7,50€" },
        { name: "Cheese Burger", desc: "Salade, tomate, steack haché, cheddar", price: "8,50€" },
        { name: "Bacon Burger", desc: "Salade, tomate, steack haché, cheddar, bacon", price: "10,50€" },
        { name: "Chic Burger", desc: "Salade, tomate, volaille panée, cheddar", price: "10,50€", badge: "Chic" },
        { name: "Fish Burger", desc: "Salade, tomate, poisson pané, cheddar", price: "10,50€" },
        { name: "Chèvre Burger", desc: "Salade, tomate, steack haché, chèvre, oeuf au plat", price: "12,00€" },
        { name: "Le Double Cheese", desc: "Salade, tomate, deux steacks hachés (200gr), cheddar", price: "12,00€" },
        { name: "VG Burger", desc: "Salade, tomate, oignons, raclette, pomme paillasson", price: "10,00€", badge: "Végé" },
        { name: "Raclette Burger", desc: "Salade, tomate, steak haché (100gr), pomme paillasson, raclette", price: "13,00€" },
        { name: "Choc Burger", desc: "Salade, tomate, steack haché (100gr), oignons cuits, bacon, chèvre, oeuf au plat", price: "13,00€", badge: "Choc" },
        { name: "Roquefort Burger", desc: "Salade, Tomate, Steak Haché(100gr), Roquefort", price: "11,50€" },
        { name: "Le Buzz", desc: "Salade, Steack Haché, Bacon, Reblochon, Oignons Cuits, Cheddar, Sauce Algérienne (dans une pâte à pizza)", price: "14,00€", badge: "Spécial" },
        { name: "PCPC Burger", desc: "Salade, Tomate, Volaille Panée, Viande de Grisons, Oignons, Emmental", price: "13,00€" },
        { name: "Maxi Bacon Burger", desc: "Salade, Tomate, 2 Steack Hachés (200gr), Bacon, Cheddar", price: "13,00€" },
        { name: "FCB", desc: "Frites, cheddar, bacon", price: "7,50€" },
        { name: "Petite Frite", desc: "", price: "3,00€" },
        { name: "Grande Frite", desc: "", price: "4,00€" }
    ],
    
    boissons: [
        // Sodas 33cl - 2,80€
        { name: "Coca", desc: "33 cl", price: "2,80€" },
        { name: "Coca Zéro", desc: "33 cl", price: "2,80€" },
        { name: "Coca Cherry", desc: "33 cl", price: "2,80€" },
        { name: "Sprite", desc: "33 cl", price: "2,80€" },
        { name: "Orangina", desc: "33 cl", price: "2,80€" },
        { name: "Fanta Orange", desc: "33 cl", price: "2,80€" },
        { name: "Fanta Citron", desc: "33 cl", price: "2,80€" },
        { name: "Liptonic", desc: "33 cl", price: "2,80€" },
        { name: "Gini", desc: "33 cl", price: "2,80€" },
        { name: "Ice Tea Pêche", desc: "33 cl", price: "2,80€" },
        { name: "Green Ice Tea", desc: "33 cl", price: "2,80€" },
        { name: "Schweppes Agrum", desc: "33 cl", price: "2,80€" },
        { name: "Oasis Tropical", desc: "33 cl", price: "2,80€" },
        
        // Eau
        { name: "Eau", desc: "50 cl", price: "2,00€" },
        { name: "Eau", desc: "1,5 litre", price: "3,00€" },
        { name: "San Pellegrino", desc: "50 cl", price: "2,50€" },
        { name: "San Pellegrino", desc: "1 litre", price: "3,90€" },
        
        // Bières
        { name: "Heineken", desc: "25 cl", price: "3,50€", badge: "Bière" },
        { name: "1664", desc: "25 cl", price: "3,50€", badge: "Bière" },
        { name: "Leffe", desc: "25 cl", price: "4,00€", badge: "Bière" },
        { name: "Desperados", desc: "33 cl", price: "5,00€", badge: "Bière" },
        { name: "Bières Artisanales", desc: "Bière du Conté, Fada... (33 cl)", price: "6,50€", badge: "Artisanale" },
        
        // Energy drink
        { name: "Red Bull", desc: "25 cl", price: "4,00€" },
        
        // Bouteilles 1L
        { name: "Coca (1L)", desc: "1 litre", price: "6,00€" },
        { name: "Coca Zéro (1L)", desc: "1 litre", price: "6,00€" },
        { name: "Orangina (1L)", desc: "1 litre", price: "6,00€" },
        { name: "Ice Tea Pêche (1L)", desc: "1 litre", price: "6,00€" },
        { name: "Sprite (1L)", desc: "1 litre", price: "6,00€" },
        { name: "Fanta Citron (1L)", desc: "1 litre", price: "6,00€" },
        { name: "Fanta Orange (1L)", desc: "1 litre", price: "6,00€" },
        
        // Cidre et Vins
        { name: "Cidre Doux ou Brut Bouché", desc: "75 cl", price: "7,00€", badge: "Alcool" },
        { name: "Vin de Pays du Var", desc: "Rouge ou Rosé ou Blanc (75 cl)", price: "13,00€", badge: "Vin" },
        { name: "Lambrusco Rouge", desc: "Vin Italien (75 cl)", price: "9,00€", badge: "Vin" },
        
        // Champagne
        { name: "Champagne Brut", desc: "75 cl", price: "45,00€", badge: "Premium" }
    ],
    
    desserts: [
        { name: "Salade de Fruits Frais Maison", desc: "", price: "4,90€" },
        { name: "Fromage Blanc", desc: "", price: "3,60€" },
        { name: "Ananas Frais", desc: "Demi ananas tranché, prêt à déguster", price: "4,50€" },
        { name: "Tarte aux Pommes", desc: "", price: "4,40€" },
        { name: "Tarte au Citron Meringuée", desc: "", price: "4,90€" },
        { name: "Coulant au Chocolat", desc: "", price: "4,90€", badge: "Choco" },
        { name: "Tiramisu", desc: "", price: "4,50€" },
        { name: "Tarte Tatin", desc: "", price: "4,90€" },
        { name: "Donut's Sucre", desc: "2 pièces", price: "4,00€" },
        { name: "Panini Nutella", desc: "", price: "6,50€" },
        { name: "Panini Nutella Banane", desc: "", price: "7,00€" },
        { name: "Calzone Nutella", desc: "", price: "10,00€", badge: "Spécial" },
        { name: "Calzone Nutella Banane", desc: "Supplément Banane", price: "11,00€", badge: "Spécial" },
        { name: "Tarte Daim", desc: "", price: "4,90€" },
        { name: "Glace Häagen-Dazs", desc: "Pot de 460ml - Différents parfums au choix - Minimum de commande pour l'achat d'une glace : 15€", price: "11,00€", badge: "Premium" }
    ],
    
    wraps: [
        { name: "Wrap Poulet Chèvre", desc: "", price: "10,50€" },
        { name: "Wrap Saumon Avocat", desc: "", price: "10,50€" },
        { name: "Wrap Jambon Oeuf", desc: "Salade, tomate, emmental, philadelphia, sauce au choix", price: "10,50€" },
        { name: "Wrap Thon Oeuf", desc: "Salade, tomate, emmental, philadelphia, sauce au choix", price: "10,50€" },
        { name: "Wrap Tenders Bacon", desc: "Salade, Tomate, Emmental, Philadelphia, Tenders, Bacon Crispy", price: "10,50€" }
    ],
    
    sandwichsFroids: [
        { name: "Saucisson Beurre", desc: "", price: "6,00€" },
        { name: "Jambon Beurre", desc: "", price: "6,00€" },
        { name: "Jambon Cru, Beurre", desc: "", price: "6,50€" },
        { name: "Club Végé", desc: "Salade, Tomate, Courgettes, Aubergine, Chèvre, Pistou", price: "8,00€", badge: "Végé" },
        { name: "Club Jambon", desc: "Salade, tomate, oeuf, emmental, jambon cuit", price: "8,00€" },
        { name: "Club Poulet", desc: "Salade, tomate, oeuf, emmental, poulet", price: "8,00€" },
        { name: "Club Thon", desc: "Salade, tomate, oeuf, emmental, thon", price: "8,00€" },
        { name: "Club Saumon", desc: "Salades, tomate, saumon fumé, avocat", price: "8,00€" },
        { name: "Pan Bagnat", desc: "Salade, tomate, oignons, anchois, thon, oeuf, poivron, huile d'olive", price: "10,00€" },
        { name: "Jambon, Emmental, Beurre", desc: "", price: "6,50€" },
        { name: "Le Conté", desc: "Conté, Jambon cuit, Beurre", price: "7,00€" }
    ],
    
    sandwichsChauds: [
        { name: "Kebab Baguette", desc: "Salade, tomate, lamelles de Kebab (hallal)", price: "9,50€" },
        { name: "Kebab Galette", desc: "Salade, tomate, lamelles de Kebab (hallal)", price: "10,00€" },
        { name: "Kebab Frites Baguette", desc: "Salade, tomate, lamelles de Kebab (hallal), frites", price: "10,00€" },
        { name: "Kebab Frites Galette", desc: "Salade, tomate, lamelles de Kebab (hallal), frites", price: "10,50€" },
        { name: "Américain Viande", desc: "Demi-baguette, salade, tomate, steack haché, frites, cheddar", price: "9,50€" },
        { name: "Américain Poulet", desc: "Demi-baguette, salade, tomate, poulet, frites, cheddar", price: "9,50€" },
        { name: "Américain Fromage", desc: "Demi-baguette, salade, tomate, reblochon, frites", price: "9,50€" },
        { name: "Hot Dog Frites", desc: "Demi-baguette, 2 saucisses de Francfort, frites, cheddar", price: "9,00€" },
        { name: "Le Grill", desc: "Demi-Baguette, 2 steacks hachés (200gr), frites", price: "10,00€" },
        { name: "Super Grill", desc: "Demi Baguette, 2 steacks hachés (200gr), Bacon, Cheddar, Frites", price: "11,50€" },
        { name: "Américain Raclette", desc: "1/2 Baguette, salade, tomate, steack haché, raclette, frites", price: "10,50€" },
        { name: "Hot Dog", desc: "Demi-baguette, 2 saucisses de Francfort", price: "7,00€" },
        { name: "Tortilla Frites", desc: "Demi-baguette, salade, omelette (jambon, emmental), frites", price: "9,50€" },
        { name: "Merguez Frites", desc: "Demi-baguette, salade, 2 merguez, frites", price: "9,00€" },
        { name: "Alpin", desc: "Demi Baguette, Salade, Tomate, Steack Haché, Viande de Grisons, Emmental, Frites", price: "10,00€" },
        { name: "Manhattan", desc: "1/2 baguette, Salade, Tomate, Tenders de poulet(halal), Cheddar, Frites", price: "11,00€" }
    ],
    
    paninis: [
        { name: "Panini Jambon Cuit", desc: "Tomate, mozza, jambon cuit, basilic", price: "7,50€" },
        { name: "Panini Jambon Cru", desc: "Tomate, mozza, jambon cru, basilic", price: "7,50€" },
        { name: "Panini Jambon Cru Chèvre", desc: "Mozza, jambon cru, chèvre, basilic", price: "7,50€" },
        { name: "Panini Poulet", desc: "Tomate, mozza, poulet, basilic", price: "7,50€" },
        { name: "Panini Steack", desc: "Tomate, mozza, steack haché, basilic", price: "7,50€" },
        { name: "Panini Chèvre", desc: "Tomate, mozza, chèvre, basilic", price: "7,50€" },
        { name: "Panini Fromage", desc: "Mozza, chèvre, emmental, basilic", price: "7,50€" },
        { name: "Panini L'Original", desc: "Tomate, mozza, basilic", price: "7,50€", badge: "Végé" },
        { name: "Panini Aubergine", desc: "Mozza, aubergine, tomate, pistou", price: "7,50€", badge: "Végé" },
        { name: "Panini Chèvre Miel", desc: "Mozza, Chèvre, Miel, Pignons", price: "7,50€" },
        { name: "Panini Légumes", desc: "Mozzarella, Chèvre, Aubergine, Courgette, Basilic", price: "7,50€", badge: "Végé" },
        { name: "Panini Kebab", desc: "Mozzarella, Kebab, Oignon Cuit, Basilic", price: "7,50€" },
        { name: "Panini Helvet", desc: "Emmental, Viande de Grisons, Basilic", price: "7,50€" },
        { name: "Panini Reblochon", desc: "Mozzarella, Reblochon, Basilic", price: "7,50€" },
        { name: "Panini Nutella", desc: "", price: "6,50€" },
        { name: "Panini Nutella Banane", desc: "", price: "7,00€" }
    ]
};

// Export pour utilisation dans menu-generator.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = COMPLETE_MENU;
}
