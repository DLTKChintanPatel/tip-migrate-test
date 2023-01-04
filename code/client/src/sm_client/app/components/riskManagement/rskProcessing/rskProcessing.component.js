// LINT_TAG 2D81296A745A2F69A9C6B3F2E4D97E0BB9E5314942BEA74EE4E46D48A970F756
'use strict';
import template from './rskProcessing.html-modified.js';
import controller from './rskProcessing.controller';

let rskProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskProcessingComponent;