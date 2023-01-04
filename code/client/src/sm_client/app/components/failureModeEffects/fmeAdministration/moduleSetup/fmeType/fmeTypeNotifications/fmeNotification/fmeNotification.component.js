// LINT_TAG C2D1DDD103CBC86EEE9C8E8F2E8A68BEA96A88CEAF0AA4D7A6563E3B32C2EA86
'use strict';

import template from './fmeNotification.html-modified.js';
import controller from './fmeNotification.controller';

let fmeNotificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeNotificationComponent;