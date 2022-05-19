// LINT_TAG 2C270B7C201B76F01D5C3C371A3245BEEF7EEC019A3732281944B97A28058323
'use strict';

import template from './fmeTypeNotifications.html-modified.js';
import controller from './fmeTypeNotifications.controller';

let fmeTypeNotificationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeNotificationsComponent;