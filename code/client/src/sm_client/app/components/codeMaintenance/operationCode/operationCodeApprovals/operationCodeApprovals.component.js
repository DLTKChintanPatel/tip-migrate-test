// LINT_TAG F23A6AC7CD72B7664CA2AEE4064443B3DE9337439FA087EFC6AE1B3180FD0002
'use strict';

import template from './operationCodeApprovals.html-modified.js';
import controller from './operationCodeApprovals.controller';

let operationCodeApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default operationCodeApprovalsComponent;
