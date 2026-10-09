/**
 * db5D App Arsenal - Client Store Interaction Handler
 * Certified CSP-compliant, zero inline handlers, unified delegation.
 */
(function () {
    if (window.__db5d_store_initialized) return;
    window.__db5d_store_initialized = true;

    let currentCategory = 'all';

    function filterArsenal() {
        const searchInput = document.getElementById('db5d-search');
        const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
        const cards = document.querySelectorAll('.db5d-card');

        cards.forEach(function (card) {
            const name = card.getAttribute('data-name') || '';
            const summary = card.getAttribute('data-summary') || '';
            const cat = card.getAttribute('data-category') || '';

            const matchesQuery = !query || name.includes(query) || summary.includes(query);
            const matchesCat = currentCategory === 'all' || cat.toLowerCase() === currentCategory.toLowerCase();

            if (matchesQuery && matchesCat) {
                card.classList.remove('db5d-hidden');
                card.style.display = 'flex';
            } else {
                card.classList.add('db5d-hidden');
                card.style.display = 'none';
            }
        });
    }

    async function handleToggle(btn) {
        const appId = btn.getAttribute('data-app-id');
        const action = btn.getAttribute('data-action');
        if (!appId || !action) return;

        const statusElem = document.getElementById('status-' + appId);
        const actionsElem = document.getElementById('actions-' + appId);
        btn.disabled = true;
        const origText = btn.innerText;

        if (action === 'install') btn.innerText = '⏳ Installing...';
        else if (action === 'update') btn.innerText = '⏳ Updating...';
        else btn.innerText = '⏳ Removing...';

        try {
            let url = '/index.php/apps/db5d_store/toggle';
            if (typeof OC !== 'undefined' && typeof OC.generateUrl === 'function') {
                url = OC.generateUrl('/apps/db5d_store/toggle');
            }

            let token = '';
            if (typeof OC !== 'undefined' && OC.requestToken) {
                token = OC.requestToken;
            } else {
                const meta = document.querySelector('head > meta[name="csrf-token"]');
                if (meta) token = meta.getAttribute('content');
            }

            const res = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'requesttoken': token
                },
                body: JSON.stringify({ app_id: appId, action: action })
            });

            if (!res.ok) {
                const errText = await res.text();
                throw new Error('HTTP ' + res.status + ': ' + errText);
            }

            const data = await res.json();
            if (data.status === 'success') {
                if (data.is_installed) {
                    const versionText = data.version ? (' <small style="opacity:0.85;">v' + data.version + '</small>') : '';
                    if (statusElem) statusElem.innerHTML = '<span class="db5d-badge-installed">✓ Installed' + versionText + '</span>';
                    if (actionsElem) {
                        actionsElem.innerHTML = '<button type="button" class="db5d-btn db5d-btn-remove" id="btn-' + appId + '" data-app-id="' + appId + '" data-action="remove">Remove</button>';
                    }
                } else {
                    if (statusElem) statusElem.innerHTML = '<span class="db5d-badge-available">Available</span>';
                    if (actionsElem) {
                        actionsElem.innerHTML = '<button type="button" class="db5d-btn db5d-btn-install" id="btn-' + appId + '" data-app-id="' + appId + '" data-action="install">+ Install</button>';
                    }
                }
            } else {
                alert('Action failed: ' + (data.message || data.output || 'Unknown error'));
                btn.innerText = origText;
            }
        } catch (e) {
            alert('Error during ' + action + ': ' + e.message);
            btn.innerText = origText;
        } finally {
            btn.disabled = false;
        }
    }

    function init() {
        // Search input delegation
        document.addEventListener('input', function (e) {
            if (e.target && e.target.id === 'db5d-search') {
                filterArsenal();
            }
        });

        // Click delegation
        document.addEventListener('click', function (e) {
            // Category filter pills
            const pill = e.target.closest('.db5d-pill');
            if (pill) {
                e.preventDefault();
                document.querySelectorAll('.db5d-pill').forEach(function (p) {
                    p.classList.remove('active');
                });
                pill.classList.add('active');
                currentCategory = pill.getAttribute('data-category') || 'all';
                filterArsenal();
                return;
            }

            // Install / Remove action buttons
            const btn = e.target.closest('.db5d-btn');
            if (btn) {
                e.preventDefault();
                handleToggle(btn);
                return;
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
