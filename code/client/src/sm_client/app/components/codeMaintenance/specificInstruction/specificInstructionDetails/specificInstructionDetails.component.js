'use strict';

import template from './specificInstructionDetails.html!text';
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