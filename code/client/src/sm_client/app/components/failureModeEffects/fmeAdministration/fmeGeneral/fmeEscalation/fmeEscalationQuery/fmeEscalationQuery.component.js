// LINT_TAG 19E1ECE1A193EBA60C05F66A4D1039858A4ABD13F8FF1D068A0AD2F2A740CABF
'use strict';

import template from './fmeEscalationQuery.html-modified.js';
import controller from './fmeEscalationQuery.controller';

let fmeEscalationQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeEscalationQueryComponent;