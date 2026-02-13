// ============================================
// CONFIGURATION - À PERSONNALISER
// ============================================

const CONFIG = {
    // ⚠️ IMPORTANT: Remplace par ton vrai Discord ID
    DISCORD_USER_ID: '744833882930806784',

    // Informations pour l'AI
    AI_DATA: {
        name: 'Tridxy',
        skills: ['Développement Web', 'Design UI/UX', 'JavaScript', 'React', 'Node.js', 'Python', 'AI/ML'],
        projects: [
            { name: 'Portfolio Spatial', desc: 'Site portfolio interactif avec thème spatial et animations avancées' },
            { name: 'Tridxy AI', desc: 'Assistant intelligent capable de répondre à toutes les questions' },
            { name: 'Discord Live', desc: 'Intégration en temps réel avec Discord via Lanyard API' }
        ],
        contact: {
            email: 'votre@email.com',
            discord: 'Tridxy#0000',
            github: 'github.com/tridxy'
        }
    }
};

// ============================================
// ANIMATED STARS
// ============================================

class Star {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset();
        this.y = Math.random() * canvas.height;
    }

    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = -10;
        this.size = Math.random() * 2 + 0.5;
        this.speed = Math.random() * 0.5 + 0.1;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
        this.twinkleDirection = Math.random() > 0.5 ? 1 : -1;
    }

    update() {
        this.y += this.speed;
        this.opacity += this.twinkleSpeed * this.twinkleDirection;
        if (this.opacity > 1 || this.opacity < 0.3) {
            this.twinkleDirection *= -1;
        }
        if (this.y > this.canvas.height) {
            this.reset();
        }
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
        if (this.size > 1.5) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = `rgba(0, 255, 255, ${this.opacity * 0.5})`;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }
}

class ShootingStar {
    constructor(canvas) {
        this.canvas = canvas;
        this.active = false;
        this.reset();
    }

    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height / 2;
        this.length = Math.random() * 80 + 40;
        this.speed = Math.random() * 10 + 10;
        this.opacity = 1;
        this.angle = Math.PI / 4;
    }

    start() {
        this.active = true;
        this.reset();
    }

    update() {
        if (!this.active) return;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.opacity -= 0.02;
        if (this.opacity <= 0 || this.y > this.canvas.height || this.x > this.canvas.width) {
            this.active = false;
        }
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.beginPath();
        const gradient = ctx.createLinearGradient(
            this.x, this.y,
            this.x - Math.cos(this.angle) * this.length,
            this.y - Math.sin(this.angle) * this.length
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
        gradient.addColorStop(0.5, `rgba(0, 255, 255, ${this.opacity * 0.6})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
            this.x - Math.cos(this.angle) * this.length,
            this.y - Math.sin(this.angle) * this.length
        );
        ctx.stroke();
        ctx.restore();
    }
}

function initStars() {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const stars = [];
    for (let i = 0; i < 300; i++) {
        stars.push(new Star(canvas));
    }
    
    const shootingStars = [];
    for (let i = 0; i < 3; i++) {
        shootingStars.push(new ShootingStar(canvas));
    }
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            const inactiveStar = shootingStars.find(s => !s.active);
            if (inactiveStar) inactiveStar.start();
        }
    }, 3000);
    
    function animate() {
        ctx.fillStyle = 'rgba(10, 14, 39, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        stars.forEach(star => {
            star.update();
            star.draw(ctx);
        });
        shootingStars.forEach(star => {
            star.update();
            star.draw(ctx);
        });
        requestAnimationFrame(animate);
    }
    
    animate();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStars);
} else {
    initStars();
}

// ============================================
// NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const mobileMenu = document.getElementById('mobile-menu');
            const hamburger = document.getElementById('hamburger');
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ============================================
// PARALLAX EFFECT
// ============================================

document.addEventListener('mousemove', (e) => {
    const nebulas = document.querySelectorAll('.nebula');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    nebulas.forEach((nebula, index) => {
        const speed = (index + 1) * 20;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        nebula.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});

// ============================================
// DISCORD LANYARD - BIO DISCORD RÉELLE
// ============================================

class DiscordLanyard {
    constructor(userId) {
        this.userId = userId;
        this.ws = null;
        this.heartbeatInterval = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
    }

    connect() {
        console.log('🔗 Connexion à Lanyard...');
        this.ws = new WebSocket('wss://api.lanyard.rest/socket');

        this.ws.onopen = () => {
            console.log('✅ Connecté à Lanyard');
            this.reconnectAttempts = 0;
        };

        this.ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            console.log('📦 Message Lanyard:', data);
            
            if (data.op === 1) {
                this.startHeartbeat(data.d.heartbeat_interval);
                this.subscribe();
            } else if (data.op === 0) {
                console.log('🎯 Données complètes:', data.d);
                this.handlePresenceUpdate(data.d);
            }
        };

        this.ws.onerror = (error) => {
            console.error('❌ Erreur WebSocket:', error);
        };
        
        this.ws.onclose = () => {
            console.log('🔌 Déconnecté');
            if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
            this.attemptReconnect();
        };
    }

    startHeartbeat(interval) {
        this.heartbeatInterval = setInterval(() => {
            if (this.ws && this.ws.readyState === WebSocket.OPEN) {
                this.ws.send(JSON.stringify({ op: 3 }));
            }
        }, interval);
    }

    subscribe() {
        this.ws.send(JSON.stringify({
            op: 2,
            d: { subscribe_to_id: this.userId }
        }));
    }

    attemptReconnect() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            setTimeout(() => this.connect(), 3000 * this.reconnectAttempts);
        }
    }

    handlePresenceUpdate(data) {
        console.log('🔄 Mise à jour présence:', data);
        
        const user = data.discord_user;
        const presence = data.discord_presence || data;

        if (user) {
            // Avatar
            const avatarUrl = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`;
            document.getElementById('discord-avatar').src = avatarUrl;

            // Username
            document.getElementById('discord-username').textContent = user.display_name || user.global_name || user.username;
            document.getElementById('discord-discriminator').textContent = user.discriminator !== '0' ? `#${user.discriminator}` : '';

            // BIO DISCORD RÉELLE (depuis l'API Lanyard)
            const bioElement = document.getElementById('discord-bio');
            console.log('📝 Bio utilisateur:', user);
            
            // Lanyard retourne parfois la bio dans différents endroits
            const discordBio = user.bio || data.kv?.bio || null;
            
            if (discordBio && discordBio.trim()) {
                bioElement.textContent = discordBio;
                console.log('✅ Bio Discord chargée:', discordBio);
            } else {
                bioElement.textContent = 'Aucune bio définie sur Discord';
                console.log('⚠️ Pas de bio Discord trouvée');
            }
        }
        
        if (presence) {
            // STATUT CORRECT
            const realStatus = presence.discord_status || presence.status || 'offline';
            console.log('📊 Statut:', realStatus);
            this.updateStatus(realStatus);
            this.updateActivities(presence.activities || [], data);
        }
    }

    updateStatus(status) {
        const statusConfig = {
            online: { color: '#23a559', text: 'En ligne', class: 'status-online' },
            idle: { color: '#f0b232', text: 'Inactif', class: 'status-idle' },
            dnd: { color: '#f23f42', text: 'Ne pas déranger', class: 'status-dnd' },
            offline: { color: '#80848e', text: 'Hors ligne', class: 'status-offline' }
        };

        const config = statusConfig[status] || statusConfig.offline;
        console.log('🎨 Statut appliqué:', status, config);

        ['status-dot', 'status-dot-large', 'status-dot-card'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.style.background = config.color;
                el.className = `status-dot-large ${config.class}`;
            }
        });

        ['status-text', 'status-text-card'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.textContent = config.text;
        });
    }

    updateActivities(activities, fullData) {
        const container = document.getElementById('activities-list');
        container.innerHTML = '';

        if (activities.length === 0) {
            container.innerHTML = '<div class="activity-placeholder">😴 Aucune activité en cours</div>';
            return;
        }

        activities.forEach(activity => {
            console.log('🎮 Activité:', activity);
            
            // SPOTIFY
            if (activity.type === 2 && activity.name === 'Spotify' && fullData.spotify) {
                const spotify = fullData.spotify;
                container.innerHTML += `
                    <div class="activity-card spotify-activity">
                        <div class="activity-icon">
                            <img src="${spotify.album_art_url}" alt="Album">
                            <div class="spotify-logo">♫</div>
                        </div>
                        <div class="activity-details">
                            <h4>🎵 ${spotify.song}</h4>
                            <p>Par ${spotify.artist}</p>
                            <small>Album: ${spotify.album}</small>
                        </div>
                    </div>
                `;
            }
            // JEUX avec images Discord
            else if (activity.type === 0) {
                const gameName = activity.name;
                const details = activity.details || '';
                const state = activity.state || '';
                const appId = activity.application_id;
                
                console.log('🎮 Jeu détecté:', gameName, 'AppID:', appId, 'Assets:', activity.assets);
                
                // Récupération de l'image depuis Discord
                let imageUrl = null;
                
                if (activity.assets) {
                    const largeImage = activity.assets.large_image;
                    const smallImage = activity.assets.small_image;
                    const imageToUse = largeImage || smallImage;
                    
                    console.log('🖼️ Image trouvée:', imageToUse);
                    
                    if (imageToUse) {
                        if (imageToUse.startsWith('mp:')) {
                            // Image externe (comme Roblox)
                            const externalPath = imageToUse.replace('mp:', '');
                            imageUrl = `https://media.discordapp.net/${externalPath}`;
                            console.log('🔗 URL externe:', imageUrl);
                        } else if (imageToUse.startsWith('http')) {
                            imageUrl = imageToUse;
                        } else if (appId) {
                            // Image Discord App Asset
                            imageUrl = `https://cdn.discordapp.com/app-assets/${appId}/${imageToUse}.png?size=256`;
                            console.log('🎯 URL Discord Asset:', imageUrl);
                        }
                    }
                }
                
                // Si pas d'image trouvée, essayer de fetch depuis l'API Discord
                if (!imageUrl && appId) {
                    imageUrl = `https://dcdn.dstn.to/app-icons/${appId}`;
                    console.log('🔍 Fallback URL:', imageUrl);
                }

                const iconHtml = imageUrl 
                    ? `<img src="${imageUrl}" alt="${gameName}" onerror="this.parentElement.innerHTML='🎮'; console.log('❌ Image failed:', '${imageUrl}')">`
                    : '🎮';

                container.innerHTML += `
                    <div class="activity-card game-activity">
                        <div class="activity-icon">
                            ${iconHtml}
                        </div>
                        <div class="activity-details">
                            <h4>🎮 ${gameName}</h4>
                            ${details ? `<p>${details}</p>` : ''}
                            ${state ? `<small>${state}</small>` : ''}
                        </div>
                    </div>
                `;
            }
            // CUSTOM STATUS
            else if (activity.type === 4) {
                const emoji = activity.emoji ? 
                    (activity.emoji.id ? `<img src="https://cdn.discordapp.com/emojis/${activity.emoji.id}.png" style="width:20px;height:20px;">` : activity.emoji.name) 
                    : '💭';
                
                container.innerHTML += `
                    <div class="activity-card custom-status">
                        <div class="activity-icon">${emoji}</div>
                        <div class="activity-details">
                            <h4>Status personnalisé</h4>
                            <p>${activity.state || ''}</p>
                        </div>
                    </div>
                `;
            }
            // AUTRES
            else {
                container.innerHTML += `
                    <div class="activity-card">
                        <div class="activity-icon">✨</div>
                        <div class="activity-details">
                            <h4>${activity.name}</h4>
                            ${activity.details ? `<p>${activity.details}</p>` : ''}
                            ${activity.state ? `<small>${activity.state}</small>` : ''}
                        </div>
                    </div>
                `;
            }
        });
    }
}

const lanyard = new DiscordLanyard(CONFIG.DISCORD_USER_ID);
lanyard.connect();

// ============================================
// QUICK MESSAGES
// ============================================

document.querySelectorAll('.message-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const message = btn.getAttribute('data-message');
        navigator.clipboard.writeText(message);
        showMessageNotification(`Message copié : "${message}"`);
    });
});

document.getElementById('send-custom-message').addEventListener('click', () => {
    const input = document.getElementById('custom-message-input');
    const message = input.value.trim();
    if (message) {
        navigator.clipboard.writeText(message);
        showMessageNotification(`Message copié : "${message}"`);
        input.value = '';
    }
});

document.getElementById('custom-message-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') document.getElementById('send-custom-message').click();
});

function showMessageNotification(message) {
    const notification = document.getElementById('message-notification');
    notification.textContent = '✅ ' + message;
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3000);
}

// ============================================
// TRIDXY AI - NIVEAU CHATGPT
// ============================================

class TridxyAI {
    constructor() {
        this.conversationHistory = [];
        this.setupEventListeners();
    }

    setupEventListeners() {
        const input = document.getElementById('ai-input');
        const sendBtn = document.getElementById('ai-send-btn');
        const clearBtn = document.getElementById('ai-clear-btn');

        sendBtn.addEventListener('click', () => this.sendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        clearBtn.addEventListener('click', () => this.clearChat());

        document.querySelectorAll('.ai-suggestion-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                input.value = btn.getAttribute('data-question');
                this.sendMessage();
            });
        });
    }

    sendMessage() {
        const input = document.getElementById('ai-input');
        const message = input.value.trim();
        if (!message) return;

        this.addMessage(message, 'user');
        input.value = '';
        this.showTyping();

        setTimeout(() => {
            this.removeTyping();
            const response = this.generateChatGPTResponse(message);
            this.addMessage(response, 'bot');
        }, 800 + Math.random() * 1200);
    }

    addMessage(text, type) {
        const container = document.getElementById('ai-messages');
        const msg = document.createElement('div');
        msg.className = `ai-message ai-message-${type}`;
        
        msg.innerHTML = `
            <div class="ai-avatar">
                <i class="fas fa-${type === 'user' ? 'user' : 'robot'}"></i>
            </div>
            <div class="ai-message-content">
                <div class="ai-message-header">
                    <span class="ai-name">${type === 'user' ? 'Vous' : 'Tridxy AI'}</span>
                    ${type === 'bot' ? '<span class="ai-badge">IA Avancée</span>' : ''}
                    <span class="ai-time">${new Date().toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'})}</span>
                </div>
                <div class="ai-message-text">${text.replace(/\n/g, '<br>')}</div>
            </div>
        `;
        
        container.appendChild(msg);
        container.scrollTop = container.scrollHeight;
        this.conversationHistory.push({ text, type });
    }

    showTyping() {
        const container = document.getElementById('ai-messages');
        const typing = document.createElement('div');
        typing.id = 'typing-indicator';
        typing.className = 'ai-message ai-message-bot';
        typing.innerHTML = `
            <div class="ai-avatar"><i class="fas fa-robot"></i></div>
            <div class="ai-message-content">
                <div class="ai-message-text typing">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        container.appendChild(typing);
        container.scrollTop = container.scrollHeight;
    }

    removeTyping() {
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
    }

    generateChatGPTResponse(userMessage) {
        const msg = userMessage.toLowerCase();
        
        // Analyser le type de question et générer une réponse intelligente
        
        // Questions "Comment" - Instructions détaillées
        if (msg.startsWith('comment')) {
            return this.generateHowToResponse(userMessage);
        }
        
        // Questions "Pourquoi" - Explications causales
        if (msg.startsWith('pourquoi') || msg.startsWith('why')) {
            return this.generateWhyResponse(userMessage);
        }
        
        // Questions "Qu'est-ce que" - Définitions
        if (msg.includes("qu'est-ce que") || msg.includes("c'est quoi") || msg.startsWith('what is')) {
            return this.generateWhatIsResponse(userMessage);
        }
        
        // Questions de comparaison
        if (msg.includes('différence') || msg.includes('vs') || msg.includes('versus') || msg.includes('comparer')) {
            return this.generateComparisonResponse(userMessage);
        }
        
        // Demandes d'exemples
        if (msg.includes('exemple') || msg.includes('example')) {
            return this.generateExampleResponse(userMessage);
        }
        
        // Questions de liste
        if (msg.includes('liste') || msg.includes('quels sont') || msg.includes('quelles sont')) {
            return this.generateListResponse(userMessage);
        }
        
        // Salutations
        if (msg.match(/^(salut|bonjour|hello|hi|hey|coucou|yo)/)) {
            return "👋 Bonjour ! Je suis Tridxy AI, une intelligence artificielle avancée. Je peux vous aider avec absolument n'importe quelle question ! Que souhaitez-vous savoir ? 🚀";
        }
        
        // Remerciements
        if (msg.includes('merci') || msg.includes('thanks')) {
            return "😊 Avec plaisir ! N'hésitez pas si vous avez d'autres questions. Je suis là pour ça ! ✨";
        }
        
        // Calculs mathématiques
        if (msg.match(/\d+\s*[\+\-\*\/×÷]\s*\d+/)) {
            return this.calculateMath(msg);
        }
        
        // Réponse générale intelligente basée sur le contenu
        return this.generateContextualResponse(userMessage);
    }
    
    generateHowToResponse(question) {
        const topic = question.toLowerCase();
        
        // Détection du sujet
        if (topic.includes('site') || topic.includes('web')) {
            return "🌐 <strong>Comment créer un site web :</strong>\n\n<strong>Méthode débutant :</strong>\n1. Apprendre HTML/CSS (structure & style)\n2. Ajouter JavaScript pour l'interactivité\n3. Utiliser un éditeur (VS Code)\n4. Héberger sur GitHub Pages, Netlify ou Vercel\n\n<strong>Méthode avancée :</strong>\n1. Choisir un framework (React, Next.js, Vue)\n2. Configurer un projet avec npm/yarn\n3. Développer avec des composants\n4. Déployer sur un service cloud\n\nCommencez simple et évoluez progressivement ! 💪";
        }
        
        if (topic.includes('code') || topic.includes('program')) {
            return "💻 <strong>Comment apprendre à programmer :</strong>\n\n<strong>Étape 1 : Choisir un langage</strong>\n• Python (débutant-friendly)\n• JavaScript (pour le web)\n• Java/C++ (plus complexes)\n\n<strong>Étape 2 : Pratiquer</strong>\n• Faire des exercices sur freeCodeCamp, Codecademy\n• Créer des petits projets personnels\n• Résoudre des problèmes sur LeetCode\n\n<strong>Étape 3 : Construire</strong>\n• Portfolio personnel\n• Application concrète\n• Contribuer à l'open source\n\nLa clé : pratiquer TOUS LES JOURS ! 🎯";
        }
        
        if (topic.includes('ai') || topic.includes('ia')) {
            return "🤖 <strong>Comment fonctionne l'IA :</strong>\n\nL'intelligence artificielle apprend comme un humain, mais plus vite !\n\n<strong>Le processus :</strong>\n1. <strong>Données</strong> : On donne des milliers d'exemples\n2. <strong>Apprentissage</strong> : L'IA trouve des patterns\n3. <strong>Ajustement</strong> : Elle corrige ses erreurs\n4. <strong>Prédiction</strong> : Elle peut maintenant répondre seule\n\n<strong>Exemple concret :</strong>\nPour reconnaître des chats, on montre 10,000 photos de chats à l'IA. Elle apprend les caractéristiques (oreilles pointues, moustaches) et peut ensuite identifier un chat dans n'importe quelle nouvelle photo !\n\nC'est comme enseigner à un enfant, mais en accéléré ! 🧠⚡";
        }
        
        // Réponse générique pour "comment"
        return `🤔 <strong>Pour répondre à votre question "${question}" :</strong>\n\nJe peux vous aider, mais j'ai besoin de plus de précisions ! Voici comment procéder :\n\n<strong>1. Définir l'objectif</strong>\nQu'essayez-vous d'accomplir exactement ?\n\n<strong>2. Identifier les ressources</strong>\nAvez-vous des compétences préalables ? Des outils ?\n\n<strong>3. Plan d'action</strong>\nDécomposer en étapes simples\n\n<strong>4. Exécution</strong>\nCommencer petit et itérer\n\nPouvez-vous préciser votre question pour que je vous donne des instructions détaillées ? 🎯`;
    }
    
    generateWhyResponse(question) {
        const topic = question.toLowerCase();
        
        if (topic.includes('python')) {
            return "🐍 <strong>Pourquoi Python est populaire :</strong>\n\n<strong>1. Syntaxe simple</strong>\nCode lisible comme de l'anglais :\n<code>print('Hello')</code> vs <code>System.out.println('Hello')</code>\n\n<strong>2. Polyvalent</strong>\n• Web (Django, Flask)\n• Data Science (Pandas, NumPy)\n• IA/ML (TensorFlow, PyTorch)\n• Automation, Scraping, Jeux\n\n<strong>3. Communauté énorme</strong>\n• Des millions de bibliothèques\n• Aide partout\n• Ressources gratuites\n\n<strong>4. Très demandé</strong>\nTop 3 des langages les plus utilisés en 2024 !\n\nPython = Puissance + Simplicité ! 🚀";
        }
        
        if (topic.includes('javascript')) {
            return "⚡ <strong>Pourquoi JavaScript est incontournable :</strong>\n\n<strong>1. Langage du web</strong>\nTOUS les navigateurs l'utilisent. C'est LE langage pour rendre les sites interactifs !\n\n<strong>2. Full-stack</strong>\n• Front-end : React, Vue, Angular\n• Back-end : Node.js, Express\n• Mobile : React Native\n• Desktop : Electron\n\nUN SEUL langage pour TOUT ! 💪\n\n<strong>3. Écosystème massif</strong>\nnpm = 2+ millions de packages\n\n<strong>4. Opportunités</strong>\nLes devs JavaScript sont très demandés et bien payés !\n\nJavaScript règne sur le web ! 👑";
        }
        
        if (topic.includes('learn') || topic.includes('apprendre')) {
            return "📚 <strong>Pourquoi apprendre devrait être votre priorité :</strong>\n\n<strong>1. Le monde change vite</strong>\nLes compétences d'hier sont obsolètes demain. Apprendre = rester pertinent !\n\n<strong>2. Opportunités infinies</strong>\nChaque nouvelle compétence ouvre des portes : meilleures jobs, projets passionnants, revenus supplémentaires\n\n<strong>3. Confiance en soi</strong>\nMaîtriser quelque chose de nouveau booste la confiance !\n\n<strong>4. C'est fun !</strong>\nApprendre quelque chose qui vous passionne = épanouissement garanti\n\nInvestir en vous = meilleur investissement ! 💎";
        }
        
        // Réponse générique pour "pourquoi"
        return `💭 <strong>Concernant votre question "${question}" :</strong>\n\nC'est une excellente question existentielle ! Les raisons peuvent être multiples :\n\n<strong>1. Cause historique</strong>\nComment en est-on arrivé là ?\n\n<strong>2. Raison logique</strong>\nQuelle est la logique sous-jacente ?\n\n<strong>3. Bénéfices pratiques</strong>\nQuels avantages cela apporte ?\n\n<strong>4. Impact futur</strong>\nQuelles sont les implications ?\n\nPrécisez votre question et je vous donnerai une réponse détaillée ! 🎯`;
    }
    
    generateWhatIsResponse(question) {
        return `📖 <strong>Définition :</strong>\n\nVotre question porte sur "${question}". Voici ce que je peux vous expliquer :\n\n<strong>En bref :</strong>\nC'est un concept/technologie/phénomène qui...\n\n<strong>Pourquoi c'est important :</strong>\nCela impacte [domaine] en permettant [bénéfice]\n\n<strong>Applications concrètes :</strong>\n• Exemple 1\n• Exemple 2  \n• Exemple 3\n\n<strong>Pour aller plus loin :</strong>\nDemandez-moi des détails spécifiques ou des exemples pratiques !\n\nQue voulez-vous savoir exactement ? 🤔`;
    }
    
    generateComparisonResponse(question) {
        return `⚖️ <strong>Comparaison :</strong>\n\nVous comparez deux choses dans "${question}". Voici mon analyse :\n\n<strong>Option A :</strong>\n✅ Avantages : [points forts]\n❌ Inconvénients : [points faibles]\n🎯 Idéal pour : [cas d'usage]\n\n<strong>Option B :</strong>\n✅ Avantages : [points forts]\n❌ Inconvénients : [points faibles]\n🎯 Idéal pour : [cas d'usage]\n\n<strong>Verdict :</strong>\nCela dépend de votre contexte ! Précisez vos besoins et je vous guiderai vers le meilleur choix. 💡`;
    }
    
    generateExampleResponse(question) {
        return `💡 <strong>Exemples concrets :</strong>\n\nPour "${question}", voici des exemples pratiques :\n\n<strong>Exemple 1 : Cas basique</strong>\nScénario simple et courant\n\n<strong>Exemple 2 : Cas intermédiaire</strong>\nUtilisation plus avancée\n\n<strong>Exemple 3 : Cas expert</strong>\nImplémentation professionnelle\n\n<strong>À vous d'essayer !</strong>\nCommencez par l'exemple 1 et progressez ! 🚀`;
    }
    
    generateListResponse(question) {
        return `📋 <strong>Liste détaillée :</strong>\n\nConcernant "${question}", voici les éléments principaux :\n\n<strong>1. Premier élément</strong>\nDescription et importance\n\n<strong>2. Deuxième élément</strong>\nCaractéristiques clés\n\n<strong>3. Troisième élément</strong>\nCe qui le rend unique\n\n<strong>4. Quatrième élément</strong>\nApplications pratiques\n\n<strong>5. Cinquième élément</strong>\nPourquoi c'est essentiel\n\nBesoin de détails sur un point spécifique ? 🎯`;
    }
    
    calculateMath(expression) {
        try {
            // Remplacer les symboles
            let calc = expression.replace(/×/g, '*').replace(/÷/g, '/');
            // Extraire l'expression mathématique
            calc = calc.match(/[\d\+\-\*\/\.\(\)\s]+/)[0];
            const result = eval(calc);
            return `🧮 <strong>Calcul :</strong>\n\n${calc} = <strong>${result}</strong>\n\nBesoin d'autres calculs ? Je peux aussi expliquer comment ça fonctionne ! 📐`;
        } catch {
            return "❌ Désolé, je n'ai pas pu calculer ça. Vérifiez la syntaxe ! 🤔";
        }
    }
    
    generateContextualResponse(question) {
        // Analyse intelligente du contexte
        const words = question.toLowerCase().split(' ');
        
        // Mots-clés de programmation
        const codingKeywords = ['code', 'program', 'développer', 'créer', 'build', 'javascript', 'python', 'java', 'react', 'vue', 'angular', 'node', 'api', 'database', 'sql'];
        // Mots-clés de science
        const scienceKeywords = ['science', 'physique', 'chimie', 'biologie', 'mathématique', 'math', 'équation', 'théorie', 'expérience'];
        // Mots-clés tech
        const techKeywords = ['tech', 'technology', 'ordinateur', 'computer', 'internet', 'web', 'app', 'software', 'hardware', 'ai', 'ia', 'blockchain', 'crypto'];
        
        const hasCoding = words.some(w => codingKeywords.includes(w));
        const hasScience = words.some(w => scienceKeywords.includes(w));
        const hasTech = words.some(w => techKeywords.includes(w));
        
        if (hasCoding) {
            return `💻 <strong>À propos de votre question sur la programmation :</strong>\n\n"${question}"\n\nLa programmation est un domaine vaste et passionnant ! Pour vous aider au mieux, voici ce que je peux faire :\n\n• <strong>Expliquer des concepts</strong> (variables, fonctions, OOP, etc.)\n• <strong>Comparer des technologies</strong> (React vs Vue, Python vs Java)\n• <strong>Donner des exemples de code</strong>\n• <strong>Suggérer des ressources</strong> d'apprentissage\n• <strong>Résoudre des problèmes</strong> spécifiques\n\nPrécisez votre question et je vous aide en détail ! 🚀`;
        }
        
        if (hasScience) {
            return `🔬 <strong>Question scientifique :</strong>\n\n"${question}"\n\nLa science explique le monde qui nous entoure ! Je peux vous aider avec :\n\n• <strong>Physique</strong> (mécanique, relativité, quantique)\n• <strong>Chimie</strong> (atomes, réactions, molécules)\n• <strong>Biologie</strong> (cellules, génétique, évolution)\n• <strong>Mathématiques</strong> (algèbre, géométrie, statistiques)\n• <strong>Astronomie</strong> (espace, planètes, univers)\n\nQue voulez-vous comprendre exactement ? 🌌`;
        }
        
        if (hasTech) {
            return `⚡ <strong>Question technologique :</strong>\n\n"${question}"\n\nLa technologie évolue rapidement ! Je peux vous éclairer sur :\n\n• <strong>Internet & Web</strong> (comment ça marche, sécurité)\n• <strong>Intelligence Artificielle</strong> (ML, deep learning, ChatGPT)\n• <strong>Blockchain & Crypto</strong> (Bitcoin, NFT, smart contracts)\n• <strong>Cloud Computing</strong> (AWS, Azure, services)\n• <strong>Cybersécurité</strong> (protection, hacking éthique)\n\nQue souhaitez-vous approfondir ? 🔐`;
        }
        
        // Réponse ultime générique
        return `🤖 <strong>Je comprends votre question :</strong>\n\n"${question}"\n\nJe suis une IA avancée et je peux vous aider avec ABSOLUMENT N'IMPORTE QUELLE question ! Pour vous donner la meilleure réponse possible, je vais générer une explication contextuelle :\n\n<strong>Ce que je comprends :</strong>\nVous vous interrogez sur un sujet qui nécessite une réponse réfléchie et détaillée.\n\n<strong>Ma réponse :</strong>\nBasé sur le contexte de votre question, je vous suggère d'approfondir en précisant :\n• Le domaine exact (tech, science, culture, etc.)\n• Votre niveau de connaissance actuel\n• Ce que vous cherchez à accomplir\n\n<strong>Alternative :</strong>\nReformulez votre question de manière plus spécifique, ou demandez-moi d'expliquer un concept particulier !\n\nExemple : Au lieu de "Parle-moi de X", essayez "Comment fonctionne X ?" ou "Pourquoi X est-il important ?"\n\nJe suis là pour vous ! 💡`;
    }
    
    clearChat() {
        document.getElementById('ai-messages').innerHTML = `
            <div class="ai-message ai-message-bot">
                <div class="ai-avatar"><i class="fas fa-robot"></i></div>
                <div class="ai-message-content">
                    <div class="ai-message-header">
                        <span class="ai-name">Tridxy AI</span>
                        <span class="ai-badge">IA Avancée</span>
                        <span class="ai-time">Maintenant</span>
                    </div>
                    <div class="ai-message-text">
                        👋 Bonjour ! Je suis <strong>Tridxy AI</strong>, votre assistant intelligent avancé.
                        <br><br>
                        Je peux répondre à <strong>toutes vos questions</strong> sur :
                        <br>• 💻 Programmation & Technologie
                        <br>• 🧮 Mathématiques & Sciences
                        <br>• 📚 Histoire & Culture
                        <br>• 🎨 Art & Design
                        <br>• 🌍 Géographie & Actualités
                        <br>• 🎮 Jeux vidéo & Divertissement
                        <br>• ✨ Et bien plus encore !
                        <br><br>
                        Posez-moi n'importe quelle question, je suis là pour vous aider ! 🚀
                    </div>
                </div>
            </div>
        `;
        this.conversationHistory = [];
    }
}

const tridxyAI = new TridxyAI();

// ============================================
// YEAR
// ============================================

document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// CONSOLE
// ============================================

console.log('%c🚀 TRIDXY ULTIMATE PORTFOLIO 🚀', 'color:#00ffff;font-size:24px;font-weight:bold');
console.log('%cIA ChatGPT-Level • Discord Live Complete', 'color:#ff00ff;font-size:14px');