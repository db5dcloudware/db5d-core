<?php

declare(strict_types=1);

namespace OCA\ConnectDevices\Dashboard;

use OCP\Dashboard\IAPIWidget;
use OCP\Dashboard\Model\WidgetItem;
use OCP\IURLGenerator;

class DevicesWidget implements IAPIWidget {

    public function __construct(
        protected IURLGenerator $url
    ) {}

    public function getId(): string {
        return 'connect_devices';
    }

    public function getTitle(): string {
        return 'Connect Devices & Sync';
    }

    public function getOrder(): int {
        return 12;
    }

    public function getIconClass(): string {
        return 'icon-devices';
    }

    public function getUrl(): ?string {
        return $this->url->linkToRouteAbsolute('connect_devices.page.index');
    }

    public function load(): void {
    }

    public function getItems(string $userId, ?string $since = null, int $limit = 7): array {
        $portalUrl = $this->url->linkToRouteAbsolute('connect_devices.page.index');
        $talkUrl = $this->url->linkToRouteAbsolute('spreed.page.index');
        $notesUrl = $this->url->linkToRouteAbsolute('notes.page.index');

        return [
            new WidgetItem(
                '📱 db5D Talk (Mobile PWA)',
                'Scan QR code to install encrypted phone communications',
                $portalUrl,
                $this->url->imagePath('spreed', 'app.svg') ?: '',
                'talk_mobile'
            ),
            new WidgetItem(
                '💻 db5D Talk (Desktop)',
                'Download native Windows .exe or Linux workstation binary',
                'https://db5d.com/dist/clients/db5D.Talk-windows-x64.zip',
                $this->url->imagePath('spreed', 'app.svg') ?: '',
                'talk_desktop'
            ),
            new WidgetItem(
                '☁️ db5D Drive (Desktop Sync)',
                'Sync local workstation folders automatically to your vessel',
                $portalUrl,
                $this->url->imagePath('core', 'places/folder.svg') ?: '',
                'drive_desktop'
            ),
            new WidgetItem(
                '🤖 db5D Drive (Android Native APK)',
                'Direct signed APK for automatic background camera uploads & offline sync',
                'https://db5d.com/dist/clients/db5D-Drive-android.apk',
                $this->url->imagePath('core', 'places/folder.svg') ?: '',
                'drive_android_apk'
            ),
            new WidgetItem(
                '📝 db5D Notes (Mobile & Web)',
                'Distraction-free Markdown writing with vessel synchronization',
                $notesUrl,
                $this->url->imagePath('notes', 'notes.svg') ?: '',
                'notes_app'
            ),
        ];
    }
}
