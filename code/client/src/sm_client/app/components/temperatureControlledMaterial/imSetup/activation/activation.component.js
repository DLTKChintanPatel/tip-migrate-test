// LINT_TAG ED6262A624C52B5061D23404A894ACDBCF6AF33244D064A37DC9F190707D38DF
'use strict';
import template from './activation.html-modified.js';
import controller from './activation.controller';

let activationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default activationComponent;
