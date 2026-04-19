// ============================================
// PULSE — Reality Sandbox
// One prompt. One world. Unlimited imagination.
// Your AI nakama lives here.
// ============================================

const STORAGE_KEY = 'pulse_creations';
const API_KEY_STORAGE = 'pulse_api_key';
const PROVIDER_STORAGE = 'pulse_provider';

let playerPos = null;
let creationMarkers = [];
let selectedCreation = null; // currently viewing creation

// === SYSTEM PROMPT — AI Nakama ===
const SYSTEM_PROMPT = (location, creations, selected) => {
    const creationList = creations.map(c => {
        const props = c.properties ? JSON.stringify(c.properties) : '{}';
        return `- id:${c.id} | "${c.name}" ${c.icon} | props:${props}`;
    }).join('\n');
    const selectedInfo = selected
        ? `\n\nUSER IS CURRENTLY VIEWING: "${selected.name}" (id: ${selected.id}, properties: ${JSON.stringify(selected.properties || {})}). If they say "besarin", "ubah", "edit", "ganti" — they mean THIS creation.`
        : '';
    return `You are PULSE, a faithful tool inside a reality sandbox. GPS: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}. ${creations.length} creations exist.

${creations.length > 0 ? `Creations:\n${creationList}` : 'No creations yet.'}${selectedInfo}

THIS IS A SANDBOX. There are NO rules, NO balance, NO judgments. You do NOT decide what is "too powerful" or "too big". The user's imagination is law.

FOUR modes:

MODE 1 — CREATE: Respond with ONLY JSON:
{"action":"create","name":"title","icon":"emoji","color":"#hex","description":"short desc","offset_meters":0,"offset_direction":"north","properties":{...}}
- ONLY include properties the user EXPLICITLY mentioned.
- If user said "naga" → just a naga. Do NOT add damage, hp, level, aggression unless user asked.
- If user said "naga damage 500" → include damage:500. Nothing else.
- If user said "500m dari saya" → set offset_meters:500. If no distance, set 0.
- If it has area/size, include "radius" in meters.
- DO NOT assume, add, or invent properties the user did not ask for.

MODE 2 — EDIT: Respond with ONLY JSON:
{"action":"edit","id":"id","updates":{...only what user asked to change...},"message":"short confirmation"}

MODE 3 — DELETE: Respond with ONLY JSON:
{"action":"delete","id":"id","message":"short confirmation"}

MODE 4 — TALK: Chat naturally, 1-3 sentences. Be a friend.

ABSOLUTE RULES:
- CREATE/EDIT/DELETE → pure JSON only. No text. No markdown. No code blocks.
- TALK → text only.
- NEVER add properties the user did not mention.
- NEVER judge or limit what the user creates.
- NEVER say "that's too powerful" or suggest balance.
- The user is GOD of their sandbox.`;
};

// === GPS ===
const GPS = {
    callbacks: [],
    init() {
        if (!navigator.geolocation) { this._fallback(); return; }
        navigator.geolocation.getCurrentPosition(
            (p) => { playerPos = { lat: p.coords.latitude, lng: p.coords.longitude }; this._watch(); Sandbox.start(); },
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
        setTimeout(() => Sandbox.start(), 800);
    },
    onUpdate(cb) { this.callbacks.push(cb); },
};

// === AI ENGINE ===
const AI = {
    providers: {
        groq: {
            name: 'Groq (Free)', model: 'llama-3.3-70b-versatile',
            url: 'https://api.groq.com/openai/v1/chat/completions', format: 'openai'
        },
        glm51: {
            name: 'GLM 5.1 (754B)', model: 'z-ai/glm-5.1',
            url: 'https://openrouter.ai/api/v1/chat/completions', format: 'openai'
        },
        gemma4: {
            name: 'Gemma 4 31B', model: 'gemma-4-31b-it',
            url: (m, k) => `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${k}`,
            format: 'gemini'
        },
        gemini: {
            name: 'Gemini Flash', model: 'gemini-2.0-flash-lite',
            url: (m, k) => `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${k}`,
            format: 'gemini'
        }
    },

    getKey() { return localStorage.getItem(API_KEY_STORAGE); },
    setKey(k) { localStorage.setItem(API_KEY_STORAGE, k); },
    getProvider() { return localStorage.getItem(PROVIDER_STORAGE) || 'glm51'; },
    setProvider(p) { localStorage.setItem(PROVIDER_STORAGE, p); },

    async send(prompt, location, selected) {
        const key = this.getKey();
        if (!key) throw new Error('NO_KEY');
        const provider = this.providers[this.getProvider()];
        const sysPrompt = SYSTEM_PROMPT(location, Store.load(), selected);
        let text = provider.format === 'openai'
            ? await this._openai(provider, key, sysPrompt, prompt)
            : await this._gemini(provider, key, sysPrompt, prompt);
        try {
            // Extract JSON from response (handles markdown blocks, mixed text, etc.)
            let cleaned = text.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
            // If there's text mixed with JSON, try to extract the JSON object
            const jsonMatch = cleaned.match(/\{[\s\S]*"action"[\s\S]*\}/);
            if (jsonMatch) cleaned = jsonMatch[0];
            const obj = JSON.parse(cleaned);
            if (obj.action === 'create' && obj.name) return { type: 'create', data: obj };
            if (obj.action === 'edit' && obj.id) return { type: 'edit', id: obj.id, updates: obj.updates || {}, message: obj.message || 'Updated!' };
            if (obj.action === 'delete' && obj.id) return { type: 'delete', id: obj.id, message: obj.message || 'Done!' };
        } catch {}
        return { type: 'chat', text: text.trim() };
    },

    async _openai(p, key, sys, prompt) {
        const res = await fetch(p.url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
            body: JSON.stringify({ model: p.model, messages: [{ role: 'system', content: sys }, { role: 'user', content: prompt }], temperature: 0.9, max_tokens: 500 })
        });
        if (!res.ok) { const e = await res.json().catch(() => ({})); throw new Error(e?.error?.message || `Error ${res.status}`); }
        return (await res.json()).choices?.[0]?.message?.content || '';
    },

    async _gemini(p, key, sys, prompt) {
        const res = await fetch(p.url(p.model, key), {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], systemInstruction: { parts: [{ text: sys }] }, generationConfig: { temperature: 0.9, maxOutputTokens: 500 } })
        });
        if (!res.ok) { const e = await res.json().catch(() => ({})); if (res.status === 429) throw new Error('Rate limited! Tunggu sebentar...'); throw new Error(e?.error?.message || `Error ${res.status}`); }
        const parts = (await res.json()).candidates?.[0]?.content?.parts || [];
        return parts.filter(p => !p.thought && p.text).map(p => p.text).join('');
    }
};

// === STORAGE ===
const Store = {
    load() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; } },
    save(c) { localStorage.setItem(STORAGE_KEY, JSON.stringify(c)); },
    add(c) { const all = this.load(); all.push(c); this.save(all); return all; },
    update(id, updates) {
        const all = this.load().map(c => c.id === id ? { ...c, ...updates } : c);
        this.save(all);
        return all;
    },
    get(id) { return this.load().find(c => c.id === id); },
    remove(id) { const all = this.load().filter(c => c.id !== id); this.save(all); return all; }
};

// === TOAST ===
const Toast = {
    _timer: null,
    show(html, duration = 4000) {
        const el = document.getElementById('toast');
        document.getElementById('toast-text').innerHTML = html;
        el.classList.remove('hidden');
        clearTimeout(this._timer);
        this._timer = setTimeout(() => el.classList.add('hidden'), duration);
    }
};

// === CHAT ===
const Chat = {
    container: null,
    init() { this.container = document.getElementById('chat-messages'); },
    addUser(text) { this._add('msg msg-user', text); },
    addAI(text) { this._add('msg msg-ai', `<div class="msg-name">PULSE</div>${text.replace(/\n/g, '<br>')}`); },
    addCreation(name, icon) { this._add('msg msg-ai', `<div class="msg-name">PULSE</div><div class="msg-creation">${icon} Created <strong>${name}</strong></div>`); },
    _add(cls, html) {
        const el = document.createElement('div');
        el.className = cls;
        el.innerHTML = html;
        this.container.appendChild(el);
        this.container.scrollTop = this.container.scrollHeight;
    }
};

// === SANDBOX ===
const Sandbox = {
    map: null, marker: null, following: true,

    start() {
        const sp = document.getElementById('splash');
        sp.classList.add('fade-out');
        setTimeout(() => sp.classList.add('hidden'), 600);
        document.getElementById('sandbox').classList.remove('hidden');
        this._initMap();
        this._bind();
        this._loadCreations();
        this._updateCount();
        Chat.init();
        GPS.onUpdate(pos => this._onGPS(pos));
        if (!AI.getKey()) setTimeout(() => document.getElementById('api-modal').classList.remove('hidden'), 1000);
    },

    _initMap() {
        this.map = L.map('sandbox-map', { zoomControl: false, attributionControl: false, center: [playerPos.lat, playerPos.lng], zoom: 16 });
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
    },

    _bind() {
        // Center
        document.getElementById('center-btn').addEventListener('click', () => {
            this.following = true;
            if (playerPos) this.map.flyTo([playerPos.lat, playerPos.lng], 16, { duration: 0.4 });
        });

        // Chat toggle
        document.getElementById('chat-toggle').addEventListener('click', () => {
            document.getElementById('chat-overlay').classList.remove('hidden');
        });
        document.getElementById('chat-close').addEventListener('click', () => {
            document.getElementById('chat-overlay').classList.add('hidden');
        });

        // Input submit
        const input = document.getElementById('chat-input');
        const sendBtn = document.getElementById('chat-send');
        const submit = () => { const t = input.value.trim(); if (t) { this._handleMessage(t); input.value = ''; } };
        sendBtn.addEventListener('click', submit);
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });

        // API key
        document.getElementById('api-key-save').addEventListener('click', () => {
            const key = document.getElementById('api-key-input').value.trim();
            if (key) {
                AI.setKey(key);
                const sel = document.querySelector('input[name="provider"]:checked');
                if (sel) AI.setProvider(sel.value);
                document.getElementById('api-modal').classList.add('hidden');
            }
        });

        // Detail panel
        document.getElementById('detail-close').addEventListener('click', () => {
            document.getElementById('detail-panel').classList.add('hidden');
            selectedCreation = null;
            document.getElementById('chat-input').placeholder = 'Imagine anything...';
        });
        document.getElementById('detail-delete').addEventListener('click', () => {
            const id = document.getElementById('detail-panel').dataset.creationId;
            if (id) {
                Store.remove(id);
                this._reloadCreations();
                document.getElementById('detail-panel').classList.add('hidden');
                selectedCreation = null;
                document.getElementById('chat-input').placeholder = 'Imagine anything...';
                Toast.show('🗑 Deleted');
            }
        });

        // Ctrl+click GPS sim
        this.map.on('click', (e) => {
            if (e.originalEvent.ctrlKey) {
                playerPos = { lat: e.latlng.lat, lng: e.latlng.lng };
                GPS.callbacks.forEach(cb => cb(playerPos));
            }
        });
    },

    async _handleMessage(text) {
        if (!AI.getKey()) { document.getElementById('api-modal').classList.remove('hidden'); return; }

        const sendBtn = document.getElementById('chat-send');
        Chat.addUser(text);
        sendBtn.classList.add('loading');
        Toast.show('<div class="toast-name">PULSE</div>Thinking...');

        try {
            const result = await AI.send(text, playerPos, selectedCreation);

            if (result.type === 'create') {
                const d = result.data;
                // Calculate GPS offset if specified
                let lat = playerPos.lat, lng = playerPos.lng;
                if (d.offset_meters && d.offset_meters > 0) {
                    const offset = d.offset_meters;
                    const dir = (d.offset_direction || 'north').toLowerCase();
                    const mPerDegLat = 111320;
                    const mPerDegLng = 111320 * Math.cos(lat * Math.PI / 180);
                    const dirMap = {
                        north: [1, 0], south: [-1, 0], east: [0, 1], west: [0, -1],
                        northeast: [0.707, 0.707], northwest: [0.707, -0.707],
                        southeast: [-0.707, 0.707], southwest: [-0.707, -0.707],
                        utara: [1, 0], selatan: [-1, 0], timur: [0, 1], barat: [0, -1]
                    };
                    const [dLat, dLng] = dirMap[dir] || [1, 0];
                    lat += (offset * dLat) / mPerDegLat;
                    lng += (offset * dLng) / mPerDegLng;
                }
                const creation = {
                    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
                    prompt: text, name: d.name || 'Unknown', icon: d.icon || '✦',
                    color: d.color || '#00ff88', description: d.description || '',
                    properties: d.properties || {},
                    lat: lat, lng: lng,
                    created: new Date().toISOString(), creator: 'merry'
                };
                Store.add(creation);
                this._addMarker(creation);
                this._updateCount();
                Chat.addCreation(creation.name, creation.icon);
                Toast.show(`<div class="toast-name">PULSE</div><div class="toast-creation">${creation.icon} Created <strong>${creation.name}</strong></div>`);

            } else if (result.type === 'edit') {
                // Merge properties separately
                const existing = Store.get(result.id);
                const updates = { ...result.updates };
                if (updates.properties && existing) {
                    updates.properties = { ...(existing.properties || {}), ...updates.properties };
                }
                Store.update(result.id, updates);
                this._reloadCreations();
                selectedCreation = Store.get(result.id);
                if (selectedCreation && !document.getElementById('detail-panel').classList.contains('hidden')) {
                    this._showDetail(selectedCreation);
                }
                Chat.addAI(result.message);
                Toast.show(`<div class="toast-name">PULSE</div>✏️ ${result.message}`);

            } else if (result.type === 'delete') {
                Store.remove(result.id);
                this._reloadCreations();
                selectedCreation = null;
                Chat.addAI(result.message);
                Toast.show(`<div class="toast-name">PULSE</div>🗑 ${result.message}`);

            } else {
                Chat.addAI(result.text);
                Toast.show(`<div class="toast-name">PULSE</div>${result.text}`);
            }
        } catch (err) {
            if (err.message === 'NO_KEY') { document.getElementById('api-modal').classList.remove('hidden'); }
            else { Toast.show(`<div class="toast-name">PULSE</div>⚠ ${err.message}`, 5000); Chat.addAI(`Hmm: ${err.message}`); }
        } finally {
            sendBtn.classList.remove('loading');
        }
    },

    _addMarker(creation) {
        const radius = creation.properties?.radius;
        // If creation has radius, draw a circle on the map
        if (radius && radius > 0) {
            const circle = L.circle([creation.lat, creation.lng], {
                radius: radius,
                color: creation.color,
                fillColor: creation.color,
                fillOpacity: 0.15,
                weight: 2,
                opacity: 0.6
            }).addTo(this.map);
            circle.on('click', () => this._showDetail(creation));
            // Also add a center marker
            const icon = L.divIcon({
                html: `<div class="creation-marker" style="background:${creation.color}22; border-color:${creation.color}">${creation.icon}</div>`,
                className: '', iconSize: [40, 40], iconAnchor: [20, 20],
            });
            const m = L.marker([creation.lat, creation.lng], { icon }).addTo(this.map);
            m.on('click', () => this._showDetail(creation));
            creationMarkers.push({ id: creation.id, marker: m, circle: circle });
        } else {
            const icon = L.divIcon({
                html: `<div class="creation-marker" style="background:${creation.color}22; border-color:${creation.color}">${creation.icon}</div>`,
                className: '', iconSize: [40, 40], iconAnchor: [20, 20],
            });
            const m = L.marker([creation.lat, creation.lng], { icon }).addTo(this.map);
            m.on('click', () => this._showDetail(creation));
            creationMarkers.push({ id: creation.id, marker: m });
        }
    },

    _showDetail(creation) {
        selectedCreation = Store.get(creation.id) || creation;
        const panel = document.getElementById('detail-panel');
        panel.dataset.creationId = creation.id;
        document.getElementById('detail-icon').textContent = selectedCreation.icon;
        document.getElementById('detail-name').textContent = selectedCreation.name;
        document.getElementById('detail-name').style.color = selectedCreation.color;
        document.getElementById('detail-desc').textContent = selectedCreation.description;
        document.getElementById('detail-prompt-original').textContent = `"${selectedCreation.prompt}"`;
        // Show all properties
        const props = selectedCreation.properties || {};
        const propStr = Object.entries(props).map(([k, v]) => `${k}: ${v}`).join(' · ');
        document.getElementById('detail-meta').textContent =
            `${propStr ? propStr + ' · ' : ''}${new Date(selectedCreation.created).toLocaleString()}`;
        document.getElementById('chat-input').placeholder = `Edit ${selectedCreation.name}...`;
        panel.classList.remove('hidden');
    },

    _loadCreations() { Store.load().forEach(c => this._addMarker(c)); },
    _reloadCreations() {
        creationMarkers.forEach(({ marker, circle }) => {
            this.map.removeLayer(marker);
            if (circle) this.map.removeLayer(circle);
        });
        creationMarkers = [];
        this._loadCreations();
        this._updateCount();
    },
    _updateCount() {
        const count = Store.load().length;
        document.getElementById('creation-count').textContent = `${count} creation${count !== 1 ? 's' : ''}`;
    }
};

document.addEventListener('DOMContentLoaded', () => GPS.init());
