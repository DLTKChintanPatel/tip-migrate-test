// LINT_TAG C1E774FC15671B1221A3B009D1F132EB08DA036BC7DBAEAE53EF122EB5F39770
'use strict';

import template from './rskNotifications.html!text';
import controller from './rskNotifications.controller';

let rskNotificationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskNotificationsComponent;