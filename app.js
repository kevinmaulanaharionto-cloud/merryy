// ============================================
// PULSE — Console (Lobby + Game Launcher)
// Games load via iframe. GPS sent via postMessage.
// ============================================

let playerPos = null;
let gameIframe = null;

// === GPS ===
const GPS = {
    callbacks: [],
    init() {
        if (!navigator.geolocation) { this._fallback(); return; }
        navigator.geolocation.getCurrentPosition(
            (p) => { playerPos = { lat: p.coords.latitude, lng: p.coords.longitude }; this._watch(); Lobby.start(); },
            () => this._fallback(),
            { enableHighAccuracy: true, timeout: 8000 }
        );
    },
    _watch() {
        navigator.geolocation.watchPosition(
            (p) => { playerPos = { lat: p.coords.latitude, lng: p.coords.longitude }; this.callbacks.forEach(cb => cb(playerPos)); },
            () => {}, { enableHighAccuracy: true, maximumAge: 3000 }
        );
    },
    _fallback() {
        document.getElementById('splash-status').textContent = 'Using default location';
        playerPos = { lat: -0.9471, lng: 100.4172 };
        setTimeout(() => Lobby.start(), 800);
    },
    onUpdate(cb) { this.callbacks.push(cb); },
};

// === LOBBY ===
const Lobby = {
    map: null, marker: null, following: true,

    start() {
        const sp = document.getElementById('splash');
        sp.classList.add('fade-out');
        setTimeout(() => sp.classList.add('hidden'), 600);
        this._show('lobby');
        this._initMap();
        this._renderCatalog();
        this._bind();
        GPS.onUpdate(pos => this._onGPS(pos));
    },

    _show(id) {
        document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
        document.getElementById(id).classList.remove('hidden');
    },

    _initMap() {
        this.map = L.map('lobby-map', { zoomControl: false, attributionControl: false, center: [playerPos.lat, playerPos.lng], zoom: 16 });
        // Menggunakan Esri World Imagery untuk tampilan satelit normal
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19 }).addTo(this.map);
        const icon = L.divIcon({
            html: '<div style="position:relative"><div class="p-ring"></div><div class="p-ring p-ring-2"></div><div class="p-dot"></div></div>',
            className: '', iconSize: [60, 60], iconAnchor: [30, 30],
        });
        this.marker = L.marker([playerPos.lat, playerPos.lng], { icon, zIndexOffset: 1000 }).addTo(this.map);
        this.map.on('dragstart', () => { this.following = false; });
    },

    _onGPS(pos) {
        if (this.marker) this.marker.setLatLng([pos.lat, pos.lng]);
        if (this.following && this.map) this.map.panTo([pos.lat, pos.lng], { animate: true, duration: 0.3 });
        // Forward GPS to active game iframe
        if (gameIframe) {
            gameIframe.contentWindow.postMessage({ type: 'pulse:gps', lat: pos.lat, lng: pos.lng }, '*');
        }
    },

    _renderCatalog() {
        const list = document.getElementById('catalog-list');
        list.innerHTML = '';
        GAME_CATALOG.forEach(g => {
            const card = document.createElement('div');
            card.className = `g-card ${g.status === 'coming_soon' ? 'soon' : ''}`;
            card.innerHTML = `
                <div class="g-icon" style="background:${g.color}12;color:${g.color}">${g.icon}</div>
                <div class="g-info">
                    <div class="g-name" style="color:${g.color}">${g.name}</div>
                    <div class="g-tag">${g.tagline}</div>
                    <span class="g-badge ${g.status === 'live' ? 'live' : 'soon-b'}">${g.status === 'live' ? '● LIVE' : 'COMING SOON'}</span>
                </div>
                ${g.status === 'live' ? '<span class="g-arrow">›</span>' : ''}
            `;
            if (g.status === 'live' && g.url) card.addEventListener('click', () => this._launch(g));
            list.appendChild(card);
        });
    },

    _launch(game) {
        document.getElementById('game-name').textContent = game.name;
        document.getElementById('game-name').style.color = game.color;
        this._show('game-screen');
        
        const catalogEl = document.getElementById('catalog');
        if (catalogEl) catalogEl.classList.remove('open');

        // Create iframe — load the game cartridge
        const container = document.getElementById('game-container');
        container.innerHTML = '';
        gameIframe = document.createElement('iframe');
        gameIframe.src = game.url;
        gameIframe.style.cssText = 'width:100%;height:100%;border:none;';
        gameIframe.setAttribute('allow', 'geolocation');
        container.appendChild(gameIframe);

        // Send initial position once iframe loads
        gameIframe.addEventListener('load', () => {
            gameIframe.contentWindow.postMessage({ type: 'pulse:init', lat: playerPos.lat, lng: playerPos.lng }, '*');
        });
    },

    returnToLobby() {
        // Destroy iframe
        gameIframe = null;
        document.getElementById('game-container').innerHTML = '';

        this._show('lobby');
        if (this.map) setTimeout(() => { this.map.invalidateSize(); this.map.setView([playerPos.lat, playerPos.lng], 16); }, 100);
    },

    _bind() {
        document.getElementById('center-btn').addEventListener('click', () => {
            this.following = true;
            if (playerPos) this.map.flyTo([playerPos.lat, playerPos.lng], 16, { duration: 0.4 });
        });
        document.getElementById('back-btn').addEventListener('click', () => this.returnToLobby());
        
        document.getElementById('open-catalog-btn').addEventListener('click', () => {
            document.getElementById('catalog').classList.add('open');
        });
        document.getElementById('close-catalog-btn').addEventListener('click', () => {
            document.getElementById('catalog').classList.remove('open');
        });

        this.map.on('click', (e) => {
            if (e.originalEvent.ctrlKey) {
                playerPos = { lat: e.latlng.lat, lng: e.latlng.lng };
                GPS.callbacks.forEach(cb => cb(playerPos));
            }
        });
    },
};

document.addEventListener('DOMContentLoaded', () => GPS.init());
