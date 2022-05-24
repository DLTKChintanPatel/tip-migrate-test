// LINT_TAG 69F7437071A5F6601E40DBDE6D0F8F3523C627C6CC235AB9E50D25D576F3DBA1
'use strict';

import template from './fmeTypeRelApprovalGroup.html-modified.js';
import controller from './fmeTypeRelApprovalGroup.controller';

let fmeTypeRelApprovalGroupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeRelApprovalGroupComponent;