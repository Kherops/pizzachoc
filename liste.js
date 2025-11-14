// SYSTÈME DE LISTE DE COMMANDE - Pizza Chic Pizza Choc
// Gestion de la liste avec cookies/localStorage

class ListeCommande {
    constructor() {
        this.items = [];
        this.cookiesAccepted = false;
        this.init();
    }

    init() {
        // Vérifier le consentement cookies optionnels
        const cookieConsent = this.getCookie('cookieConsent');
        this.cookiesAccepted = cookieConsent === 'optional'; // true si cookies optionnels acceptés
        
        // Charger la liste existante (toujours avec cookies fonctionnels)
        this.loadListe();
        
        // Afficher la bannière si pas encore de choix
        if (!cookieConsent) {
            this.showCookieBanner();
        }
        
        // Mettre à jour le compteur
        this.updateCounter();
    }

    // Gestion des cookies
    setCookie(name, value, days = 365) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        const expires = "expires=" + date.toUTCString();
        document.cookie = name + "=" + value + ";" + expires + ";path=/";
    }

    getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    deleteCookie(name) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }

    // Bannière de consentement
    showCookieBanner() {
        const banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.innerHTML = `
            <div class="cookie-content">
                <div class="cookie-text">
                    <h3>🍪 Gestion des Cookies</h3>
                    <p><strong>Cookies fonctionnels (obligatoires) :</strong> Nécessaires pour sauvegarder votre liste de commande pendant 24h.</p>
                    <p><strong>Cookies optionnels :</strong> Pour améliorer votre expérience (statistiques anonymes).</p>
                </div>
                <div class="cookie-buttons">
                    <button class="btn btn-primary" id="acceptAllCookies">Accepter tout</button>
                    <button class="btn btn-secondary" id="functionalOnly">Fonctionnels uniquement</button>
                </div>
            </div>
        `;
        document.body.appendChild(banner);

        document.getElementById('acceptAllCookies').addEventListener('click', () => {
            this.cookiesAccepted = true;
            this.setCookie('cookieConsent', 'optional', 365);
            this.saveListe();
            banner.remove();
            this.showNotification('✅ Tous les cookies acceptés');
        });

        document.getElementById('functionalOnly').addEventListener('click', () => {
            this.cookiesAccepted = false;
            this.setCookie('cookieConsent', 'functional', 365);
            this.saveListe();
            banner.remove();
            this.showNotification('✅ Cookies fonctionnels activés');
        });
    }

    // Sauvegarder la liste
    saveListe() {
        const data = JSON.stringify(this.items);
        // Toujours utiliser cookies fonctionnels pour la liste (24h)
        this.setCookie('maListe', data, 1); // 1 jour = 24h
    }

    // Charger la liste
    loadListe() {
        // Toujours charger depuis les cookies fonctionnels
        const data = this.getCookie('maListe');
        
        if (data) {
            try {
                this.items = JSON.parse(data);
            } catch (e) {
                this.items = [];
            }
        }
    }

    // Ajouter un item
    addItem(item) {
        // Vérifier si l'item existe déjà
        const existingIndex = this.items.findIndex(i => 
            i.name === item.name && i.price === item.price
        );

        if (existingIndex !== -1) {
            // Incrémenter la quantité
            this.items[existingIndex].quantity++;
        } else {
            // Ajouter nouvel item
            this.items.push({
                name: item.name,
                desc: item.desc || '',
                price: item.price,
                quantity: 1,
                category: item.category || ''
            });
        }

        this.saveListe();
        this.updateCounter();
        this.showNotification(`✅ "${item.name}" ajouté à votre liste`);
    }

    // Retirer un item
    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            const item = this.items[index];
            this.items.splice(index, 1);
            this.saveListe();
            this.updateCounter();
            this.refreshModal(); // Rafraîchir en temps réel
            this.showNotification(`🗑️ "${item.name}" retiré de votre liste`);
        }
    }

    // Modifier la quantité
    updateQuantity(index, quantity) {
        if (index >= 0 && index < this.items.length) {
            if (quantity <= 0) {
                this.removeItem(index);
            } else {
                this.items[index].quantity = quantity;
                this.saveListe();
                this.updateCounter();
                // Rafraîchir le modal en temps réel
                this.refreshModal();
            }
        }
    }

    // Rafraîchir le contenu du modal sans le fermer
    refreshModal() {
        const modal = document.getElementById('listeModal');
        if (modal && modal.style.display === 'flex') {
            const listeContent = document.getElementById('listeContent');
            
            if (this.items.length === 0) {
                listeContent.innerHTML = `
                    <div class="liste-empty">
                        <p>📋 Votre liste est vide</p>
                        <p class="liste-empty-hint">Ajoutez des articles depuis le menu !</p>
                    </div>
                `;
            } else {
                let html = '<div class="liste-items">';
                this.items.forEach((item, index) => {
                    html += `
                        <div class="liste-item">
                            <div class="liste-item-info">
                                <h4>${item.name}</h4>
                                ${item.desc ? `<p class="liste-item-desc">${item.desc}</p>` : ''}
                                <span class="liste-item-price">${item.price}</span>
                            </div>
                            <div class="liste-item-actions">
                                <div class="quantity-controls">
                                    <button class="qty-btn" onclick="liste.updateQuantity(${index}, ${item.quantity - 1})">−</button>
                                    <span class="quantity">${item.quantity}</span>
                                    <button class="qty-btn" onclick="liste.updateQuantity(${index}, ${item.quantity + 1})">+</button>
                                </div>
                                <button class="remove-btn" onclick="liste.removeItem(${index})">🗑️</button>
                            </div>
                        </div>
                    `;
                });
                html += '</div>';
                
                const totalPrice = this.getTotalPrice();
                html += `
                    <div class="liste-summary">
                        <div class="liste-totals">
                            <div class="liste-total-row">
                                <span>Total d'articles :</span>
                                <strong>${this.getTotalItems()}</strong>
                            </div>
                            <div class="liste-total-row liste-total-price">
                                <span>Total à payer :</span>
                                <strong>${this.formatPrice(totalPrice)}</strong>
                            </div>
                        </div>
                        <div class="liste-actions">
                            <button class="btn btn-secondary" onclick="liste.copyListe()">📋 Copier la liste</button>
                            <button class="btn btn-danger" onclick="liste.confirmClear()">🗑️ Vider la liste</button>
                        </div>
                        <p class="liste-hint">💡 Copiez cette liste et communiquez-la lors de votre commande par téléphone</p>
                    </div>
                `;
                
                listeContent.innerHTML = html;
            }
        }
    }

    // Vider la liste
    clearListe() {
        this.items = [];
        this.saveListe();
        this.updateCounter();
        this.refreshModal(); // Rafraîchir en temps réel
        this.showNotification('🗑️ Liste vidée');
    }

    // Obtenir le nombre total d'items
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // Calculer le prix total en euros
    getTotalPrice() {
        return this.items.reduce((total, item) => {
            // Extraire le prix numérique (enlever €, espaces, etc.)
            const priceStr = item.price.replace(/[^\d,]/g, '').replace(',', '.');
            const price = parseFloat(priceStr) || 0;
            return total + (price * item.quantity);
        }, 0);
    }

    // Formater le prix en euros
    formatPrice(price) {
        return price.toFixed(2).replace('.', ',') + '€';
    }

    // Mettre à jour le compteur dans la navbar
    updateCounter() {
        const counter = document.getElementById('listeCounter');
        if (counter) {
            const total = this.getTotalItems();
            counter.textContent = total;
            counter.style.display = total > 0 ? 'flex' : 'none';
        }
    }

    // Afficher une notification
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'liste-notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        // Animation d'apparition
        setTimeout(() => notification.classList.add('show'), 10);

        // Retirer après 3 secondes
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Afficher le modal de la liste
    showListeModal() {
        const modal = document.getElementById('listeModal');
        if (!modal) return;

        const listeContent = document.getElementById('listeContent');
        
        if (this.items.length === 0) {
            listeContent.innerHTML = `
                <div class="liste-empty">
                    <p>📋 Votre liste est vide</p>
                    <p class="liste-empty-hint">Ajoutez des articles depuis le menu !</p>
                </div>
            `;
        } else {
            let html = '<div class="liste-items">';
            this.items.forEach((item, index) => {
                html += `
                    <div class="liste-item">
                        <div class="liste-item-info">
                            <h4>${item.name}</h4>
                            ${item.desc ? `<p class="liste-item-desc">${item.desc}</p>` : ''}
                            <span class="liste-item-price">${item.price}</span>
                        </div>
                        <div class="liste-item-actions">
                            <div class="quantity-controls">
                                <button class="qty-btn" onclick="liste.updateQuantity(${index}, ${item.quantity - 1})">−</button>
                                <span class="quantity">${item.quantity}</span>
                                <button class="qty-btn" onclick="liste.updateQuantity(${index}, ${item.quantity + 1})">+</button>
                            </div>
                            <button class="remove-btn" onclick="liste.removeItem(${index})">🗑️</button>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
            
            const totalPrice = this.getTotalPrice();
            html += `
                <div class="liste-summary">
                    <div class="liste-totals">
                        <div class="liste-total-row">
                            <span>Total d'articles :</span>
                            <strong>${this.getTotalItems()}</strong>
                        </div>
                        <div class="liste-total-row liste-total-price">
                            <span>Total à payer :</span>
                            <strong>${this.formatPrice(totalPrice)}</strong>
                        </div>
                    </div>
                    <div class="liste-actions">
                        <button class="btn btn-secondary" onclick="liste.copyListe()">📋 Copier la liste</button>
                        <button class="btn btn-danger" onclick="liste.confirmClear()">🗑️ Vider la liste</button>
                    </div>
                    <p class="liste-hint">💡 Copiez cette liste et communiquez-la lors de votre commande par téléphone</p>
                </div>
            `;
            
            listeContent.innerHTML = html;
        }

        modal.style.display = 'flex';
    }

    // Copier la liste dans le presse-papier
    copyListe() {
        let text = "🍕 MA LISTE DE COMMANDE - Pizza Chic Pizza Choc\n\n";
        this.items.forEach(item => {
            text += `• ${item.name} x${item.quantity} - ${item.price}\n`;
            if (item.desc) text += `  ${item.desc}\n`;
        });
        text += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        text += `Total: ${this.getTotalItems()} article(s)\n`;
        text += `TOTAL À PAYER: ${this.formatPrice(this.getTotalPrice())}\n`;
        text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('📋 Liste copiée dans le presse-papier !');
        }).catch(() => {
            // Fallback pour navigateurs anciens
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.showNotification('📋 Liste copiée !');
        });
    }

    // Confirmer avant de vider
    confirmClear() {
        if (confirm('Êtes-vous sûr de vouloir vider votre liste ?')) {
            this.clearListe();
            this.showListeModal(); // Rafraîchir le modal
        }
    }

    // Fermer le modal
    closeModal() {
        const modal = document.getElementById('listeModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }
}

// Initialiser la liste au chargement de la page
let liste;
document.addEventListener('DOMContentLoaded', () => {
    liste = new ListeCommande();
    
    // Fermer le modal en cliquant en dehors
    const modal = document.getElementById('listeModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                liste.closeModal();
            }
        });
    }
});
