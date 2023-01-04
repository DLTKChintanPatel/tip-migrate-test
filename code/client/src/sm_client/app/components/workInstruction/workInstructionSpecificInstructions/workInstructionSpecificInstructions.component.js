// LINT_TAG 10B1081423CCAA4103C429065ECAE051CDDA5877CD7AF5ADD79C70B09BC2F86D
'use strict';
import template from './workInstructionSpecificInstructions.html-modified.js';
import controller from './workInstructionSpecificInstructions.controller';

let workInstructionSpecificInstructionsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default workInstructionSpecificInstructionsComponent;