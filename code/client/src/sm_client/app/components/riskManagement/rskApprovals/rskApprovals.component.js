// LINT_TAG 32007EF1EB6AC73B044D68D66DC31873CD5C39E1572F559C1F3B1645962EE083
'use strict';

import template from './rskApprovals.html!text';
import controller from './rskApprovals.controller';

let rskApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskApprovalsComponent;