<?php
/**
 * 📡 DB5D SOVEREIGN CORE: ADMIN-ONLY LIVE BANDWIDTH & TALK HPB TOP-BAR HUD
 *
 * - Strictly rendered ONLY for Nextcloud Administrators (zero bytes sent to regular users).
 * - Gracefully hides itself when Sentinel has not yet written /run/db5d_bandwidth_live.json
 *   (or /tmp/db5d_bandwidth_live.json).
 * - Zero inline JS / zero inline styles: 100% compliant with Nextcloud strict CSP.
 */

$bwUid = (string) ($_['user_uid'] ?? '');
$bwIsAdmin = false;
if ($bwUid !== '') {
	try {
		$bwIsAdmin = \OC::$server->getGroupManager()->isAdmin($bwUid);
	} catch (\Throwable $e) {
		$bwIsAdmin = false;
	}
}

$bwSnapshotFile = '/run/db5d_bandwidth_live.json';
if (!is_readable($bwSnapshotFile)) {
	$bwSnapshotFile = '/tmp/db5d_bandwidth_live.json';
}

if ($bwIsAdmin && is_readable($bwSnapshotFile)) {
	$bwRaw = @file_get_contents($bwSnapshotFile);
	$bwData = is_string($bwRaw) ? json_decode($bwRaw, true) : null;
	if (is_array($bwData)) {
		$bwInitial = [
			'available'   => true,
			'now_ms'      => (int) round(microtime(true) * 1000),
			'updated_at'  => (int) ($bwData['updated_at'] ?? 0),
			'iface'       => (string) ($bwData['iface'] ?? ''),
			'rx_bytes'    => (int) ($bwData['rx_bytes'] ?? 0),
			'tx_bytes'    => (int) ($bwData['tx_bytes'] ?? 0),
			'rx_mbps'     => (float) ($bwData['rx_mbps'] ?? 0.0),
			'tx_mbps'     => (float) ($bwData['tx_mbps'] ?? 0.0),
			'umbrella'    => is_array($bwData['umbrella'] ?? null) ? $bwData['umbrella'] : null,
			'cycle'       => is_array($bwData['cycle'] ?? null) ? $bwData['cycle'] : null,
		];

		$urlGen = \OC::$server->getURLGenerator();
		$bwEndpoint = $urlGen->linkToRoute('db5d_store.page.bandwidth');
		$bwCssUrl = $urlGen->linkTo('db5d_store', 'css/bandwidth-hud.css') . '?v=1';
		$bwJsUrl = $urlGen->linkTo('db5d_store', 'js/bandwidth-hud.js') . '?v=1';
		$bwAppId = (string) ($_['appid'] ?? '');
		$bwNonce = (string) ($_['cspNonce'] ?? '');
?>
<link rel="stylesheet" href="<?php p($bwCssUrl); ?>">
<div id="db5d-bw-hud"
	data-endpoint="<?php p($bwEndpoint); ?>"
	data-appid="<?php p($bwAppId); ?>"
	data-initial="<?php p(json_encode($bwInitial, JSON_UNESCAPED_SLASHES)); ?>">
	<button type="button" class="db5d-bw-pill" aria-expanded="false" aria-haspopup="true" title="Vessel Bandwidth &amp; Talk HPB Monitor (Admin)">
		<span class="db5d-bw-hpb-badge" data-bw="hpb-badge" hidden>
			<span class="db5d-bw-dot" aria-hidden="true"></span>
			<span data-bw="hpb-label">Talk HPB</span>
		</span>
		<span class="db5d-bw-sep" data-bw="hpb-sep" hidden>|</span>
		<span class="db5d-bw-rate" data-bw="rate">↑ 0 Kbps</span>
		<span class="db5d-bw-sep db5d-bw-sep-quota">·</span>
		<span class="db5d-bw-quota" data-bw="quota">--</span>
	</button>

	<div class="db5d-bw-popover" role="dialog" aria-label="Vessel Bandwidth Monitor" hidden>
		<div class="db5d-bw-pop-head">
			<span class="db5d-bw-pop-title">📡 Vessel Bit-Stream Monitor</span>
			<span class="db5d-bw-pop-meta" data-bw="pop-meta">Syncing…</span>
		</div>

		<div class="db5d-bw-live-grid">
			<div class="db5d-bw-stat is-billed" data-bw="tx-card">
				<div class="db5d-bw-stat-label">Egress (TX)</div>
				<div class="db5d-bw-stat-val" data-bw="tx-val">↑ 0 Kbps</div>
			</div>
			<div class="db5d-bw-stat" data-bw="rx-card">
				<div class="db5d-bw-stat-label">Ingress (RX)</div>
				<div class="db5d-bw-stat-val" data-bw="rx-val">↓ 0 Kbps</div>
			</div>
		</div>

		<div class="db5d-bw-bar-block">
			<div class="db5d-bw-bar-row">
				<span class="db5d-bw-bar-name">Today (Point Defense)</span>
				<span class="db5d-bw-bar-nums" data-bw="umb-nums">--</span>
			</div>
			<div class="db5d-bw-track"><div class="db5d-bw-fill" data-bw="umb-fill"></div></div>
			<div class="db5d-bw-subnote" data-bw="umb-note">Point Defense daily fair-use umbrella</div>
		</div>

		<div class="db5d-bw-bar-block" data-bw="cyc-block" hidden>
			<div class="db5d-bw-bar-row">
				<span class="db5d-bw-bar-name">28-Day Provider Cycle</span>
				<span class="db5d-bw-bar-nums" data-bw="cyc-nums">--</span>
			</div>
			<div class="db5d-bw-track"><div class="db5d-bw-fill" data-bw="cyc-fill"></div></div>
			<div class="db5d-bw-subnote" data-bw="cyc-note">28-day provider cycle</div>
		</div>

		<div class="db5d-bw-hpb-card" data-bw="hpb-card" hidden>
			<div class="db5d-bw-hpb-card-head" data-bw="hpb-card-title">🟢 Talk HPB Active</div>
			<div class="db5d-bw-hpb-card-body" data-bw="hpb-card-body"></div>
		</div>

		<div class="db5d-bw-pop-foot">
			<span class="db5d-bw-cadence" data-bw="cadence">Live stream</span>
			<a class="db5d-bw-link" href="https://db5d.com/settings/subscription" target="_blank" rel="noopener noreferrer">Manage Plan &rarr;</a>
		</div>
	</div>
</div>
<script defer nonce="<?php p($bwNonce); ?>" src="<?php p($bwJsUrl); ?>"></script>
<?php
	}
}
