'use strict';

import template from './mdWorkOrderApprovals.html-modified.js';
import controller from './mdWorkOrderApprovals.controller';

let mdWorkOrderApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default mdWorkOrderApprovalsComponent;
