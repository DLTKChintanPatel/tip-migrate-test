// LINT_TAG C8F9292567F7E2A975DB928C9E74D41FB905F6DC4670859D84023CD3BDC67391
'use strict';
import template from './workInstructionSpecificInstructionsData.html-modified.js';
import controller from './workInstructionSpecificInstructionsData.controller';

let workInstructionSpecificInstructionsDataComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default workInstructionSpecificInstructionsDataComponent;