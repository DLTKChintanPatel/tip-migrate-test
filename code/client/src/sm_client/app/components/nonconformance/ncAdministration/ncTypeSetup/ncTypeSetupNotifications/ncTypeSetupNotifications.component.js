'use strict';

import template from './ncTypeSetupNotifications.html!text';
import controller from './ncTypeSetupNotifications.controller';

let ncTypeSetupNotificationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncTypeSetupNotificationsComponent;