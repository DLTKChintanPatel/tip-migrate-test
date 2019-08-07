'use strict';

import template from './ncTypeSetupNotification.html!text';
import controller from './ncTypeSetupNotification.controller';

let ncTypeSetupNotificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncTypeSetupNotificationComponent;