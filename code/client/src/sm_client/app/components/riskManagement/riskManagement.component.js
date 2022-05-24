// LINT_TAG 42D3EBFAA1D9CFD340A8B62135378DCC85E4A8537739832AB15C856139B23865
'use strict';
import template from './riskManagement.html-modified.js';
import controller from './riskManagementState.controller';

let riskManagementComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riskManagementComponent;