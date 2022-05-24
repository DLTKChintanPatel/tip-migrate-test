// LINT_TAG 8EC7D2E943ACFF242FD7BC8A586A1039C18B624BC750E2BB358CBFB0F8386922
'use strict';

import template from './ncTypeSetupNotifications.html-modified.js';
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