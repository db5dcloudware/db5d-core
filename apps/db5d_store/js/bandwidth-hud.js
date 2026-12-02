/* 📡 DB5D Sovereign Core — Admin Live Bandwidth & Talk HPB HUD Controller */
(function () {
	'use strict';

	var root = document.getElementById('db5d-bw-hud');
	if (!root) return;

	var endpoint = root.getAttribute('data-endpoint');
	var appId = (root.getAttribute('data-appid') || '').toLowerCase();
	var isTalkContext = appId === 'spreed' || window.location.pathname.indexOf('/apps/spreed') !== -1;

	var btn = root.querySelector('.db5d-bw-pill');
	var popover = root.querySelector('.db5d-bw-popover');
	var elHpbBadge = root.querySelector('[data-bw="hpb-badge"]');
	var elHpbLabel = root.querySelector('[data-bw="hpb-label"]');
	var elHpbSep = root.querySelector('[data-bw="hpb-sep"]');
	var elRate = root.querySelector('[data-bw="rate"]');
	var elQuota = root.querySelector('[data-bw="quota"]');
	var elPopMeta = root.querySelector('[data-bw="pop-meta"]');
	var elTxCard = root.querySelector('[data-bw="tx-card"]');
	var elRxCard = root.querySelector('[data-bw="rx-card"]');
	var elTxVal = root.querySelector('[data-bw="tx-val"]');
	var elRxVal = root.querySelector('[data-bw="rx-val"]');
	var elUmbNums = root.querySelector('[data-bw="umb-nums"]');
	var elUmbFill = root.querySelector('[data-bw="umb-fill"]');
	var elUmbNote = root.querySelector('[data-bw="umb-note"]');
	var elCycBlock = root.querySelector('[data-bw="cyc-block"]');
	var elCycNums = root.querySelector('[data-bw="cyc-nums"]');
	var elCycFill = root.querySelector('[data-bw="cyc-fill"]');
	var elCycNote = root.querySelector('[data-bw="cyc-note"]');
	var elHpbCard = root.querySelector('[data-bw="hpb-card"]');
	var elHpbCardTitle = root.querySelector('[data-bw="hpb-card-title"]');
	var elHpbCardBody = root.querySelector('[data-bw="hpb-card-body"]');
	var elCadence = root.querySelector('[data-bw="cadence"]');

	var prevSample = null;
	var latestData = null;
	var pollTimer = null;
	var isOpen = false;
	var tabId = String(Date.now()) + '-' + String(Math.random()).slice(2, 8);
	var bc = typeof window.BroadcastChannel === 'function' ? new window.BroadcastChannel('db5d_bw_hud') : null;
	var lastBroadcastAt = 0;

	function fmtMbps(mbps) {
		var n = Number(mbps) || 0;
		if (n < 0) n = 0;
		if (n >= 100) return n.toFixed(0) + ' Mbps';
		if (n >= 10) return n.toFixed(1) + ' Mbps';
		if (n >= 0.1) return n.toFixed(2) + ' Mbps';
		var kbps = Math.round(n * 1000);
		return kbps + ' Kbps';
	}

	function fmtGb(gb) {
		var n = Number(gb) || 0;
		if (n >= 1000) return (n / 1000).toFixed(2) + ' TB';
		if (n >= 100) return n.toFixed(0) + ' GB';
		if (n >= 10) return n.toFixed(1) + ' GB';
		return n.toFixed(2) + ' GB';
	}

	function getCadenceMs() {
		return (isTalkContext || isOpen) ? 5000 : 30000;
	}

	function render(data, liveTxMbps, liveRxMbps) {
		if (!data || data.available === false) {
			root.hidden = true;
			return;
		}
		root.hidden = false;
		latestData = data;

		var cycle = data.cycle || null;
		var umbrella = data.umbrella || null;
		var hpb = cycle && cycle.talk_hpb ? cycle.talk_hpb : null;
		var countsIngress = Boolean(cycle && cycle.counts_ingress);

		var txMbps = typeof liveTxMbps === 'number' ? liveTxMbps : (Number(data.tx_mbps) || 0);
		var rxMbps = typeof liveRxMbps === 'number' ? liveRxMbps : (Number(data.rx_mbps) || 0);
		var displayMbps = countsIngress ? (txMbps + rxMbps) : txMbps;
		var arrow = countsIngress ? '⇅' : '↑';

		// Talk HPB Green Light badge (sidecar or cohosted)
		if (hpb && hpb.mode && hpb.mode !== 'none') {
			elHpbBadge.hidden = false;
			elHpbSep.hidden = false;
			elHpbBadge.classList.toggle('is-offline', !hpb.active);
			if (hpb.mode === 'sidecar') {
				elHpbLabel.textContent = hpb.active ? 'Talk HPB' : 'HPB Offline';
			} else {
				elHpbLabel.textContent = hpb.active ? 'HPB Local' : 'HPB Idle';
			}
		} else {
			elHpbBadge.hidden = true;
			elHpbSep.hidden = true;
		}

		// Pill live rate + cycle summary
		elRate.textContent = arrow + ' ' + fmtMbps(displayMbps);
		if (cycle && Number(cycle.cycle_limit_gb) > 0) {
			elQuota.textContent = fmtGb(cycle.cycle_used_gb) + ' / ' + fmtGb(cycle.cycle_limit_gb);
		} else if (umbrella && Number(umbrella.daily_cap_gb) > 0) {
			elQuota.textContent = fmtGb(umbrella.today_gb) + ' / ' + fmtGb(umbrella.daily_cap_gb) + ' today';
		} else {
			elQuota.textContent = fmtGb(cycle ? cycle.cycle_used_gb : 0);
		}

		// Warning / Danger severity state
		var cyclePct = cycle && Number(cycle.cycle_limit_gb) > 0
			? Math.min(100, (Number(cycle.cycle_used_gb) / Number(cycle.cycle_limit_gb)) * 100)
			: 0;
		var umbPct = umbrella && Number(umbrella.daily_cap_gb) > 0
			? Math.min(100, (Number(umbrella.today_gb) / Number(umbrella.daily_cap_gb)) * 100)
			: 0;
		var throttled = Boolean(umbrella && umbrella.throttled);

		btn.classList.toggle('is-danger', throttled || cyclePct >= 95);
		btn.classList.toggle('is-warn', !throttled && cyclePct < 95 && (cyclePct >= 80 || umbPct >= 80));

		// Popover details
		var providerLabel = (cycle && cycle.provider) ? cycle.provider : 'Vessel NIC';
		var meterRule = countsIngress ? 'RX + TX metered' : 'TX egress metered';
		elPopMeta.textContent = providerLabel + ' · ' + meterRule;

		elTxVal.textContent = '↑ ' + fmtMbps(txMbps);
		elRxVal.textContent = '↓ ' + fmtMbps(rxMbps);
		elTxCard.classList.add('is-billed');
		elRxCard.classList.toggle('is-billed', countsIngress);

		if (umbrella) {
			elUmbNums.textContent = fmtGb(umbrella.today_gb) + ' / ' + fmtGb(umbrella.daily_cap_gb);
			elUmbFill.style.width = Math.max(2, Math.min(100, umbPct)).toFixed(1) + '%';
			elUmbFill.classList.toggle('is-danger', throttled);
			elUmbFill.classList.toggle('is-warn', !throttled && umbPct >= 80);
			elUmbNote.textContent = throttled
				? '🛡️ Point Defense pacing active (' + (umbrella.throttle_rate || 'paced') + ') until 00:00 UTC'
				: 'Point Defense daily fair-use umbrella · resets 00:00 UTC';
		}

		if (cycle && Number(cycle.cycle_limit_gb) > 0) {
			elCycBlock.hidden = false;
			elCycNums.textContent = fmtGb(cycle.cycle_used_gb) + ' / ' + fmtGb(cycle.cycle_limit_gb) + ' (' + cyclePct.toFixed(1) + '%)';
			elCycFill.style.width = Math.max(2, Math.min(100, cyclePct)).toFixed(1) + '%';
			elCycFill.classList.toggle('is-danger', cyclePct >= 95);
			elCycFill.classList.toggle('is-warn', cyclePct >= 80 && cyclePct < 95);
			var daysNote = (cycle.cycle_days_left !== null && cycle.cycle_days_left !== undefined)
				? (cycle.cycle_days_left + 'd left in 28-day cycle')
				: '28-day provider cycle';
			elCycNote.textContent = daysNote + ' · ' + (cycle.mode === 'soft_cap' ? 'Fair-use soft cap' : (cycle.mode === 'hard_cap' ? 'Provider hard cap' : 'Metered pool'));
		} else {
			elCycBlock.hidden = true;
		}

		if (hpb && hpb.mode && hpb.mode !== 'none') {
			elHpbCard.hidden = false;
			elHpbCard.classList.toggle('is-offline', !hpb.active);
			elHpbCardTitle.textContent = (hpb.active ? '🟢 ' : '🟡 ') + (hpb.label || 'Talk HPB Active');
			if (hpb.mode === 'sidecar') {
				var sidecarBits = [];
				sidecarBits.push(hpb.unmetered
					? 'Direct WebRTC group video/audio offload — bypasses main vessel cap.'
					: 'Direct WebRTC media routed through dedicated Talk sidecar.');
				if (hpb.cycle_used_gb !== null && hpb.cycle_used_gb !== undefined) {
					var sideLimit = hpb.cycle_limit_gb ? (' / ' + fmtGb(hpb.cycle_limit_gb)) : '';
					sidecarBits.push('Sidecar cycle: ' + fmtGb(hpb.cycle_used_gb) + sideLimit + '.');
				}
				elHpbCardBody.textContent = sidecarBits.join(' ');
			} else {
				elHpbCardBody.textContent = hpb.active
					? 'Co-hosted Janus SFU active on this vessel (video streams reflect above in real time).'
					: 'Co-hosted Talk HPB configured on this vessel.';
			}
		} else {
			elHpbCard.hidden = true;
		}

		elCadence.textContent = (isTalkContext || isOpen) ? 'Live 5s kernel stream' : '30s idle stream';
	}

	function ingestSample(data, fromBroadcast) {
		if (!data || data.available === false) {
			render(data);
			return;
		}
		var liveTx = null;
		var liveRx = null;

		if (prevSample && data.now_ms && prevSample.now_ms && data.now_ms > prevSample.now_ms) {
			var dtSec = (data.now_ms - prevSample.now_ms) / 1000;
			if (dtSec >= 0.5 && dtSec <= 180) {
				var dTx = data.tx_bytes >= prevSample.tx_bytes ? (data.tx_bytes - prevSample.tx_bytes) : 0;
				var dRx = data.rx_bytes >= prevSample.rx_bytes ? (data.rx_bytes - prevSample.rx_bytes) : 0;
				liveTx = (dTx * 8) / (dtSec * 1000000);
				liveRx = (dRx * 8) / (dtSec * 1000000);
			}
		}

		if (data.now_ms && typeof data.tx_bytes === 'number') {
			prevSample = {
				now_ms: data.now_ms,
				rx_bytes: data.rx_bytes,
				tx_bytes: data.tx_bytes
			};
		}

		render(data, liveTx, liveRx);

		if (!fromBroadcast && bc) {
			try {
				bc.postMessage({ sender: tabId, ts: Date.now(), data: data });
			} catch (e) {}
		}
	}

	function pollNow() {
		if (!endpoint || document.hidden) return;
		var now = Date.now();
		// If another tab just broadcasted a fresh sample within 60% of our cadence, skip duplicate fetch
		if (now - lastBroadcastAt < getCadenceMs() * 0.6) {
			return;
		}

		var reqHeaders = { 'Accept': 'application/json' };
		var headEl = document.head;
		if (headEl && headEl.dataset && headEl.dataset.requesttoken) {
			reqHeaders['requesttoken'] = headEl.dataset.requesttoken;
		}

		window.fetch(endpoint, {
			method: 'GET',
			credentials: 'same-origin',
			headers: reqHeaders
		})
			.then(function (r) {
				if (r.status === 401 || r.status === 403) {
					root.hidden = true;
					stopPolling();
					return null;
				}
				return r.ok ? r.json() : null;
			})
			.then(function (json) {
				if (json) ingestSample(json, false);
			})
			.catch(function () {
				// Silent resilient backoff on transient hiccup
			});
	}

	function stopPolling() {
		if (pollTimer) {
			window.clearInterval(pollTimer);
			pollTimer = null;
		}
	}

	function restartPolling(immediate) {
		stopPolling();
		if (document.hidden) return;
		if (immediate) pollNow();
		pollTimer = window.setInterval(pollNow, getCadenceMs());
	}

	if (bc) {
		bc.onmessage = function (ev) {
			if (!ev || !ev.data || ev.data.sender === tabId) return;
			lastBroadcastAt = Date.now();
			ingestSample(ev.data.data, true);
		};
	}

	btn.addEventListener('click', function (ev) {
		ev.stopPropagation();
		isOpen = !isOpen;
		popover.hidden = !isOpen;
		btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
		restartPolling(isOpen);
	});

	document.addEventListener('click', function (ev) {
		if (isOpen && !root.contains(ev.target)) {
			isOpen = false;
			popover.hidden = true;
			btn.setAttribute('aria-expanded', 'false');
			restartPolling(false);
		}
	});

	document.addEventListener('keydown', function (ev) {
		if (isOpen && ev.key === 'Escape') {
			isOpen = false;
			popover.hidden = true;
			btn.setAttribute('aria-expanded', 'false');
			restartPolling(false);
		}
	});

	document.addEventListener('visibilitychange', function () {
		if (document.hidden) {
			stopPolling();
		} else {
			restartPolling(true);
		}
	});

	// Hydrate immediately from server-embedded initial snapshot (zero startup flicker)
	var initialRaw = root.getAttribute('data-initial');
	if (initialRaw) {
		try {
			var initialData = JSON.parse(initialRaw);
			if (initialData && initialData.available) {
				ingestSample(initialData, true);
			}
		} catch (e) {}
	}

	restartPolling(false);
})();
