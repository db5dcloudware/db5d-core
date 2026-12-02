<?php

declare(strict_types=1);

namespace OCA\ConnectDevices\Controller;

use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\TemplateResponse;
use OCP\IRequest;
use OCP\IURLGenerator;
use OCP\IUserSession;

class PageController extends Controller {

    public function __construct(
        string $appName,
        IRequest $request,
        private IURLGenerator $urlGenerator,
        private IUserSession $userSession
    ) {
        parent::__construct($appName, $request);
    }

    #[NoAdminRequired]
    #[NoCSRFRequired]
    public function index(): TemplateResponse {
        \OCP\Util::addScript('connect_devices', 'qrcode.min');
        \OCP\Util::addScript('connect_devices', 'main');
        \OCP\Util::addStyle('connect_devices', 'style');

        $baseUrl = $this->urlGenerator->getBaseUrl();
        $talkUrl = $this->urlGenerator->linkToRouteAbsolute('spreed.page.index');
        $notesUrl = $this->urlGenerator->linkToRouteAbsolute('notes.page.index');

        return new TemplateResponse('connect_devices', 'main', [
            'baseUrl' => $baseUrl,
            'talkUrl' => $talkUrl,
            'notesUrl' => $notesUrl,
            'userDisplayName' => $this->userSession->getUser()?->getDisplayName() ?? 'Operator',
            'talkWindowsUrl' => 'https://db5d.com/dist/clients/db5D.Talk-windows-x64.zip',
            'talkLinuxUrl' => 'https://db5d.com/dist/clients/db5D.Talk-linux-x64.zip',
            'driveAndroidApkUrl' => 'https://db5d.com/dist/clients/db5D-Drive-android.apk',
            'driveAndroidShaUrl' => 'https://db5d.com/dist/clients/db5D-Drive-android.apk.sha256',
            'driveWindowsUrl' => 'https://github.com/nextcloud-releases/desktop/releases/latest',
            'driveMacUrl' => 'https://github.com/nextcloud-releases/desktop/releases/latest',
            'driveLinuxUrl' => 'https://github.com/nextcloud-releases/desktop/releases/latest',
        ]);
    }
}
