// LINT_TAG 44B63A47A4ED2D181A9FC8EB7F57F0D7AEC7AF5B08A62DCDD447ED1D72301278
'use strict';

import template from './fmeEscalationResult.html-modified.js';
import controller from './fmeEscalationResult.controller';

let fmeEscalationResultComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeEscalationResultComponent;