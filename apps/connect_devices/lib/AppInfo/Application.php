<?php

declare(strict_types=1);

namespace OCA\ConnectDevices\AppInfo;

use OCA\ConnectDevices\Dashboard\DevicesWidget;
use OCP\AppFramework\App;
use OCP\AppFramework\Bootstrap\IBootstrapContext;
use OCP\AppFramework\Bootstrap\IBootstrapper;
use OCP\AppFramework\Bootstrap\IRegistrationContext;

class Application extends App implements IBootstrapper {
    public const APP_ID = 'connect_devices';

    public function __construct(array $urlParams = []) {
        parent::__construct(self::APP_ID, $urlParams);
    }

    public function register(IRegistrationContext $context): void {
        $context->registerDashboardWidget(DevicesWidget::class);
    }

    public function boot(IBootstrapContext $context): void {
    }
}
