// LINT_TAG A5A924BB0F8C4D83A7A68DCCC57C683079073E11930BF12753B033FFC4C2045D
'use strict';

import template from './fmeApprovals.html-modified.js';
import controller from './fmeApprovals.controller';

let fmeApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeApprovalsComponent;