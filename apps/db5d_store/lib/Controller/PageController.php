<?php

declare(strict_types=1);

namespace OCA\Db5dStore\Controller;

use OCP\App\IAppManager;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\DataResponse;
use OCP\AppFramework\Http\JSONResponse;
use OCP\AppFramework\Http\TemplateResponse;
use OCP\IGroupManager;
use OCP\IRequest;
use OCP\IUserSession;

class PageController extends Controller {

    private IAppManager $appManager;
    private IUserSession $userSession;
    private IGroupManager $groupManager;

    public function __construct(
        string $appName,
        IRequest $request,
        IAppManager $appManager,
        IUserSession $userSession,
        IGroupManager $groupManager
    ) {
        parent::__construct($appName, $request);
        $this->appManager = $appManager;
        $this->userSession = $userSession;
        $this->groupManager = $groupManager;
    }

    /**
     * Baked approved applications roster (Option 1 Mothership Baked)
     */
    private function getBakedApps(): array {
        $jsonPath = __DIR__ . '/../../config/baked_apps.json';
        if (file_exists($jsonPath)) {
            $data = json_decode((string) file_get_contents($jsonPath), true);
            if (is_array($data) && !empty($data['apps'])) {
                return $data['apps'];
            }
        }

        return [
            [
                'id' => 'music',
                'name' => 'Music',
                'summary' => 'Music player, audio library viewer, and Subsonic/Ampache server',
                'category' => 'Multimedia',
                'rating' => 4.6,
                'rating_count' => 29,
                'icon' => '🎵',
            ],
            [
                'id' => 'deck',
                'name' => 'Deck',
                'summary' => 'Kanban-style project and task management for teams and individuals',
                'category' => 'Productivity',
                'rating' => 4.1,
                'rating_count' => 50,
                'icon' => '📋',
            ],
            [
                'id' => 'calendar',
                'name' => 'Calendar',
                'summary' => 'Comprehensive calendar and scheduling with CalDAV synchronization',
                'category' => 'Productivity',
                'rating' => 4.7,
                'rating_count' => 74,
                'icon' => '📅',
            ],
            [
                'id' => 'contacts',
                'name' => 'Contacts',
                'summary' => 'Address book and contact management with CardDAV synchronization',
                'category' => 'Productivity',
                'rating' => 3.1,
                'rating_count' => 49,
                'icon' => '👥',
            ],
            [
                'id' => 'notes',
                'name' => 'Notes',
                'summary' => 'Distraction-free markdown notes and writing synced across devices',
                'category' => 'Productivity',
                'rating' => 4.0,
                'rating_count' => 37,
                'icon' => '📝',
            ],
            [
                'id' => 'tasks',
                'name' => 'Tasks',
                'summary' => 'To-do lists and task management with CalDAV sync',
                'category' => 'Productivity',
                'rating' => 4.1,
                'rating_count' => 39,
                'icon' => '✅',
            ],
            [
                'id' => 'forms',
                'name' => 'Forms',
                'summary' => 'Simple surveys and questionnaires hosted privately on your cloud',
                'category' => 'Productivity',
                'rating' => 4.8,
                'rating_count' => 12,
                'icon' => '📊',
            ],
            [
                'id' => 'polls',
                'name' => 'Polls',
                'summary' => 'Doodle-like scheduling and opinion polling with customizable access',
                'category' => 'Productivity',
                'rating' => 3.9,
                'rating_count' => 23,
                'icon' => '🗳️',
            ],
            [
                'id' => 'cospend',
                'name' => 'Cospend',
                'summary' => 'Shared budget and group expense manager for teams and projects',
                'category' => 'Organization',
                'rating' => 5.0,
                'rating_count' => 16,
                'icon' => '💰',
            ],
            [
                'id' => 'groupfolders',
                'name' => 'Team Folders',
                'summary' => 'Shared folders managed by admins with custom permissions and quotas',
                'category' => 'Files',
                'rating' => 3.3,
                'rating_count' => 22,
                'icon' => '📁',
            ],
            [
                'id' => 'cookbook',
                'name' => 'Cookbook',
                'summary' => 'Recipe manager and meal planner with schema.org recipe support',
                'category' => 'Organization',
                'rating' => 4.9,
                'rating_count' => 50,
                'icon' => '🍳',
            ],
            [
                'id' => 'bookmarks',
                'name' => 'Bookmarks',
                'summary' => 'Collect, tag, and organize web bookmarks across all devices',
                'category' => 'Organization',
                'rating' => 3.8,
                'rating_count' => 31,
                'icon' => '🔖',
            ],
            [
                'id' => 'news',
                'name' => 'News',
                'summary' => 'RSS/Atom feed reader synced with mobile and desktop clients',
                'category' => 'Multimedia',
                'rating' => 4.2,
                'rating_count' => 57,
                'icon' => '📰',
            ],
            [
                'id' => 'whiteboard',
                'name' => 'Whiteboard',
                'summary' => 'Collaborative online drawing and sketching board',
                'category' => 'Productivity',
                'rating' => 4.0,
                'rating_count' => 5,
                'icon' => '🎨',
            ],
            [
                'id' => 'tables',
                'name' => 'Tables',
                'summary' => 'Structured table database for organizing tabular information',
                'category' => 'Office',
                'rating' => 3.1,
                'rating_count' => 9,
                'icon' => '📑',
            ],
            [
                'id' => 'announcementcenter',
                'name' => 'Announcement Center',
                'summary' => 'Broadcast announcements and news to users on your server',
                'category' => 'Administration',
                'rating' => 3.8,
                'rating_count' => 15,
                'icon' => '📢',
            ],
            [
                'id' => 'twofactor_webauthn',
                'name' => 'Two-Factor WebAuthn',
                'summary' => 'Hardware security key authentication (FIDO2 / YubiKey)',
                'category' => 'Security',
                'rating' => 4.0,
                'rating_count' => 10,
                'icon' => '🔑',
            ],
        ];
    }

    /**
     * @NoAdminRequired
     * @NoCSRFRequired
     */
    #[NoAdminRequired]
    #[NoCSRFRequired]
    public function index(): TemplateResponse {
        \OCP\Util::addScript('db5d_store', 'main');

        $user = $this->userSession->getUser();
        $isAdmin = $user !== null && $this->groupManager->isAdmin($user->getUID());

        $baked = $this->getBakedApps();
        $appsWithStatus = [];

        $installer = \OC::$server->get(\OC\Installer::class);

        foreach ($baked as $app) {
            $id = $app['id'];
            $isInstalled = $this->appManager->isInstalled($id);
            $isEnabled = $this->appManager->isEnabledForUser($id);
            $installedVersion = ($isInstalled && $isEnabled) ? $this->appManager->getAppVersion($id) : null;

            // Check if update is available and compatible
            $updateVersion = false;
            if ($isInstalled && $isEnabled) {
                try {
                    $updateVersion = $installer->isUpdateAvailable($id, false);
                } catch (\Throwable $e) {
                    $updateVersion = false;
                }
            }

            $app['is_installed'] = $isInstalled && $isEnabled;
            $app['installed_version'] = $installedVersion;
            $app['update_version'] = $updateVersion;
            $appsWithStatus[] = $app;
        }

        return new TemplateResponse('db5d_store', 'main', [
            'apps' => $appsWithStatus,
            'isAdmin' => $isAdmin,
            'tierName' => $this->getTierName(),
        ]);
    }

    /**
     * Get the certified tier name from baked configuration
     */
    private function getTierName(): string {
        $jsonPath = __DIR__ . '/../../config/baked_apps.json';
        if (file_exists($jsonPath)) {
            $data = json_decode((string) file_get_contents($jsonPath), true);
            if (!empty($data['tier_name'])) {
                return $data['tier_name'];
            }
        }
        return '🛡️ Entry Tier (1 Core Certified)';
    }

    /**
     * Toggle app install/remove/update action
     * @NoAdminRequired
     * @NoCSRFRequired
     */
    #[NoAdminRequired]
    #[NoCSRFRequired]
    public function toggle(): JSONResponse {
        $user = $this->userSession->getUser();
        if ($user === null) {
            return new JSONResponse(['status' => 'error', 'message' => 'Authentication required.'], 401);
        }

        $appId = (string) $this->request->getParam('app_id', '');
        $action = (string) $this->request->getParam('action', '');

        if (empty($appId)) {
            $raw = json_decode((string) file_get_contents('php://input'), true) ?? [];
            $appId = (string) ($raw['app_id'] ?? '');
            $action = (string) ($raw['action'] ?? $action);
        }

        // Whitelist check against baked apps
        $validIds = array_column($this->getBakedApps(), 'id');
        if (!in_array($appId, $validIds, true)) {
            return new JSONResponse(['status' => 'error', 'message' => "App '{$appId}' is not in approved arsenal."], 400);
        }

        $occ = \OC::$SERVERROOT . '/occ';
        $safeAppId = escapeshellarg($appId);

        if ($action === 'install') {
            $out = [];
            try {
                if (!$this->appManager->isInstalled($appId)) {
                    $installer = \OC::$server->get(\OC\Installer::class);
                    $installer->downloadApp($appId, false);
                    $installer->installApp($appId, true);
                }
                $this->appManager->enableApp($appId, true);
            } catch (\Throwable $e) {
                $cmd = "/usr/bin/php {$occ} app:install --no-interaction --force {$safeAppId} 2>&1";
                exec($cmd, $out, $ret);
                if ($ret !== 0) {
                    $cmd = "/usr/bin/php {$occ} app:enable --no-interaction --force {$safeAppId} 2>&1";
                    exec($cmd, $out, $ret);
                }
            }
            $isInstalled = $this->appManager->isInstalled($appId) && $this->appManager->isEnabledForUser($appId);
            $version = $isInstalled ? $this->appManager->getAppVersion($appId) : null;
            return new JSONResponse([
                'status' => $isInstalled ? 'success' : 'error',
                'app_id' => $appId,
                'is_installed' => $isInstalled,
                'version' => $version,
                'output' => $isInstalled ? 'App enabled successfully' : implode("\n", $out)
            ]);
        } elseif ($action === 'remove') {
            $out = [];
            try {
                $this->appManager->disableApp($appId);
            } catch (\Throwable $e) {
                $cmd = "/usr/bin/php {$occ} app:disable --no-interaction {$safeAppId} 2>&1";
                exec($cmd, $out, $ret);
            }
            $isEnabled = $this->appManager->isEnabledForUser($appId);
            return new JSONResponse([
                'status' => !$isEnabled ? 'success' : 'error',
                'app_id' => $appId,
                'is_installed' => $isEnabled,
                'output' => !$isEnabled ? 'App disabled successfully' : implode("\n", $out)
            ]);
        } elseif ($action === 'update') {
            $out = [];
            try {
                $installer = \OC::$server->get(\OC\Installer::class);
                $res = $installer->updateAppstoreApp($appId, false);
                if ($res !== false) {
                    $this->appManager->enableApp($appId, true);
                }
            } catch (\Throwable $e) {
                $cmd = "/usr/bin/php {$occ} app:update --no-interaction {$safeAppId} 2>&1";
                exec($cmd, $out, $ret);
            }

            $currentVersion = $this->appManager->getAppVersion($appId);
            $stillNeedsUpdate = false;
            try {
                $installer = \OC::$server->get(\OC\Installer::class);
                $stillNeedsUpdate = (bool)$installer->isUpdateAvailable($appId, false);
            } catch (\Throwable $e) {}

            return new JSONResponse([
                'status' => 'success',
                'app_id' => $appId,
                'is_installed' => true,
                'version' => $currentVersion,
                'has_update' => $stillNeedsUpdate,
                'output' => 'App updated successfully to v' . $currentVersion
            ]);
        }

        return new JSONResponse(['status' => 'error', 'message' => 'Invalid action.'], 400);
    }

    /**
     * 📡 Admin-Only Live Bandwidth & Talk HPB Telemetry Endpoint
     *
     * Reads Sentinel's atomic snapshot (/run/db5d_bandwidth_live.json or /tmp/db5d_bandwidth_live.json)
     * and enriches it with zero-overhead live kernel NIC counters (/sys/class/net/<iface>/statistics/*)
     * so both Web/PWA and db5D Talk Desktop (Electron) can compute real-time Mbps without DB or disk writes.
     */
    #[NoCSRFRequired]
    public function bandwidth(): JSONResponse {
        $user = $this->userSession->getUser();
        if (!$user || !$this->groupManager->isAdmin($user->getUID())) {
            return new JSONResponse(['available' => false, 'error' => 'Admin access required'], 403);
        }

        $snapshotPath = '/run/db5d_bandwidth_live.json';
        if (!is_readable($snapshotPath)) {
            $snapshotPath = '/tmp/db5d_bandwidth_live.json';
        }

        if (!is_readable($snapshotPath)) {
            $resp = new JSONResponse(['available' => false]);
            $resp->addHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
            return $resp;
        }

        $raw = @file_get_contents($snapshotPath);
        $data = is_string($raw) ? json_decode($raw, true) : null;
        if (!is_array($data)) {
            $resp = new JSONResponse(['available' => false]);
            $resp->addHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
            return $resp;
        }

        $iface = (string) ($data['iface'] ?? '');
        $liveRx = isset($data['rx_bytes']) ? (int) $data['rx_bytes'] : 0;
        $liveTx = isset($data['tx_bytes']) ? (int) $data['tx_bytes'] : 0;
        $liveKernel = false;

        if ($iface !== '' && preg_match('/^[a-zA-Z0-9._-]+$/', $iface)) {
            $rxFile = "/sys/class/net/{$iface}/statistics/rx_bytes";
            $txFile = "/sys/class/net/{$iface}/statistics/tx_bytes";
            if (is_readable($rxFile) && is_readable($txFile)) {
                $rxVal = trim((string) @file_get_contents($rxFile));
                $txVal = trim((string) @file_get_contents($txFile));
                if (ctype_digit($rxVal) && ctype_digit($txVal)) {
                    $liveRx = (int) $rxVal;
                    $liveTx = (int) $txVal;
                    $liveKernel = true;
                }
            }
        }

        $payload = [
            'available'   => true,
            'now_ms'      => (int) round(microtime(true) * 1000),
            'updated_at'  => (int) ($data['updated_at'] ?? 0),
            'iface'       => $iface,
            'live_kernel' => $liveKernel,
            'rx_bytes'    => $liveRx,
            'tx_bytes'    => $liveTx,
            'rx_mbps'     => (float) ($data['rx_mbps'] ?? 0.0),
            'tx_mbps'     => (float) ($data['tx_mbps'] ?? 0.0),
            'umbrella'    => is_array($data['umbrella'] ?? null) ? $data['umbrella'] : null,
            'cycle'       => is_array($data['cycle'] ?? null) ? $data['cycle'] : null,
        ];

        $resp = new JSONResponse($payload);
        $resp->addHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
        return $resp;
    }
}
