// LINT_TAG 487DCC4336C831CC1ED439889A726F569E93B2B9A641ABE47EC5B42604B226B5
'use strict';
import template from './detectionControl.html-modified.js';
import controller from './detectionControl.controller';

let detectionControlComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default detectionControlComponent;