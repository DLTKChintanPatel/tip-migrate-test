// LINT_TAG 32007EF1EB6AC73B044D68D66DC31873CD5C39E1572F559C1F3B1645962EE083
'use strict';

import template from './apqApprovals.html-modified.js';
import controller from './apqApprovals.controller';

let apqApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqApprovalsComponent;