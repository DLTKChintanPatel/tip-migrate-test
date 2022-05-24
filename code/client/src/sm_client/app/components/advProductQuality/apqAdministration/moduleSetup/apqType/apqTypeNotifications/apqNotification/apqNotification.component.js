// LINT_TAG 2D8CC95EEF2035827A4D50CBC01A01DAEE7EE1F02F890573AC9CF159FAE6F2CB
'use strict';

import template from './apqNotification.html-modified.js';
import controller from './apqNotification.controller';

let apqNotificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqNotificationComponent;