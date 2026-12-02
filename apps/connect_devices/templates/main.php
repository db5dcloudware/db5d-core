<?php
/** @var array $_ */
$baseUrl = $_['baseUrl'] ?? '';
$talkUrl = $_['talkUrl'] ?? '';
$notesUrl = $_['notesUrl'] ?? '';
$userDisplayName = $_['userDisplayName'] ?? 'Operator';
$talkWindowsUrl = $_['talkWindowsUrl'] ?? '';
$talkLinuxUrl = $_['talkLinuxUrl'] ?? '';
$driveAndroidApkUrl = $_['driveAndroidApkUrl'] ?? 'https://db5d.com/dist/clients/db5D-Drive-android.apk';
$driveAndroidShaUrl = $_['driveAndroidShaUrl'] ?? 'https://db5d.com/dist/clients/db5D-Drive-android.apk.sha256';
$driveWindowsUrl = $_['driveWindowsUrl'] ?? '';
$driveMacUrl = $_['driveMacUrl'] ?? '';
$driveLinuxUrl = $_['driveLinuxUrl'] ?? '';
?>

<div id="app" class="db5d-devices-container">
    <div class="db5d-devices-header">
        <div class="db5d-devices-header-left">
            <div class="db5d-devices-badge">⚡ Sovereign Device Arsenal</div>
            <h1 class="db5d-devices-title">Connect Devices &amp; Sync</h1>
            <p class="db5d-devices-subtitle">Pair your smartphones, tablets, and desktop workstations directly to this private cloud vessel.</p>
        </div>
        <div class="db5d-devices-header-right">
            <div class="vessel-badge-card">
                <span class="vessel-label">ACTIVE VESSEL</span>
                <span class="vessel-url" id="vessel-display-url"><?php p($baseUrl); ?></span>
            </div>
        </div>
    </div>

    <!-- Client Grid (The Big 4) -->
    <div class="db5d-clients-grid">

        <!-- CARD 1: db5D Talk (Mobile PWA) -->
        <div class="db5d-card card-highlight">
            <div class="card-status-strip"></div>
            <div class="card-header">
                <div class="card-icon-wrap">
                    <span class="card-emoji">📱</span>
                </div>
                <div>
                    <h2 class="card-title">db5D Talk (Mobile)</h2>
                    <span class="card-badge pwa-badge">Progressive Web App (PWA)</span>
                </div>
            </div>

            <p class="card-desc">End-to-end encrypted voice, HD video conferencing, and chat. Direct-to-vessel connection with zero app store gatekeepers.</p>

            <div class="qr-container">
                <div id="qrcode-talk" class="qr-box"></div>
                <div class="qr-label">Point phone camera to install</div>
            </div>

            <div class="card-steps">
                <div class="step-item">
                    <span class="step-tag ios-tag">🍎 iPhone (Safari)</span>
                    <span class="step-text">Scan ➔ Tap prompt ➔ Tap Share ➔ <strong>"Add to Home Screen"</strong></span>
                </div>
                <div class="step-item">
                    <span class="step-tag android-tag">🤖 Android (Chrome)</span>
                    <span class="step-text">Scan ➔ Tap prompt ➔ Tap <strong>"Install db5D Talk"</strong></span>
                </div>
            </div>

            <div class="card-actions">
                <a href="<?php p($talkUrl); ?>" class="btn btn-primary" target="_blank" rel="noopener">Open Talk Web App ↗</a>
                <button class="btn btn-ghost copy-btn" data-copy="<?php p($talkUrl); ?>">Copy Link</button>
            </div>
        </div>

        <!-- CARD 2: db5D Talk (Desktop Native) -->
        <div class="db5d-card">
            <div class="card-status-strip"></div>
            <div class="card-header">
                <div class="card-icon-wrap">
                    <span class="card-emoji">💻</span>
                </div>
                <div>
                    <h2 class="card-title">db5D Talk (Desktop)</h2>
                    <span class="card-badge native-badge">Workstation Native Client</span>
                </div>
            </div>

            <p class="card-desc">Dedicated desktop application with background system tray status, global call notifications, screen sharing, and autostart on boot.</p>

            <div class="desktop-badges">
                <div class="feature-bullet">⚡ Hardware-accelerated WebRTC</div>
                <div class="feature-bullet">🔒 Zero cloud telemetry</div>
                <div class="feature-bullet">🚀 Runs on Windows &amp; Linux</div>
            </div>

            <div class="download-stack">
                <a href="<?php p($talkWindowsUrl); ?>" class="btn btn-download btn-windows">
                    <span class="dl-icon">🪟</span>
                    <div class="dl-text">
                        <span class="dl-title">Download for Windows</span>
                        <span class="dl-sub">64-bit Standalone Executable (.zip)</span>
                    </div>
                </a>

                <a href="<?php p($talkLinuxUrl); ?>" class="btn btn-download btn-linux">
                    <span class="dl-icon">🐧</span>
                    <div class="dl-text">
                        <span class="dl-title">Download for Linux</span>
                        <span class="dl-sub">64-bit Native Binary Package (.zip)</span>
                    </div>
                </a>
            </div>

            <div class="card-footer-info">
                Streamed directly from your Mothership release mirror.
            </div>
        </div>

        <!-- CARD 3: db5D Drive (Desktop File Sync) -->
        <div class="db5d-card">
            <div class="card-status-strip"></div>
            <div class="card-header">
                <div class="card-icon-wrap">
                    <span class="card-emoji">☁️</span>
                </div>
                <div>
                    <h2 class="card-title">db5D Drive (Desktop Sync)</h2>
                    <span class="card-badge sync-badge">Local Folder Synchronization</span>
                </div>
            </div>

            <p class="card-desc">Seamless bi-directional folder synchronization. Mirror files between your PC or Mac and your private vessel in real-time.</p>

            <div class="desktop-badges">
                <div class="feature-bullet">📁 Integrated into Windows Explorer &amp; Mac Finder</div>
                <div class="feature-bullet">⚡ Virtual Files support (zero local disk waste)</div>
                <div class="feature-bullet">🔐 Automated conflict detection</div>
            </div>

            <div class="sync-download-grid">
                <a href="<?php p($driveWindowsUrl); ?>" class="btn btn-ghost-dl" target="_blank" rel="noopener">
                    <span>🪟 Windows</span>
                </a>
                <a href="<?php p($driveMacUrl); ?>" class="btn btn-ghost-dl" target="_blank" rel="noopener">
                    <span>🍎 macOS</span>
                </a>
                <a href="<?php p($driveLinuxUrl); ?>" class="btn btn-ghost-dl" target="_blank" rel="noopener">
                    <span>🐧 Linux</span>
                </a>
            </div>

            <div class="pairing-box">
                <span class="pairing-label">Server Address for Setup:</span>
                <div class="pairing-input-group">
                    <input type="text" class="pairing-input" readonly value="<?php p($baseUrl); ?>" id="pairing-server-url">
                    <button class="btn btn-copy-inline copy-btn" data-copy="<?php p($baseUrl); ?>">Copy</button>
                </div>
            </div>
        </div>

        <!-- CARD 4: db5D Notes (Sovereign Mobile Notes) -->
        <div class="db5d-card">
            <div class="card-status-strip"></div>
            <div class="card-header">
                <div class="card-icon-wrap">
                    <span class="card-emoji">📝</span>
                </div>
                <div>
                    <h2 class="card-title">db5D Notes (Mobile &amp; Web)</h2>
                    <span class="card-badge notes-badge">Sovereign Writing Suite</span>
                </div>
            </div>

            <p class="card-desc">Distraction-free Markdown note taking, categorized folders, and instant syncing directly to your encrypted cloud vessel.</p>

            <div class="qr-container">
                <div id="qrcode-notes" class="qr-box"></div>
                <div class="qr-label">Point phone camera to install PWA</div>
            </div>

            <div class="card-steps">
                <div class="step-item">
                    <span class="step-tag pwa-tag">⚡ Mobile PWA</span>
                    <span class="step-text">Scan ➔ Add to Home Screen for offline notes</span>
                </div>
                <div class="step-item">
                    <span class="step-tag android-tag">🤖 Native Android App</span>
                    <span class="step-text">Available via F-Droid (de-Googled)</span>
                </div>
            </div>

            <div class="card-actions">
                <a href="<?php p($notesUrl); ?>" class="btn btn-primary" target="_blank" rel="noopener">Open Notes Web App ↗</a>
                <a href="https://f-droid.org/packages/it.niedermann.owncloud.notes/" class="btn btn-ghost" target="_blank" rel="noopener">F-Droid APK ↗</a>
            </div>
        </div>

        <!-- CARD 5: db5D Drive (Alongside Native Android APK for Advanced & Savvy Users) -->
        <div class="db5d-card">
            <div class="card-status-strip"></div>
            <div class="card-header">
                <div class="card-icon-wrap">
                    <span class="card-emoji">🤖</span>
                </div>
                <div>
                    <h2 class="card-title">db5D Drive (Android APK)</h2>
                    <span class="card-badge native-badge">Alongside · Advanced Native Client</span>
                </div>
            </div>

            <p class="card-desc">Direct self-signed Android APK (<code>com.db5d.drive</code>) for power &amp; privacy-savvy users — zero Google Play Services. Install alongside the Mobile PWA for full OS-level background sync.</p>

            <div class="desktop-badges">
                <div class="feature-bullet">📸 Automatic background camera photo &amp; video backup</div>
                <div class="feature-bullet">📂 True offline folder sync &amp; Android Share-To menu</div>
                <div class="feature-bullet">🛡️ De-Googled · GrapheneOS &amp; LineageOS compatible</div>
            </div>

            <div class="download-stack">
                <a href="<?php p($driveAndroidApkUrl); ?>" class="btn btn-download btn-linux">
                    <span class="dl-icon">⬇</span>
                    <div class="dl-text">
                        <span class="dl-title">Download db5D-Drive.apk</span>
                        <span class="dl-sub">Signed Sovereign Android Binary (Universal ABI)</span>
                    </div>
                </a>
            </div>

            <div class="card-actions">
                <a href="<?php p($driveAndroidShaUrl); ?>" class="btn btn-ghost" target="_blank" rel="noopener">Verify SHA-256 ↗</a>
                <button class="btn btn-ghost copy-btn" data-copy="<?php p($baseUrl); ?>">Copy Server URL</button>
            </div>

            <div class="card-footer-info">
                Streamed directly from your Mothership release mirror (zero Play Store).
            </div>
        </div>

    </div>
</div>
