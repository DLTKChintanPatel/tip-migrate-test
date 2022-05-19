// LINT_TAG F20E32A7E0E18467B5F044320BE0CFF7FFACA9EB479B2C89D03BF3819EB11EEE
'use strict';
import template from './preventionControl.html-modified.js';
import controller from './preventionControl.controller';

let preventionControlComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default preventionControlComponent;