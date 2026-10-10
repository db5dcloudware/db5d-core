<?php
/**
 * 🛡️ DB5D SOVEREIGN CORE: POINT DEFENSE EGRESS UMBRELLA BANNER
 * 
 * Automatically rendered across Nextcloud when Sentinel detects that the vessel's
 * daily fair-use egress quota has been reached and kernel traffic control is active.
 */

$umbrellaIndicator = '/tmp/db5d_umbrella_throttled';
if (!file_exists($umbrellaIndicator)) {
    $umbrellaIndicator = '/run/db5d_umbrella_throttled';
}

if (file_exists($umbrellaIndicator)) {
    $umbrellaRaw = @file_get_contents($umbrellaIndicator);
    $umbrellaData = json_decode($umbrellaRaw, true) ?: [];
    $capGb = (int) ($umbrellaData['cap_gb'] ?? 20);
    $rate = htmlspecialchars($umbrellaData['rate'] ?? '512kbit', ENT_QUOTES, 'UTF-8');
?>
<div id="db5d-egress-umbrella-banner" role="alert" style="
    background: linear-gradient(90deg, #996515 0%, #b8860b 100%);
    color: #ffffff;
    padding: 10px 20px;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    z-index: 100000;
    position: relative;
    border-bottom: 2px solid rgba(0, 0, 0, 0.2);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
">
    <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
        <span style="font-size: 18px; line-height: 1;">🛡️</span>
        <span>
            <strong>Point Defense Egress Ceiling Reached (<?= $capGb ?> GB/day).</strong> 
            Your vessel is currently speed-paced (<?= $rate ?>) for fair usage until midnight UTC. Upgrade your plan anytime for higher unmetered speed.
        </span>
    </div>
    <div style="display: flex; align-items: center; gap: 10px; flex-shrink: 0;">
        <a href="https://db5d.com/settings/subscription" target="_blank" rel="noopener noreferrer" style="
            background: #111111;
            color: #ffffff;
            text-decoration: none;
            padding: 6px 14px;
            border-radius: 6px;
            font-weight: 700;
            font-size: 12px;
            letter-spacing: 0.02em;
            display: inline-flex;
            align-items: center;
            transition: background 0.2s ease;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        " onmouseover="this.style.background='#222222'" onmouseout="this.style.background='#111111'">
            Upgrade Plan &rarr;
        </a>
        <button type="button" aria-label="Dismiss banner" onclick="document.getElementById('db5d-egress-umbrella-banner').style.display='none';" style="
            background: transparent;
            border: none;
            color: #ffffff;
            font-size: 18px;
            line-height: 1;
            cursor: pointer;
            padding: 4px 8px;
            opacity: 0.8;
            transition: opacity 0.2s;
        " onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'">&times;</button>
    </div>
</div>
<?php } ?>
