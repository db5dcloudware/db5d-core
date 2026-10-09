<?php

declare(strict_types=1);

namespace OCA\Db5dStore\AppInfo;

use OCP\AppFramework\App;

class Application extends App {
    public const APP_ID = 'db5d_store';

    public function __construct(array $urlParams = []) {
        parent::__construct(self::APP_ID, $urlParams);
    }
}
