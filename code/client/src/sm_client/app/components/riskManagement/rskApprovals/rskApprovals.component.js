// LINT_TAG 92A32EAD8282519D804A71E47EF00C9753EEFE14EBFE463C2D4D43EEC733A506
'use strict';

import template from './rskApprovals.html-modified.js';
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