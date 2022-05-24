// LINT_TAG C1E774FC15671B1221A3B009D1F132EB08DA036BC7DBAEAE53EF122EB5F39770
'use strict';

import template from './rskTypeNotifications.html-modified.js';
import controller from './rskTypeNotifications.controller';

let rskTypeNotificationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskTypeNotificationsComponent;