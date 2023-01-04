// LINT_TAG F23A6AC7CD72B7664CA2AEE4064443B3DE9337439FA087EFC6AE1B3180FD0002
'use strict';

import template from './specificInstructionApprovals.html-modified.js';
import controller from './specificInstructionApprovals.controller';

let specificInstructionApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default specificInstructionApprovalsComponent;
