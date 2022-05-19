// LINT_TAG F7906FA8E2434B1279C579C09BC33250CB1C4169235010C04078F683F8FD9B62
'use strict';

import template from './ipMain.html-modified.js';
import controller from './ipMainState.controller';

let IpMainComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default IpMainComponent;
