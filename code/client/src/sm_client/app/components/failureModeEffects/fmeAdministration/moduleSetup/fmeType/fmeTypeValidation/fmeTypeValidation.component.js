// LINT_TAG F3B23686EF5988A89AC3D4FE2929E935D384CD7DA4511251C49DE889BCF73352
'use strict';

import template from './fmeTypeValidation.html-modified.js';
import controller from './fmeTypeValidation.controller';

let fmeTypeValidationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeValidationComponent;