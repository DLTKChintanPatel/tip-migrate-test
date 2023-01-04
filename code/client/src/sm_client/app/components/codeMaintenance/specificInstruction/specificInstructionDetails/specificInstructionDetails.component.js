// LINT_TAG 425189D1D8ADF283A3545E115C67B076D0FEA75043E15EFC24C203FCE1173C8A
'use strict';

import template from './specificInstructionDetails.html-modified.js';
import controller from './specificInstructionDetails.controller';

let specificInstructionDetailsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default specificInstructionDetailsComponent;