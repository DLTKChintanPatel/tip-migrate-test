// LINT_TAG 76D19F0E4871DC4F04FCBABEBD46BF72FF9A72C7D040788C4358F2CD3E544C2E
'use strict';

import template from './notification.html-modified.js';
import controller from './notification.controller';

let notificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default notificationComponent;