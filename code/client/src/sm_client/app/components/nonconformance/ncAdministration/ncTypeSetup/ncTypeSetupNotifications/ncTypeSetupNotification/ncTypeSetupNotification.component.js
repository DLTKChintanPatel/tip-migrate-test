// LINT_TAG A68E213A2A880B9DA11DD65AB004ABC42D01AD5F137ED9909699CFCB6B40A253
'use strict';

import template from './ncTypeSetupNotification.html-modified.js';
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