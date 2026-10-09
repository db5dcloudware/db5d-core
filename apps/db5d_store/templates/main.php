<?php
/** @var array $_ */
$apps = $_['apps'] ?? [];
$isAdmin = $_['isAdmin'] ?? false;
$tierName = $_['tierName'] ?? '🛡️ Entry Tier (1 Core Certified)';
$nonce = \OC::$server->getContentSecurityPolicyNonceManager()->getNonce();

// Discover categories that currently contain applications
$activeCategories = [];
foreach ($apps as $app) {
    $cat = trim($app['category'] ?? '');
    if ($cat !== '') {
        $key = strtolower($cat);
        if (!isset($activeCategories[$key])) {
            $activeCategories[$key] = ucfirst($cat);
        }
    }
}

// Preferred display order for standard categories (only rendered if apps exist)
$preferredOrder = [
    'Office',
    'Productivity',
    'Organization',
    'Files',
    'Multimedia',
    'Security',
    'Tools',
    'Administration',
    'Collaboration',
    'Customization',
    'Integration',
    'Monitoring',
];

$displayCategories = [];
foreach ($preferredOrder as $preferred) {
    $lower = strtolower($preferred);
    if (isset($activeCategories[$lower])) {
        $displayCategories[] = $activeCategories[$lower];
        unset($activeCategories[$lower]);
    }
}
// Any additional dynamic categories
foreach ($activeCategories as $remaining) {
    $displayCategories[] = $remaining;
}
?>

<div id="app" class="db5d-store-container">
    <div class="db5d-header">
        <div class="db5d-header-left">
            <h1 class="db5d-title">⚡ db5D App Arsenal</h1>
            <p class="db5d-subtitle">Curated, resource-tested, and certified applications for your cloud vessel.</p>
        </div>
        <div class="db5d-header-right">
            <span class="db5d-badge-tier"><?php p($tierName); ?></span>
        </div>
    </div>

    <div class="db5d-toolbar">
        <div class="db5d-search-box">
            <svg class="db5d-search-icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" id="db5d-search" placeholder="Search applications...">
        </div>
        <div class="db5d-filter-pills" id="db5d-pills">
            <button type="button" class="db5d-pill active" data-category="all">All</button>
            <?php foreach ($displayCategories as $catName): ?>
                <button type="button" class="db5d-pill" data-category="<?php p($catName); ?>"><?php p($catName); ?></button>
            <?php endforeach; ?>
        </div>
    </div>

    <div class="db5d-grid" id="db5d-grid">
        <?php foreach ($apps as $app): ?>
            <div class="db5d-card" 
                 data-id="<?php p($app['id']); ?>" 
                 data-name="<?php p(strtolower($app['name'])); ?>" 
                 data-summary="<?php p(strtolower($app['summary'])); ?>" 
                 data-category="<?php p($app['category']); ?>"
                 data-installed="<?php echo $app['is_installed'] ? '1' : '0'; ?>">
                
                <div class="db5d-card-header">
                    <div class="db5d-card-icon"><?php echo $app['icon'] ?? '📦'; ?></div>
                    <div class="db5d-card-title-group">
                        <h3 class="db5d-card-title"><?php p($app['name']); ?></h3>
                        <span class="db5d-category-tag"><?php p($app['category']); ?></span>
                    </div>
                </div>

                <div class="db5d-rating-row">
                    <?php if (!empty($app['rating'])): ?>
                        <span class="db5d-stars">⭐ <?php p($app['rating']); ?></span>
                        <span class="db5d-review-count">(<?php p($app['rating_count']); ?> reviews)</span>
                    <?php else: ?>
                        <span class="db5d-unrated">Community Tested</span>
                    <?php endif; ?>
                </div>

                <p class="db5d-card-summary"><?php p($app['summary']); ?></p>

                <div class="db5d-card-footer">
                    <div class="db5d-status-indicator" id="status-<?php p($app['id']); ?>">
                        <?php if (!empty($app['update_version'])): ?>
                            <span class="db5d-badge-update">⚡ Update: v<?php p($app['update_version']); ?></span>
                        <?php elseif ($app['is_installed']): ?>
                            <span class="db5d-badge-installed">✓ Installed <?php if (!empty($app['installed_version'])): ?><small style="opacity:0.85;">v<?php p($app['installed_version']); ?></small><?php endif; ?></span>
                        <?php else: ?>
                            <span class="db5d-badge-available">Available</span>
                        <?php endif; ?>
                    </div>

                    <div class="db5d-action-wrapper" id="actions-<?php p($app['id']); ?>">
                        <?php if (!empty($app['update_version'])): ?>
                            <button type="button" 
                                    class="db5d-btn db5d-btn-update" 
                                    id="btn-update-<?php p($app['id']); ?>" 
                                    data-app-id="<?php p($app['id']); ?>" 
                                    data-action="update">
                                ⚡ Update
                            </button>
                            <button type="button" 
                                    class="db5d-btn db5d-btn-remove db5d-btn-sm" 
                                    id="btn-remove-<?php p($app['id']); ?>" 
                                    data-app-id="<?php p($app['id']); ?>" 
                                    data-action="remove"
                                    title="Remove <?php p($app['name']); ?>">
                                Remove
                            </button>
                        <?php elseif ($app['is_installed']): ?>
                            <button type="button" 
                                    class="db5d-btn db5d-btn-remove" 
                                    id="btn-<?php p($app['id']); ?>" 
                                    data-app-id="<?php p($app['id']); ?>" 
                                    data-action="remove">
                                Remove
                            </button>
                        <?php else: ?>
                            <button type="button" 
                                    class="db5d-btn db5d-btn-install" 
                                    id="btn-<?php p($app['id']); ?>" 
                                    data-app-id="<?php p($app['id']); ?>" 
                                    data-action="install">
                                + Install
                            </button>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</div>

<style>
/* Preserve Nextcloud's cloud wallpaper / theme background */
#content {
    background: transparent !important;
    height: calc(100vh - 50px) !important;
    overflow: hidden !important;
}

#app.db5d-store-container {
    display: block !important;
    position: relative !important;
    width: 100% !important;
    height: 100% !important;
    max-height: calc(100vh - 50px) !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    -webkit-overflow-scrolling: touch !important;
    background: transparent !important;
    box-sizing: border-box !important;
    max-width: 1400px;
    margin: 0 auto;
    padding: 28px 36px 120px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    color: var(--color-main-text, #1e293b);
}

.db5d-header {
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.4) !important;
    padding-bottom: 20px !important;
    margin-bottom: 24px !important;
    width: 100% !important;
}
.db5d-title {
    font-size: 26px;
    font-weight: 700;
    margin: 0 0 6px 0;
    color: #000000 !important;
    text-shadow: 0 1px 2px rgba(255, 255, 255, 0.6);
}
.db5d-subtitle {
    font-size: 17px !important;
    color: #000000 !important;
    margin: 0;
    font-weight: 600;
    text-shadow: 0 1px 3px rgba(255, 255, 255, 0.8), 0 0 6px rgba(255, 255, 255, 0.6);
}
.db5d-badge-tier {
    background: #0284c7;
    color: #fff;
    padding: 7px 16px;
    border-radius: 20px;
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.3px;
    box-shadow: 0 2px 8px rgba(2, 132, 199, 0.35);
}
.db5d-toolbar {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 16px !important;
    align-items: center !important;
    justify-content: space-between !important;
    margin-bottom: 26px !important;
    width: 100% !important;
}
.db5d-search-box {
    position: relative !important;
    display: inline-flex !important;
    align-items: center !important;
}
.db5d-search-icon {
    position: absolute !important;
    left: 13px !important;
    color: #64748b !important;
    pointer-events: none !important;
    width: 16px !important;
    height: 16px !important;
    z-index: 2 !important;
    transition: color 0.2s ease !important;
}
.db5d-search-box:focus-within .db5d-search-icon {
    color: #0284c7 !important;
}
.db5d-search-box input {
    width: 320px;
    max-width: 100%;
    padding: 10px 16px 10px 38px !important;
    border-radius: 8px;
    border: 1px solid rgba(0, 0, 0, 0.15) !important;
    background: #ffffff !important;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: #000000 !important;
    font-size: 14px;
    outline: none;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
    transition: border-color 0.2s, box-shadow 0.2s;
}
.db5d-search-box input::placeholder {
    color: #64748b !important;
    opacity: 1 !important;
}
.db5d-search-box input:focus {
    border-color: #0284c7 !important;
    background: #ffffff !important;
    box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.2) !important;
}
.db5d-filter-pills {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 8px !important;
}
.db5d-pill {
    background: #ffffff !important;
    background-color: #ffffff !important;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(0, 0, 0, 0.15) !important;
    color: #000000 !important;
    padding: 7px 16px;
    border-radius: 20px;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.06);
    transition: all 0.15s ease;
}
.db5d-pill:hover {
    background: #f1f5f9 !important;
    background-color: #f1f5f9 !important;
    color: #000000 !important;
    border-color: rgba(0, 0, 0, 0.25) !important;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
}
.db5d-pill.active {
    background: #0f172a !important;
    background-color: #0f172a !important;
    color: #ffffff !important;
    border-color: #0f172a !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.3);
}

/* Beautiful responsive grid of cards */
.db5d-grid {
    display: grid !important;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)) !important;
    gap: 22px !important;
    width: 100% !important;
}
.db5d-card {
    background: rgba(255, 255, 255, 0.90);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.7);
    border-radius: 12px;
    padding: 22px;
    display: flex;
    flex-direction: column;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    box-sizing: border-box;
}
.db5d-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
}
.db5d-card.db5d-hidden {
    display: none !important;
}
.db5d-card-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
}
.db5d-card-icon {
    font-size: 28px;
    line-height: 1;
}
.db5d-card-title-group {
    flex: 1;
}
.db5d-card-title {
    font-size: 17px;
    font-weight: 700;
    margin: 0 0 2px 0;
    color: #000000 !important;
}
.db5d-category-tag {
    font-size: 11px;
    text-transform: uppercase;
    font-weight: 700;
    color: #334155 !important;
    letter-spacing: 0.5px;
}
.db5d-rating-row {
    font-size: 13px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 6px;
}
.db5d-stars {
    font-weight: 700;
    color: #d97706;
}
.db5d-review-count {
    color: #475569;
    font-size: 12px;
}
.db5d-unrated {
    color: #475569;
    font-size: 12px;
}
.db5d-card-summary {
    font-size: 13.5px;
    line-height: 1.5;
    color: #1e293b !important;
    margin: 0 0 20px 0;
    flex: 1;
}
.db5d-card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    padding-top: 14px;
}
.db5d-badge-installed {
    display: inline-flex;
    align-items: center;
    background: #dcfce7;
    color: #15803d;
    font-size: 12px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 12px;
}
.db5d-badge-update {
    display: inline-flex;
    align-items: center;
    background: #fef3c7;
    color: #b45309;
    font-size: 11.5px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 12px;
    border: 1px solid #fde68a;
}
.db5d-badge-available {
    display: inline-flex;
    align-items: center;
    background: #f1f5f9;
    color: #64748b;
    font-size: 12px;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 12px;
}
.db5d-btn {
    padding: 7px 16px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.15s ease;
}
.db5d-btn-update {
    background: #d97706;
    color: #ffffff;
    box-shadow: 0 2px 6px rgba(217, 119, 6, 0.3);
}
.db5d-btn-update:hover {
    background: #b45309;
}
.db5d-btn-sm {
    padding: 6px 10px;
    font-size: 12px;
    margin-left: 6px;
}
.db5d-btn-install {
    background: #0284c7;
    color: #ffffff;
}
.db5d-btn-install:hover {
    background: #0369a1;
}
.db5d-btn-remove {
    background: #fee2e2;
    color: #b91c1c;
    border: 1px solid #fecaca;
}
.db5d-btn-remove:hover {
    background: #ef4444;
    color: #ffffff;
    border-color: #ef4444;
}
.db5d-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

/* High contrast text enforcement */
.db5d-card-title {
    color: #000000 !important;
}
.db5d-card-summary {
    color: #1e293b !important;
}
</style>

<script nonce="<?php p($nonce); ?>">
/**
 * db5D App Arsenal - Event Delegator (CSP-Safe with Request Nonce)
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
        // Search listener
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
</script>
