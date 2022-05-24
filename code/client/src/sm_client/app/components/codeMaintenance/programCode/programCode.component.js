// LINT_TAG 4730DF9C785E442F202C67F638E1D52B0076DAC72934D1C558151DE26D9BAD11
'use strict';
import template from './programCode.html-modified.js';
import controller from './programCode.controller';

let programCodeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programCodeComponent;